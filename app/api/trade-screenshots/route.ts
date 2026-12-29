import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

// Screenshots pasted on a Trading journal trade, one per timeframe (tf3m, tf5m, tf1h, tf4h, tfd, tfw, tfm).
//   GET                         -> [{ tradeId, timeframe }] for every trade (no image data, for the trade cards)
//   GET ?tradeId=1              -> [{ timeframe, imageData }] for one trade
//   GET ?tradeId=1&timeframe=x  -> { imageData } or null
//   POST   { tradeId, timeframe, imageData }  -> save or replace
//   DELETE { tradeId, timeframe }             -> remove
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const tradeId   = Number(searchParams.get('tradeId'))
  const timeframe = searchParams.get('timeframe')

  if (!tradeId) {
    const all = await prisma.tradeScreenshot.findMany({ select: { tradeId: true, timeframe: true } })
    return NextResponse.json(all)
  }
  if (timeframe) {
    const sc = await prisma.tradeScreenshot.findUnique({
      where: { tradeId_timeframe: { tradeId, timeframe } },
      select: { imageData: true },
    })
    return NextResponse.json(sc)
  }
  const list = await prisma.tradeScreenshot.findMany({
    where: { tradeId },
    select: { timeframe: true, imageData: true },
  })
  return NextResponse.json(list)
}

export async function POST(req: Request) {
  const { tradeId, timeframe, imageData } = await req.json()
  if (!tradeId || !timeframe || typeof imageData !== 'string' || !imageData.startsWith('data:image/')) {
    return NextResponse.json({ error: 'tradeId, timeframe and an image are required' }, { status: 400 })
  }
  const sc = await prisma.tradeScreenshot.upsert({
    where:  { tradeId_timeframe: { tradeId: Number(tradeId), timeframe } },
    update: { imageData },
    create: { tradeId: Number(tradeId), timeframe, imageData },
    select: { tradeId: true, timeframe: true },
  })
  return NextResponse.json(sc, { status: 201 })
}

export async function DELETE(req: Request) {
  const { tradeId, timeframe } = await req.json()
  await prisma.tradeScreenshot.deleteMany({ where: { tradeId: Number(tradeId), timeframe } })
  return NextResponse.json({ ok: true })
}
