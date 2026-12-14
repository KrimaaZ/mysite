import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const certs = await prisma.certificate.findMany({
    orderBy: { createdAt: 'asc' },
    include: { steps: { orderBy: { stepOrder: 'asc' } } },
  })
  return NextResponse.json(certs)
}

export async function POST(req: Request) {
  const { name, issuer, emoji, description, targetDate } = await req.json()
  if (!name) return NextResponse.json({ error: 'Name required' }, { status: 400 })
  const cert = await prisma.certificate.create({
    data: { name, issuer: issuer ?? '', emoji: emoji ?? '🏆', description, targetDate },
    include: { steps: true },
  })
  return NextResponse.json(cert)
}
