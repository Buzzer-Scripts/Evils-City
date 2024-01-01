ESX = exports['es_extended']:getSharedObject()
local open = false

RegisterCommand('baucua', function()
    toggle()
end)

function toggle()
    open = not open

    SendNUIMessage({
        action = 'toggle',
        status = open
    })

    SetNuiFocus(open, open)
end

RegisterNuiCallback('close', function(data, cb)
    toggle()
end)

RegisterNuiCallback('getDice', function(data, cb)
    local p = promise.new()

    ESX.TriggerServerCallback('buzzer-evilsBauCua:server:getDice', function(data) 
        p:resolve(data)
    end)

    cb(Citizen.Await(p))
end)

RegisterNuiCallback('getBet', function(data, cb)
    local p = promise.new()

    ESX.TriggerServerCallback('buzzer-evilsBauCua:server:getBet', function(data) 
        p:resolve(data)
    end)

    cb(Citizen.Await(p))
end)

RegisterNuiCallback('Bet', function(data, cb)
    TriggerServerEvent('buzzer-evilsBauCua:server:Bet', data.side, tonumber(data.amount))
end)

RegisterNuiCallback('resetBet', function(data, cb)
    TriggerServerEvent('buzzer-evilsBauCua:server:resetBet')
end)

RegisterNetEvent('buzzer-evilsBauCua:client:setTime', function(time)
    SendNUIMessage({
        action = 'countingBet',
        time = time
    })
end)

RegisterNetEvent('buzzer-evilsBauCua:client:refreshGame', function()
    SendNUIMessage({
        action = 'refreshGame',
    })
end)

RegisterNetEvent('buzzer-evilsBauCua:client:refreshBet', function()
    SendNUIMessage({
        action = 'refreshBet',
    })
end)