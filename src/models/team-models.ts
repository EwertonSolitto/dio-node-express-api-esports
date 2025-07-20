export type TeamBaseModel = {
  name: string,
  country: string,
  games: string[] 
}

export type TeamModelKeys = 'name' | 'country'

export interface TeamModel extends TeamBaseModel {
  id: number
}