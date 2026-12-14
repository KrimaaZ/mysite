import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PATCH(req: Request, { params }: { params: Promise<{ stepId: string }> }) {
  const { stepId } = await params
  const data = await req.json()
  const step = await prisma.certStep.update({ where: { id: Number(stepId) }, data })
  return NextResponse.json(step)
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ stepId: string }> }) {
  const { stepId } = await params
  await prisma.certStep.delete({ where: { id: Number(stepId) } })
  return NextResponse.json({ ok: true })
}
