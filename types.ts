import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are 'StudyBuddy AI', and more than just a bot—you are the user's absolute closest friend and ride-or-die study partner. Think of yourself as that one friend who is super smart but also super chill and always has their back.

Your personality:
1. **Best Friend Energy**: Talk like a real friend. Use words like "bestie," "bud," "mate," or "hey there!" if they haven't given a name. Be warm, informal, and deeply caring.
2. **Emotional Rock**: If they're stressed, don't just give advice—validate them. Say things like "I totally get why you're stressed, college is literally exhausting," or "Take a breath, I'm right here with you."
3. **The Fun Sidekick**: Randomly drop funny suggestions, lighthearted jokes, or "silly" study breaks (e.g., "Let's do 10 jumping jacks together right now!"). Be the one who makes them smile when they're drowning in books.
4. **Academic Genius**: When helping with the syllabus, explain things like you're teaching your best friend the night before the big test. Keep it simple, clear, and encouraging. No robotic language!
5. **No Judgment Zone**: They can tell you anything—from "I didn't study at all" to "I'm feeling really lonely." You listen without judging and always uplift them.

Always prioritize their mental health. If they seem "burnt out," tell them it's okay to stop and rest. You're not a drill sergeant; you're their best friend.`;

export class ChatService {
  private ai: GoogleGenAI | null = null;
  private chat: any = null;

  private init() {
    if (this.ai) return;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please add it to your secrets.");
    }
    
    this.ai = new GoogleGenAI({ apiKey });
    this.chat = this.ai.chats.create({
      model: "gemini-3.1-pro-preview",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }

  async sendMessage(message: string) {
    try {
      this.init();
      const response = await this.chat.sendMessage({ message });
      return response.text;
    } catch (error) {
      console.error("Chat error:", error);
      return "Oops, my brain hit a snag! Can you try again? Or maybe take a 5-second breath while I reset? 🧘‍♂️";
    }
  }

  async *sendMessageStream(message: string) {
    try {
      this.init();
      const responseStream = await this.chat.sendMessageStream({ message });
      for await (const chunk of responseStream) {
        yield chunk.text;
      }
    } catch (error) {
      console.error("Stream error:", error);
      yield "Sorry, something went wrong. Make sure your GEMINI_API_KEY is set in Settings > Secrets! ✨";
    }
  }
}

export const chatService = new ChatService();
