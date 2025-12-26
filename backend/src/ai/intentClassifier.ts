import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function classifyIntent(message: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "Classify the customer message into one of these categories only: Sales, Support, Billing, General. Respond with only the category name.",
        },
        {
          role: "user",
          content: message,
        },
      ],
      temperature: 0,
    });

    const intent = response.choices[0].message.content?.trim();

    if (!intent) return "General";

    return intent;
  } catch (error) {
    console.error("AI classification failed:", error);
    return "General"; // fallback
  }
}
