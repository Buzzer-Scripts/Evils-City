local spawnned = false
local pickupData = {}

RegisterNetEvent('buzzer-halloweenGame:server:requestSync', function()
    local src = source

    TriggerClientEvent('buzzer-halloweenGame:client:sync', src, spawnned)
end)

RegisterNetEvent('buzzer-halloweenGame:server:pickup', function()
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    if not pickupData[xPlayer.getIdentifier()] then
        pickupData[xPlayer.getIdentifier()] = {
            name = GetPlayerName(src),
            amount = 1
        }
    else
        pickupData[xPlayer.getIdentifier()].amount = pickupData[xPlayer.getIdentifier()].amount + 1
    end

    local sortedData = {}
    for _, data in pairs(pickupData) do
        table.insert(sortedData, data)
    end
    table.sort(sortedData, function(a, b) return a.amount > b.amount end)

    local top10Players = {}
    for i = 1, 10 do
        if sortedData[i] then
            table.insert(top10Players, sortedData[i])
        end
    end

    TriggerClientEvent('buzzer-halloweenGame:client:syncPoint', -1, top10Players)
end)

function loopEvents()
    TriggerClientEvent('buzzer-halloweenGame:client:onStartTime', -1)
    Wait(Config.TimeStart * 1000)
    spawnned = true
    TriggerClientEvent('buzzer-halloweenGame:client:sync', -1, spawnned)
    Wait((Config.TimeEvent+5) * 1000)
    spawnned = false
    TriggerClientEvent('buzzer-halloweenGame:client:sync', -1, spawnned)
end

RegisterCommand('startevent', function(source)
    loopEvents()
end)