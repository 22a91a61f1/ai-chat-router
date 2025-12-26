import { notifyAgents } from "../sockets/chat.socket";
import { Router } from "express";
import { prisma } from "../db";

// AI is temporarily disabled for demo/testing
// import { classifyIntent } from "../ai/intentClassifier";

const router = Router();

router.post("/webhook/message", async (req, res) => {
  try {
    const { businessId, customerId, message } = req.body;

    if (!businessId || !customerId || !message) {
      return res.status(400).json({ error: "Missing fields" });
    }

    let conversation = await prisma.conversation.findFirst({
      where: {
        businessId,
        customerId,
        status: "open",
      },
    });

    // If no open conversation, create one
    if (!conversation) {
      const intent = "Sales"; // fallback routing (AI disabled)

      conversation = await prisma.conversation.create({
        data: {
          businessId,
          customerId,
          status: "open",
          department: intent,
        },
      });
    }

    // Save customer message
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        sender: "customer",
        content: message,
      },
    });

     notifyAgents({
    type: "NEW_MESSAGE",
    customerId,
    message,
    department: conversation.department,
    });

    return res.json({
      success: true,
      conversationId: conversation.id,
      routedTo: conversation.department,
    });
  } catch (error) {
    console.error("Webhook error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
