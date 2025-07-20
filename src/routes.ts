import { Router } from "express";
import { createPlayerController, deletePlayerController, getPlayerByIdController, getPlayersByNameController, getPlayersController, updatePlayerController } from "./controllers/players-controller";
import { createTeamController, deleteTeamController, getTeamByIdController, getTeamsByNameController, getTeamsController, updateTeamController } from "./controllers/teams-controller";

const routes = Router()
const playerPath = '/api/players'
const teamPath = '/api/teams'

routes.get(playerPath, getPlayersController)
routes.get(`${playerPath}/:id`, getPlayerByIdController)
routes.get(`${playerPath}/name/:name`, getPlayersByNameController)
routes.get(`${playerPath}/country/:name`, getPlayersByNameController)
routes.get(`${playerPath}/game/:name`, getPlayersByNameController)
routes.get(`${playerPath}/team/:name`, getPlayersByNameController)
routes.post(`${playerPath}/register`, createPlayerController)
routes.delete(`${playerPath}/:id`, deletePlayerController)
routes.patch(`${playerPath}/:id`, updatePlayerController)

routes.get(teamPath, getTeamsController)
routes.get(`${teamPath}/:id`, getTeamByIdController)
routes.get(`${teamPath}/name/:name`, getTeamsByNameController)
routes.get(`${teamPath}/country/:name`, getTeamsByNameController)
routes.post(`${teamPath}/register`, createTeamController)
routes.delete(`${teamPath}/:id`, deleteTeamController)
routes.patch(`${teamPath}/:id`, updateTeamController)

export default routes