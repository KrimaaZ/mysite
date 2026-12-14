import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await req.json()
  const cert = await prisma.certificate.update({
    where: { id: Number(id) },
    data,
    include: { steps: { orderBy: { stepOrder: 'asc' } } },
  })
  return NextResponse.json(cert)
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await prisma.certificate.delete({ where: { id: Number(id) } })
  return NextResponse.json({ ok: true })
}
