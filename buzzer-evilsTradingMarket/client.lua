local ESX = exports['es_extended']:getSharedObject()
local PlayerData = {}

RegisterNetEvent('esx:playerLoaded', function(xPlayer)
    PlayerData = xPlayer
    PlayerLoaded = true
end)

AddEventHandler('esx:setPlayerData', function(key, val)
    PlayerData[key] = val
end)

AddEventHandler('onResourceStart', function(name)
    if name == GetCurrentResourceName() then
        Wait(2000)
        PlayerData = ESX.GetPlayerData()
    end
end)

RegisterCommand('trade', function()
    openTrade()
end)

function openTrade()
    SendNUIMessage({
        action = 'open',
        inventory = getInventory()

    })
    loadProfile()
    SetNuiFocus(true, true)
end

function closeTrade()
    SendNUIMessage({
        action = 'close',
    })

    SetNuiFocus(false, false)
end

function getInventory()
    local inventory = {}
    local p = promise.new()

    ESX.TriggerServerCallback('buzzer-evilsTradingMarket:server:getInventory', function(data) 
        for k, v in pairs(data) do
            if v.count > 0 then
                table.insert(inventory, v)
            end
        end
        p:resolve(inventory)
    end)
    return Citizen.Await(p)
end

function getSelling()
    local selling = {}
    local p = promise.new()

    ESX.TriggerServerCallback('buzzer-evilsTradingMarket:server:getSelling', function(data) 
        for k, v in pairs(data) do
            if v.count > 0 then
                table.insert(selling, v)
            end
        end
        p:resolve(selling)
    end)

    return Citizen.Await(p)
end

function loadProfile()
    ESX.TriggerServerCallback('buzzer-evilsTradingMarket:getProfile', function(data) 
        SendNUIMessage({
            action = 'profile',
            name = data.name,
            money = data.money,
            bank = data.bank
        })
    end)
end

RegisterNuiCallback('close', function(data, cb)
    closeTrade()
end)

RegisterNuiCallback('myInventory', function(data, cb)
    loadProfile()
    cb(getInventory())
end)

RegisterNuiCallback('mySelling', function(data, cb)
    loadProfile()
    cb(getSelling())
end)

RegisterNuiCallback('removeItem', function(data, cb)
    loadProfile()
    local p = promise.new()
    
    ESX.TriggerServerCallback('buzzer-evilsTradingMarket:server:RemoveItem', function(status) 
        p:resolve(status)
    end, tonumber(data.id))

    cb(Citizen.Await(p))
end)

RegisterNuiCallback('SellItems', function(data, cb)
    loadProfile()
    local p = promise.new()

    ESX.TriggerServerCallback('buzzer-evilsTradingMarket:server:SellItems', function(status) 
        p:resolve(status)
    end, data.name, tonumber(data.amountsell), tonumber(data.price))

    cb(Citizen.Await(p))
end)

RegisterNuiCallback('LikeItem', function(data, cb)
    loadProfile()
    TriggerServerEvent('buzzer-evilsTradingMarket:server:likeItem', tonumber(data.id), data.status)
end)

RegisterNuiCallback('BuyItems', function(data, cb)
    local p = promise.new()

    ESX.TriggerServerCallback('buzzer-evilsTradingMarket:server:BuyItems', function(status) 
        p:resolve(status)
    end, data.cart)
    loadProfile()
    cb(Citizen.Await(p))
end)

RegisterNuiCallback('GetAllSellingItems', function(data, cb)
    local p = promise.new()

    ESX.TriggerServerCallback('buzzer-evilsTradingMarket:server:getAllSellingItems', function(status) 
        p:resolve(status)
    end)
    loadProfile()
    cb(Citizen.Await(p))
end)
