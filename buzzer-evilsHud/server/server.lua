local connectedPlayers, maxPlayers = {}, 1000

ESX.RegisterServerCallback('buzzer-evilsHud:getConnectedPlayers', function(source, cb)
	cb(connectedPlayers, maxPlayers)
end)

AddEventHandler('esx:setJob', function(playerId, job, lastJob)
	connectedPlayers[playerId].job = job.name
	TriggerClientEvent('buzzer-evilsHud:updateConnectedPlayers', -1, connectedPlayers)
end)

RegisterNetEvent('esx:playerLoaded')
AddEventHandler('esx:playerLoaded', function(playerId)
	AddPlayerToScoreboard(playerId, true)
end)

AddEventHandler('esx:playerDropped', function(playerId)
	connectedPlayers[playerId] = nil
	TriggerClientEvent('buzzer-evilsHud:updateConnectedPlayers', -1, connectedPlayers)
end)

AddEventHandler('onResourceStart', function(resource)
	if resource == GetCurrentResourceName() then
		Citizen.Wait(1000)
		AddPlayersToScoreboard()

		for k, v in pairs(connectedPlayers) do
			local xPlayer = ESX.GetPlayerFromId(k)
	
			if not xPlayer then
				connectedPlayers[k] = nil
			end
		end
	end
end)

function AddPlayerToScoreboard(playerId, update)
	local xPlayer = ESX.GetPlayerFromId(playerId)
	connectedPlayers[playerId] = {}
	connectedPlayers[playerId].playerId = playerId
	connectedPlayers[playerId].name = xPlayer.getName()
	connectedPlayers[playerId].job = xPlayer.job.name
	if update then
		Wait(3000)
		TriggerClientEvent('buzzer-evilsHud:updateConnectedPlayers', -1, connectedPlayers)
	end
end

function AddPlayersToScoreboard()
	local players = ESX.GetPlayers()
	for i=1, #players do
		AddPlayerToScoreboard(players[i], false)
	end
	Wait(3000)
	TriggerClientEvent('buzzer-evilsHud:updateConnectedPlayers', -1, connectedPlayers)
end

ESX.RegisterCommand('refreshHUD', 'admin', function(xPlayer, args, showError)
	connectedPlayers = {}
	AddPlayersToScoreboard()
end, false, {help = 'Refresh hud!'})