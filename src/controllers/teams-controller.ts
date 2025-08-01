import { Request, Response } from "express"
import { TeamModelKeys } from "../models/team-models"
import { createTeamService, deleteTeamService, getAllTeamsService, getTeamByIdService, getTeamsByCountryService, updateTeamService } from "../services/teams-service"

export const getTeamsController = async (req: Request, res: Response) => {
  const { statusCode, data } = await getAllTeamsService()

  res.status(statusCode).json(data)
}

export const getTeamByIdController = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  const { statusCode, data } = await getTeamByIdService(id)

  res.status(statusCode).json(data)
}

export const getTeamsByCountryController = async (req: Request, res: Response) => {
  const country = req.params.name
  const { statusCode, data } = await getTeamsByCountryService(country)

  res.status(statusCode).json(data)
}

export const createTeamController = async (req: Request, res: Response) => {
  const { statusCode, data } = await createTeamService(req.body)
  
  res.status(statusCode).json(data)
}

export const deleteTeamController = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  const { statusCode, data } = await deleteTeamService(id)

  res.status(statusCode).json(data)
}

export const updateTeamController = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  const { statusCode, data } = await updateTeamService(id, req.body)

  res.status(statusCode).json(data)
}