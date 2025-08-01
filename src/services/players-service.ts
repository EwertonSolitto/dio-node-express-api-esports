import { HttpResponse } from "../models/http-response"
import { PlayerModel } from "../models/player-models"
import { createPlayerRepository, deletePlayerByIdRepository, getAllPlayersRepository, getPlayerByIdRepository, getPlayerByNameRepository, getPlayersByCountryRepository, getPlayersByGameRepository, updatePlayerRepository } from "../repositories/players-repository"
import { getTeamByIdRepository } from "../repositories/teams-repository"
import { StatusCode } from "../utils/status-code"

export const getAllPlayersService = async (): Promise<HttpResponse<PlayerModel[]>> => {
  return { statusCode: StatusCode.OK, data: await getAllPlayersRepository()} 
}

export const getPlayerByIdService = async (id: number): Promise<HttpResponse<PlayerModel | {}>> => {
  const data = await getPlayerByIdRepository(id)

  if(data !== null) return { statusCode: StatusCode.OK, data}  
  

  return { statusCode: StatusCode.NoContent, data: {} }
}

export const getPlayersByCountryService = async (country: string): Promise<HttpResponse<PlayerModel[] | {}>> => {
  if (country.length < 4) {
    country = country.toUpperCase()
  } else {
    country = country.split('_').map((string) => string.charAt(0).toUpperCase() + string.slice(1)).join(' ')
  }

  const data = await getPlayersByCountryRepository(country)

  if(data.length > 0) {
    return { statusCode: StatusCode.OK, data}  
  }

  return { statusCode: StatusCode.NoContent, data: {} }
}

export const getPlayersByGameService = async (game: string): Promise<HttpResponse<PlayerModel[] | {}>> => {
  game = game.split('_').map((string) => string.charAt(0).toUpperCase() + string.slice(1)).join(' ')

  if(game.includes('-')) {
    game = game.split('-').map((string) => string.charAt(0).toUpperCase() + string.slice(1)).join('-')
  }

  const data = await getPlayersByGameRepository(game)

  if(data.length > 0) {
    return { statusCode: StatusCode.OK, data}  
  }

  return { statusCode: StatusCode.NoContent, data: {} }
}

export const createPlayerService = async (player: PlayerModel, teamId: number): Promise<HttpResponse<string>> => {
  const isSamePlayerName = await getPlayerByNameRepository(player.name)

  if(isSamePlayerName !== null) {
    return { statusCode: StatusCode.BadRequest, data: 'Bad Request: Nickname has already been used.' }
  }

  const teamExists = await getTeamByIdRepository(teamId)

  if(teamExists && player.country.length > 0 && player.game.length > 0 && player.name.length > 0) {
    try {
      await createPlayerRepository(player, teamId)
    } catch (error) {
      return { statusCode: StatusCode.BadRequest, data: `Bad Request: ${error}` }
    }

    return { statusCode: StatusCode.Created, data: 'Player Created!'}
  }

  return { statusCode: StatusCode.BadRequest, data: "Bad Request" }
}

export const deletePlayerService = async (id: number): Promise<HttpResponse<string>> => {
  const playerExists = await getPlayerByIdRepository(id)
  if (playerExists) {
    const player = await deletePlayerByIdRepository(id)

    return { statusCode: StatusCode.OK, data: `Player ${player.name} removed!`}  
  }

  return { statusCode: StatusCode.BadRequest, data: 'Bad Request' }
}

export const updatePlayerService = async (id: number, updatedPlayer: PlayerModel) => {
  const playerExists = await getPlayerByIdRepository(id)

  if(playerExists && updatedPlayer.country.length > 0 && updatedPlayer.game.length > 0 && updatedPlayer.name.length > 0) {
    const player = await updatePlayerRepository(id, updatedPlayer)

    return { statusCode: StatusCode.OK, data: `Player ${player.name} updated!`}  
  }

  return { statusCode: StatusCode.BadRequest, data: 'Bad Request' }
}