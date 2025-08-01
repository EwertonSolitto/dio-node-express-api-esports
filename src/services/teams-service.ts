import { HttpResponse } from "../models/http-response"
import { TeamModel } from "../models/team-models"
import { getPlayersByTeamIdRepository } from "../repositories/players-repository"
import { createTeamRepository, deleteTeamRepository, getAllTeamsRepository, getTeamByIdRepository, getTeamByNameRepository, getTeamsByCountryRepository, updateTeamRepository } from "../repositories/teams-repository"
import { StatusCode } from "../utils/status-code"

export const getAllTeamsService = async (): Promise<HttpResponse<TeamModel[]>> => {
  return { statusCode: StatusCode.OK, data: await getAllTeamsRepository()} 
}

export const getTeamByIdService = async (id: number): Promise<HttpResponse<TeamModel | {}>> => {
  const data = await getTeamByIdRepository(id)

  if(data) {
    return { statusCode: StatusCode.OK, data}  
  }

  return { statusCode: StatusCode.NoContent, data: {} }
}

export const getTeamsByCountryService = async (country: string): Promise<HttpResponse<TeamModel[] | {}>> => {
  if (country.length < 4) {
    country = country.toUpperCase()
  } else {
    country = country.split('_').map((string) => string.charAt(0).toUpperCase() + string.slice(1)).join(' ')
  }
  
  const data = await getTeamsByCountryRepository(country)

  if(data.length > 0) {
    return { statusCode: StatusCode.OK, data}  
  }

  return { statusCode: StatusCode.NoContent, data: {} }
}

export const createTeamService = async (team: TeamModel): Promise<HttpResponse<string>> => {
  const isSameTeamName = await getTeamByNameRepository(team.name)

  if(isSameTeamName !== null) {
    return { statusCode: StatusCode.BadRequest, data: 'Bad Request: Nickname has already been used.' }
  }
  
  if(team.country.length > 0 && team.games.length > 0 && team.name.length > 0) {
    try {
      await createTeamRepository(team)
    } catch(error) {
      return { statusCode: StatusCode.BadRequest, data: `Bad Request: ${error}` }
    }
    
    return { statusCode: StatusCode.Created, data: "Team created!"}
  }

  return { statusCode: StatusCode.BadRequest, data: "Bad Request" }
}

export const deleteTeamService = async (id: number): Promise<HttpResponse<string>> => {
  const teamExists = await getTeamByIdRepository(id)
  if (teamExists) {
    const playersToRemove = await getPlayersByTeamIdRepository(id)
    const data = await deleteTeamRepository(id, playersToRemove)

    return { statusCode: StatusCode.OK, data}  
  }

  return { statusCode: StatusCode.BadRequest, data: 'Bad Request' }
}

export const updateTeamService = async (id: number, updatedTeam: TeamModel) => {
  const teamExists = await getTeamByIdRepository(id)

  if (teamExists && updatedTeam.country.length > 0 && updatedTeam.games.length > 0 && updatedTeam.name.length > 0) {
    const data = await updateTeamRepository(id, updatedTeam)
  
    if (data) return { statusCode: StatusCode.OK, data: 'Team updated!'} 
  }

  return { statusCode: StatusCode.BadRequest, data: 'Bad Request' }
}