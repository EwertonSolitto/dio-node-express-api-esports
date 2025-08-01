import { Router } from "express";
import { createPlayerController, deletePlayerController, getPlayerByIdController, getPlayersByCountryController, getPlayersByGameController, getPlayersController, updatePlayerController } from "./controllers/players-controller";
import { createTeamController, deleteTeamController, getTeamByIdController, getTeamsByCountryController, getTeamsController, updateTeamController } from "./controllers/teams-controller";

const routes = Router()
const playerPath = '/api/players'
const teamPath = '/api/teams'

routes.get(playerPath, getPlayersController)
routes.get(`${playerPath}/:id`, getPlayerByIdController)
routes.get(`${playerPath}/country/:country`, getPlayersByCountryController)
routes.get(`${playerPath}/game/:game`, getPlayersByGameController)
routes.post(`${playerPath}/register/:teamid`, createPlayerController)
routes.delete(`${playerPath}/:id`, deletePlayerController)
routes.put(`${playerPath}/:id`, updatePlayerController)

routes.get(teamPath, getTeamsController)
routes.get(`${teamPath}/:id`, getTeamByIdController)
routes.get(`${teamPath}/country/:name`, getTeamsByCountryController)
routes.post(`${teamPath}/register`, createTeamController)
routes.delete(`${teamPath}/:id`, deleteTeamController)
routes.put(`${teamPath}/:id`, updateTeamController)

export default routes