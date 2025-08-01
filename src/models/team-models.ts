export type TeamModel = {
  name: string,
  country: string,
  games: string[] 
}

export interface TeamDatabaseModel extends TeamModel {
  id: number
}