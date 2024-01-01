local isLoaded = false
local currentShop = nil
local isOpen = false
local blipList = {}

RegisterNetEvent('esx:playerLoaded', function(playerData)
    Wait(2000)

    isLoaded = true
end)

AddEventHandler('onResourceStart', function(name)
    if GetCurrentResourceName() == name then
        Wait(2000)

        isLoaded = true
    end
end)

AddEventHandler('onResourceStop', function(name)
    if GetCurrentResourceName() == name then
        for k, v in pairs(blipList) do
            RemoveBlip(v)
        end
    end
end)

RegisterNuiCallback('close', function(data)

    if currentShop then
        ESX.TextUI('[E] để mua hàng', 'info')
    end
    SetNuiFocus(false, false)
end)

RegisterNuiCallback('BuyItem', function(data)
    if data and data.totalMoney > 0 then
        TriggerServerEvent('buzzer-evilsShop:server:BuyItem', data.moneyType, data.itemBuy, data.totalMoney)

        updateInfo()
    else
        ESX.ShowNotification('Chưa chọn đồ để mua')
    end
end)

CreateThread(function()
    while not isLoaded do
        Wait(0)
    end

    for k, v in pairs(Config.Location) do
        for key, location in pairs(v.coords) do
            createBlip(location, v.sprite, 0.8, 4, v.color, v.name)
            local boxZone = BoxZone:Create(location, 3.0, 3.0, {
                name = k..'_'..key,
                debugPoly = false,
                minZ = location.z - 1.0,
                maxZ = location.z + 3.0,
            })

            boxZone:onPlayerInOut(function(isPointInside)
                if isPointInside then
                    currentShop = k

                    ESX.TextUI('[E] để mua hàng', 'info')
                else
                    currentShop = nil

                    ESX.HideUI()
                end
            end)
        end
    end

    while true do
        local sleep = 500

        if currentShop then
            sleep = 5
            if IsControlJustPressed(0, 38) then

                openShop(Config.Store[currentShop])

                ESX.HideUI()
            end
        end

        Wait(sleep)
    end
end)

function openShop(data)

    updateInfo()

    SendNUIMessage({
        type = 'toggle',
        show = true,
        itemList = data,
    })

    SetNuiFocus(true, true)
end

function updateInfo()
    local name = GetPlayerName(PlayerId())
    local bank = 0
    local cash = 0
    for k, v in pairs(ESX.GetPlayerData().accounts) do
        if v.name == 'bank' then
            bank = v.money
        elseif v.name == 'money' then
            cash = v.money
        end
    end
    
    SendNUIMessage({
        type = 'info',
        name = name,
        bank = bank,
        cash = cash,
    })

end

function createBlip(coords, sprite, scale, display, color, name)
    local blip = AddBlipForCoord(coords)
    SetBlipSprite(blip, sprite)
    SetBlipScale(blip, scale)
    SetBlipDisplay(blip, display)
    SetBlipColour(blip, color)
    SetBlipAsShortRange(blip, true)
    BeginTextCommandSetBlipName("STRING")
    AddTextComponentString(name)
    EndTextCommandSetBlipName(blip)

    table.insert(blipList, blip)
end