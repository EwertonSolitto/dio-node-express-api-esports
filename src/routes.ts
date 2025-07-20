import { Router } from "express";
import { createPlayerController, deletePlayerController, getPlayerByIdController, getPlayersByNameController, getPlayersController, updatePlayerController } from "./controllers/players-controller";

const routes = Router()
const playerPath = '/api/players'
const teamsPath = 'api/teams'

routes.get(playerPath, getPlayersController)
routes.get(`${playerPath}/:id`, getPlayerByIdController)
routes.get(`${playerPath}/name/:name`, getPlayersByNameController)
routes.get(`${playerPath}/country/:name`, getPlayersByNameController)
routes.get(`${playerPath}/game/:name`, getPlayersByNameController)
routes.get(`${playerPath}/team/:name`, getPlayersByNameController)
routes.post(`${playerPath}/register`, createPlayerController)
routes.delete(`${playerPath}/:id`, deletePlayerController)
routes.patch(`${playerPath}/:id`, updatePlayerController)

export default routes