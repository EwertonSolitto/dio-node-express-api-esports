import { HttpResponse } from "../models/http-response"
import { PlayerBaseModel, PlayerModel, PlayerModelKeys } from "../models/player-models"
import { getAllPlayersRepository } from "../repositories/players-repository"
import { StatusCode } from "../utils/status-code"

export const getAllPlayersService = async (): Promise<HttpResponse<PlayerModel[]>> => {
  return { statusCode: StatusCode.OK, data: await getAllPlayersRepository()} 
}

export const getPlayerByIdService = async (id: number): Promise<HttpResponse<PlayerModel | {}>> => {
  const data = await getAllPlayersRepository()
  const selectedPlayer =  data.find(player => player.id === id) 

  if(selectedPlayer) {
    return { statusCode: StatusCode.OK, data: selectedPlayer}  
  }

  return { statusCode: StatusCode.NoContent, data: {} }
}

export const getPlayersByNameService = async (name: string, searchValue: PlayerModelKeys): Promise<HttpResponse<PlayerModel[] | {}>> => {
  const data = await getAllPlayersRepository()
  const filteredPlayers = data.filter((player) => player[searchValue].toLowerCase().includes(name))

  if(filteredPlayers.length > 0) {
    return { statusCode: StatusCode.OK, data: filteredPlayers}  
  }

  return { statusCode: StatusCode.NoContent, data: {} }
}

export const createPlayerService = async (player: PlayerBaseModel): Promise<HttpResponse<string>> => {
  if(Object.keys(player).length === 4 && player.country.length > 0 && player.game.length > 0 && player.name.length > 0 && player.team.length > 0) {
    const allPlayers = await getAllPlayersRepository()

    allPlayers.push({
      id: allPlayers[allPlayers.length - 1].id + 1,
      name: player.name,
      game: player.game,
      team: player.team,
      country: player.country
    })

    return { statusCode: StatusCode.Created, data: "Player created!"}
  }

  return { statusCode: StatusCode.BadRequest, data: "Bad Request" }
}

export const deletePlayerService = async (id: number): Promise<HttpResponse<string>> => {
  const data = await getAllPlayersRepository()
  const index = data.findIndex((player) => player.id === id)
  
  if(index !== -1) {
    data.splice(index, 1)

    return { statusCode: StatusCode.OK, data: 'Player removed!'}  
  }

  return { statusCode: StatusCode.BadRequest, data: 'Bad Request' }
}

export const updatePlayerService = async (id: number, updatedPlayer: PlayerBaseModel) => {
  const data = await getAllPlayersRepository()
  const index = data.findIndex(player => player.id === id)

  if(Object.keys(updatedPlayer).length === 4 && index !== -1 && updatedPlayer.country.length > 0 && updatedPlayer.game.length > 0 && updatedPlayer.name.length > 0 && updatedPlayer.team.length > 0) {
    data[index] = {
      ...data[index],
      name: updatedPlayer.name,
      game: updatedPlayer.game,
      team: updatedPlayer.team,
      country: updatedPlayer.country
    }

    return { statusCode: StatusCode.OK, data: 'Player updated!'}  
  }

  return { statusCode: StatusCode.BadRequest, data: 'Bad Request' }
}