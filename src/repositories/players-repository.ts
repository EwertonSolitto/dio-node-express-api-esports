import { Prisma, PrismaClient } from "../generated/prisma"
import { PlayerDatabaseModel, PlayerModel } from "../models/player-models"

const prisma = new PrismaClient()

export const getAllPlayersRepository = async ():Promise<PlayerDatabaseModel[]> => {
  return prisma.player.findMany()
}

export const getPlayerByIdRepository = async (id:number):Promise<PlayerDatabaseModel | null> => {
  return prisma.player.findFirst({
    where: {
      id
    }
  })
}

export const getPlayerByNameRepository = async (name: string): Promise<PlayerDatabaseModel | null> => {
  return prisma.player.findFirst({
    where: {
      name
    }
  })
}

export const getPlayersByTeamIdRepository = async (teamId: number):Promise<PlayerDatabaseModel[] | null> => {
  return prisma.player.findMany({
    where: {
      teamId
    }
  })
}

export const getPlayersByCountryRepository = async (country: string):Promise<PlayerDatabaseModel[]> => {
  return prisma.player.findMany({
    where: {
      country
    }
  })
}

export const getPlayersByGameRepository = async (game: string):Promise<PlayerDatabaseModel[]> => {
  return prisma.player.findMany({
    where: {
      game
    }
  })
}

export const createPlayerRepository = async (player: PlayerModel, teamId: number): Promise<PlayerModel> => {
  return prisma.player.create({
    data: {
      ...player,
      teamId
    }
  })
}

export const deletePlayerByIdRepository = async (id: number): Promise<PlayerModel> => {
  return prisma.player.delete({
    where: {
      id
    }
  })
}

export const deletePlayersByTeamIdRepository = async (teamId: number): Promise<Prisma.BatchPayload> => {
  return prisma.player.deleteMany({
    where: {
      teamId
    }
  })
}

export const updatePlayerRepository = async (id: number, content: PlayerModel): Promise<PlayerModel> => {
  return prisma.player.update({
    data: {
      name: content.name,
      game: content.game,
      country: content.country
    },
    where: {
      id
    }
  })
}