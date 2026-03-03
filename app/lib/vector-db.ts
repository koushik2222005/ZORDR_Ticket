import { prisma } from "./prisma";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function embedAndStoreTicket(ticketId: string, content: string) {
  // Generate mathematical representation of the IT fix
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: content,
  });

  const embedding = response.data[0].embedding;

  // Store vector in Postgres using raw SQL (Prisma doesn't support vector types natively yet)
  await prisma.$executeRawUnsafe(
    `UPDATE tickets SET embedding = $1::vector WHERE id = $2`,
    `[${embedding.join(",")}]`,
    ticketId
  );
}