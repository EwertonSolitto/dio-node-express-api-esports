import { teams } from "../data/teams"
import { TeamBaseModel } from "../models/team-models"
import { StatusCode } from "../utils/status-code"

export const getAllTeamsRepository = async () => {
  return teams
}

export const createTeamRepository = async (team: TeamBaseModel): Promise<StatusCode> => {
  const allTeams = await getAllTeamsRepository()

  allTeams.push({
    id: allTeams[allTeams.length - 1].id + 1,
    name: team.name,
    country: team.country,
    games: team.games,
  })

  return StatusCode.Created
}