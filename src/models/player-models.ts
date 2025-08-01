export type PlayerModel = {
  name: string,
  game: string,
  country: string
}

export interface PlayerDatabaseModel extends PlayerModel {
  id: number,
  teamId: number
}