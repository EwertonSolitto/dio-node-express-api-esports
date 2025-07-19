dio-node-express-api-esports

Tema: Esports

SERVICES

	Controller - Player

		GET - api/players

		GET - api/players/{id}

		POST - api/players

		DELETE - api/players/{id}

		PATCH - api/players/{id}

	Controller - Teams
	
		GET - api/teams

REPOSITORIES

	Player
	
		getAllPlayer()
		
		getPlayerById()
		
		postPlayer(PlayerModel)
		
		deletePlayer(PlayerModel.id)
		
		editPlayer(PlayerModel.id, newPlayerModel)
		
	Teams
	
		getAllTeams()
		
MODELS

	Player
	
		{
			
		}

	Teams
	
		{
		
		}
		
DATA

	player-list.json
	team-list.json
	