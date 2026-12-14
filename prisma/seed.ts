import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

const CERTS = [
  {
    name: 'ISTQB Certified Tester Foundation Level',
    issuer: 'ISTQB',
    emoji: '🧪',
    description: 'Certification CTFL v4.0 — Fondamentaux des tests logiciels',
    status: 'in_progress',
    steps: [
      { title: 'Lire le syllabus CTFL v4.0', stepOrder: 1 },
      { title: 'Compléter le QCM d\'entraînement (265 questions)', stepOrder: 2 },
      { title: 'Réaliser 3 examens blancs avec score > 65%', stepOrder: 3 },
      { title: 'Passer l\'examen officiel', stepOrder: 4 },
    ],
  },
  {
    name: 'Robot Framework Certified Professional',
    issuer: 'Robot Framework Foundation',
    emoji: '🤖',
    description: 'Certification automatisation de tests avec Robot Framework',
    status: 'in_progress',
    steps: [
      { title: 'Maîtriser la syntaxe Robot Framework', stepOrder: 1 },
      { title: 'Pratiquer avec des projets réels', stepOrder: 2 },
      { title: 'Passer l\'examen', stepOrder: 3 },
    ],
  },
  {
    name: 'ISTQB Foundation Level – Agile Tester',
    issuer: 'ISTQB',
    emoji: '⚡',
    description: 'Extension Agile Tester (CTFL-AT) — Tests dans les contextes Agile',
    status: 'in_progress',
    steps: [
      { title: 'Obtenir CTFL Foundation Level d\'abord', stepOrder: 1 },
      { title: 'Étudier le syllabus Agile Tester', stepOrder: 2 },
      { title: 'Passer l\'examen CTFL-AT', stepOrder: 3 },
    ],
  },
  {
    name: 'ISTQB – Testeur Certifié Niveau Avancé – Automatisation des tests',
    issuer: 'ISTQB',
    emoji: '🔧',
    description: 'Niveau Avancé spécialisation Automatisation des tests (CTAL-TAE)',
    status: 'in_progress',
    steps: [
      { title: 'Maîtriser les fondamentaux (CTFL)', stepOrder: 1 },
      { title: 'Étudier les techniques d\'automatisation avancées', stepOrder: 2 },
      { title: 'Passer l\'examen CTAL-TAE', stepOrder: 3 },
    ],
  },
  {
    name: 'Certified Tester AI Testing (CT-AI v2.0)',
    issuer: 'ISTQB',
    emoji: '🧠',
    description: 'Certification tests de systèmes IA — CT-AI Version 2.0',
    status: 'in_progress',
    steps: [
      { title: 'Comprendre les bases de l\'IA et ML', stepOrder: 1 },
      { title: 'Étudier le syllabus CT-AI v2.0', stepOrder: 2 },
      { title: 'Passer l\'examen CT-AI', stepOrder: 3 },
    ],
  },
]

async function main() {
  console.log('Seeding certificates...')
  for (const cert of CERTS) {
    const existing = await prisma.certificate.findFirst({ where: { name: cert.name } })
    if (existing) { console.log(`Skip (exists): ${cert.name}`); continue }
    const { steps, ...certData } = cert
    const created = await prisma.certificate.create({ data: certData })
    for (const step of steps) {
      await prisma.certStep.create({ data: { ...step, certificateId: created.id } })
    }
    console.log(`Created: ${cert.name}`)
  }
  console.log('Done.')
}

main().catch(console.error).finally(() => prisma.$disconnect())
