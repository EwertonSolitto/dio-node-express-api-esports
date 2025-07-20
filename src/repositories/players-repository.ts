import { players } from "../data/players"
import { PlayerBaseModel } from "../models/player-models"
import { StatusCode } from "../utils/status-code"

export const getAllPlayersRepository = async () => {
  return players
}

export const createPlayerRepository = async (player: PlayerBaseModel): Promise<StatusCode> => {
  const allPlayers = await getAllPlayersRepository()

  allPlayers.push({
    id: allPlayers[allPlayers.length - 1].id + 1,
    name: player.name,
    game: player.game,
    team: player.team,
    country: player.country
  })

  return StatusCode.Created
}