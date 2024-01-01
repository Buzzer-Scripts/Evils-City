local ESX = exports['es_extended']:getSharedObject()

RegisterCommand('banitem', function()
    openSell()
end)

RegisterNetEvent('buzzer-evilsChoTroi:reloadPrice', function()
    ESX.TriggerServerCallback('buzzer-evilsChoTroi:server:getData', function(data) 
        SendNUIMessage({
            action = 'update',
            items = data
        })
    end)
end)

function openSell()
    ESX.TriggerServerCallback('buzzer-evilsChoTroi:server:getData', function(data) 
        SendNUIMessage({
            action = 'open',
            items = data
        })
        SetNuiFocus(true, true)
    end)
end

function closeSell()
    SendNUIMessage({
        action = 'close',
    })
    SetNuiFocus(false, false)
end

RegisterNuiCallback('close', function(data, cb)
    closeSell()
end)

RegisterNuiCallback('SellItems', function(data, cb)
    local p = promise.new()

    ESX.TriggerServerCallback('buzzer-evilsChoTroi:server:SellItems', function(status) 
        p:resolve(status)
    end, data.item, tonumber(data.amount), tonumber(data.price))

    cb(Citizen.Await(p))
end)