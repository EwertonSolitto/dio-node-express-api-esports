import { Router } from "express";
import { createPlayerController, deletePlayerController, getPlayerByIdController, getPlayersByCountryController, getPlayersByGameController, getPlayersByTeamController, getPlayersController, updatePlayerController } from "./controllers/players-controller";

const routes = Router()
const playerPath = '/api/players'
const teamsPath = 'api/teams'

routes.get(playerPath, getPlayersController)
routes.get(`${playerPath}/:id`, getPlayerByIdController)
routes.get(`${playerPath}/country/:name`, getPlayersByCountryController)
routes.get(`${playerPath}/game/:name`, getPlayersByGameController)
routes.get(`${playerPath}/team/:name`, getPlayersByTeamController)
routes.post(`${playerPath}/register`, createPlayerController)
routes.delete(`${playerPath}/:id`, deletePlayerController)
routes.patch(`${playerPath}/:id`, updatePlayerController)

export default routes