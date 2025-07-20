import { Request, Response } from "express"
import { createPlayerService, deletePlayerService, getAllPlayersService, getPlayerByIdService, getPlayersByCountryService, getPlayersByGameService, getPlayersByTeamService, updatePlayerService } from "../services/players-service"

export const getPlayersController = async (req: Request, res: Response) => {
  const { statusCode, data } = await getAllPlayersService()

  res.status(statusCode).json(data)
}

export const getPlayerByIdController = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  const { statusCode, data } = await getPlayerByIdService(id)

  res.status(statusCode).json(data)
}

export const getPlayersByCountryController = async (req: Request, res: Response) => {
  const country = req.params.name
  const { statusCode, data } = await getPlayersByCountryService(country)

  res.status(statusCode).json(data)
}

export const getPlayersByGameController = async (req: Request, res: Response) => {
  const game = req.params.name
  const { statusCode, data } = await getPlayersByGameService(game)

  res.status(statusCode).json(data)
}

export const getPlayersByTeamController = async (req: Request, res: Response) => {
  const team = req.params.name
  const { statusCode, data } = await getPlayersByTeamService(team)

  res.status(statusCode).json(data)
}

export const createPlayerController = async (req: Request, res: Response) => {
  const { statusCode, data } = await createPlayerService(req.body)
  
  res.status(statusCode).json(data)
}

export const deletePlayerController = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  const { statusCode, data } = await deletePlayerService(id)

  res.status(statusCode).json(data)
}

export const updatePlayerController = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  const { statusCode, data } = await updatePlayerService(id, req.body)

  res.status(statusCode).json(data)
}