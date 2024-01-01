ESX = exports['es_extended']:getSharedObject()

AddEventHandler('onResourceStart', function(name)
    if name == GetCurrentResourceName() then
        Wait(2000)
        TriggerServerEvent('buzzer-evilsAddCoin:server:login')
    end
end)

RegisterNetEvent('buzzer-evilsAddCoin:client:open', function()
    Open()
end)

function Open()
    SendNUIMessage({
        action = 'open',
        bankinfo = Config.Bank
    })

    SetNuiFocus(true, true)
end

RegisterNuiCallback('close', function(data, cb)
    SendNUIMessage({
        action = 'close',
    })
    SetNuiFocus(false, false)
end)

RegisterNuiCallback('checkID', function(data, cb)
    if data and data.id then
        ESX.TriggerServerCallback('buzzer-evilsAddCoin:server:checkID', function(data) 
            cb(data)
        end, tonumber(data.id))
    else
        cb(false)
    end
end)