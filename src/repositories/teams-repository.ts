import { PrismaClient } from "../generated/prisma"
import { PlayerDatabaseModel } from "../models/player-models"
import { TeamDatabaseModel, TeamModel } from "../models/team-models"
import { deletePlayersByTeamIdRepository, getPlayersByTeamIdRepository } from "./players-repository"

const prisma = new PrismaClient()

export const getAllTeamsRepository = async ():Promise<TeamDatabaseModel[]> => {
  return await prisma.team.findMany()
}

export const getTeamByIdRepository = async (id: number):Promise<TeamDatabaseModel | null> => {
  return await prisma.team.findUnique({
    where: {
      id
    }
  })
}

export const getTeamByNameRepository = async (name: string):Promise<TeamDatabaseModel | null> => {
  return await prisma.team.findUnique({
    where: {
      name
    }
  })
}

export const getTeamsByCountryRepository = async (country: string):Promise<TeamDatabaseModel[]> => {
  return await prisma.team.findMany({
    where: {
      country
    }
  })
}

export const createTeamRepository = async (team: TeamModel) => {
  await prisma.team.create({
    data: team
  })
}

export const deleteTeamRepository = async (id: number, hasPlayer: PlayerDatabaseModel[] | null) => {
  let playersRemovedMessage: string = 'No players removed!'
  if (hasPlayer && hasPlayer.length > 0) {
    const playersRemoved = await deletePlayersByTeamIdRepository(id)
    playersRemovedMessage = `Players removed: ${playersRemoved.count}`
  }

  const team = await prisma.team.delete({
    where: {
      id
    }
  })

  return `${team.name} removed!\n${playersRemovedMessage}`
}

export const updateTeamRepository = async (id: number, content: TeamModel): Promise<TeamModel> => {
  return await prisma.team.update({
    data: {
      name: content.name,
      games: content.games,
      country: content.country
    },
    where: {
      id
    }
  })
}