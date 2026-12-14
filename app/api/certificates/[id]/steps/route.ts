import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { title, resource, stepOrder } = await req.json()
  if (!title) return NextResponse.json({ error: 'Title required' }, { status: 400 })
  const step = await prisma.certStep.create({
    data: { certificateId: Number(id), title, resource, stepOrder: stepOrder ?? 0 },
  })
  return NextResponse.json(step)
}
