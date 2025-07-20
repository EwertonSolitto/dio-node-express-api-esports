import express from 'express'
import { getPlayersController } from './controllers/players-controller'
import routes from './routes'

export const createApp = () => {
  const app = express()

  app.use(express.json())

  app.use('/', routes)

  return app
}