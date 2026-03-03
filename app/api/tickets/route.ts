import { NextResponse } from "next/server";
import { prisma } from "app/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, description, managerName, assignee, priority } = body;

    const newTicket = await prisma.ticket.create({
      data: {
        title,
        description,
        managerName,
        assignee: assignee || "Unassigned",
        priority,
        status: "TODO",
      },
    });

    return NextResponse.json(newTicket);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create ticket" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const tickets = await prisma.ticket.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ tickets });
}