import { Router } from "express";
import { prisma } from "../db";

const router = Router();

/**
 * Get chats assigned to an agent
 */
router.get("/:agentId/chats", async (req, res) => {
  const { agentId } = req.params;

  const assignments = await prisma.chatAssignment.findMany({
    where: { agentId },
    include: {
      conversation: {
        include: {
          messages: true,
        },
      },
    },
  });

  res.json(assignments);
});

export default router;
