import { PrismaClient } from "../../src/generated/prisma";
import { teams } from "./teams";
import { players } from "./players";

const prisma = new PrismaClient()

const seed = async () => {
  for (const team of teams) {
    await prisma.team.create({
      data: team
    })
  }

  for (const player of players) {
    const team = await prisma.team.findFirst({
      where: { name: player.team }
    })

    if (!team) {
      console.warn(`❌ Team not found: ${player.team}`)
      continue
    }

    await prisma.player.create({
      data: {
        name: player.name,
        game: player.game,
        country: player.country,
        teamId: team.id
      }
    })
  }

  console.log('✅ Teams and Players inserted!')
} 

seed()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })