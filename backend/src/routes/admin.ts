import { Router } from "express";
import { prisma } from "../db";

const router = Router();

/**
 * View all conversations for a business
 */
router.get("/conversations/:businessId", async (req, res) => {
  const { businessId } = req.params;

  const conversations = await prisma.conversation.findMany({
    where: { businessId },
    include: { messages: true },
  });

  res.json(conversations);
});

/**
 * Routing analytics
 */
router.get("/analytics/:businessId", async (req, res) => {
  const { businessId } = req.params;

  const stats = await prisma.conversation.groupBy({
    by: ["department"],
    where: { businessId },
    _count: true,
  });

  res.json(stats);
});

export default router;
