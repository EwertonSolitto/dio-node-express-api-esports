import { HttpResponse } from "../models/http-response"
import { TeamBaseModel, TeamModel, TeamModelKeys } from "../models/team-models"
import { getAllTeamsRepository } from "../repositories/teams-repository"
import { StatusCode } from "../utils/status-code"

export const getAllTeamsService = async (): Promise<HttpResponse<TeamModel[]>> => {
  return { statusCode: StatusCode.OK, data: await getAllTeamsRepository()} 
}

export const getTeamByIdService = async (id: number): Promise<HttpResponse<TeamModel | {}>> => {
  const data = await getAllTeamsRepository()
  const selectedTeam =  data.find(team => team.id === id) 

  if(selectedTeam) {
    return { statusCode: StatusCode.OK, data: selectedTeam}  
  }

  return { statusCode: StatusCode.NoContent, data: {} }
}

export const getTeamsByNameService = async (name: string, searchValue: TeamModelKeys): Promise<HttpResponse<TeamModel[] | {}>> => {
  const data = await getAllTeamsRepository()
  const filteredTeams = data.filter((team) => team[searchValue].toLowerCase().includes(name))

  if(filteredTeams.length > 0) {
    return { statusCode: StatusCode.OK, data: filteredTeams}  
  }

  return { statusCode: StatusCode.NoContent, data: {} }
}

export const createTeamService = async (team: TeamBaseModel): Promise<HttpResponse<string>> => {
  if(Object.keys(team).length === 4 && team.country.length > 0 && team.games.length > 0 && team.name.length > 0) {
    const allTeams = await getAllTeamsRepository()

    allTeams.push({
      id: allTeams[allTeams.length - 1].id + 1,
      name: team.name,
      country: team.country,
      games: team.games,
    })
    
    return { statusCode: StatusCode.Created, data: "Team created!"}
  }

  return { statusCode: StatusCode.BadRequest, data: "Bad Request" }
}

export const deleteTeamService = async (id: number): Promise<HttpResponse<string>> => {
  const data = await getAllTeamsRepository()
  const index = data.findIndex((team) => team.id === id)
  
  if(index !== -1) {
    data.splice(index, 1)

    return { statusCode: StatusCode.OK, data: 'Team removed!'}  
  }

  return { statusCode: StatusCode.BadRequest, data: 'Bad Request' }
}

export const updateTeamService = async (id: number, updatedTeam: TeamBaseModel) => {
  const data = await getAllTeamsRepository()
  const index = data.findIndex(team => team.id === id)

  if(Object.keys(updatedTeam).length === 4 && index !== -1 && updatedTeam.country.length > 0 && updatedTeam.games.length > 0 && updatedTeam.name.length > 0) {
    data[index] = {
      ...data[index],
      name: updatedTeam.name,
      games: updatedTeam.games,
      country: updatedTeam.country
    }

    return { statusCode: StatusCode.OK, data: 'Team updated!'}  
  }

  return { statusCode: StatusCode.BadRequest, data: 'Bad Request' }
}