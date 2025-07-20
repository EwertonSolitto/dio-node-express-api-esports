export type PlayerBaseModel = {
  name: string,
  game: string,
  team: string,
  country: string
}

export type PlayerModelKeys = 'name' | 'game' | 'team' | 'country'

export interface PlayerModel extends PlayerBaseModel {
  id: number
}