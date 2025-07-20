export type PlayerBaseModel = {
  name: string,
  game: string,
  team: string,
  country: string
}

export interface PlayerModel extends PlayerBaseModel {
  id: number
}