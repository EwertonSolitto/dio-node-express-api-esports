import { Request, Response } from "express"
import { createPlayerService, deletePlayerService, getAllPlayersService, getPlayerByIdService, getPlayersByNameService, updatePlayerService } from "../services/players-service"
import { PlayerModelKeys } from "../models/player-models"

export const getPlayersController = async (req: Request, res: Response) => {
  const { statusCode, data } = await getAllPlayersService()

  res.status(statusCode).json(data)
}

export const getPlayerByIdController = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  const { statusCode, data } = await getPlayerByIdService(id)

  res.status(statusCode).json(data)
}

export const getPlayersByNameController = async (req: Request, res: Response) => {
  const name = req.params.name
  const playerSearchKey: PlayerModelKeys = req.url.split('/')[3]
  const { statusCode, data } = await getPlayersByNameService(name, playerSearchKey)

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