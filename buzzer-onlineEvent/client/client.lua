local isShow = false
local playTime = 0

CreateThread(function()
	while ESX == nil do
		Wait(1)
	end

    TriggerServerEvent("buzzer-onlineEvent:server:getPlaytime")
end)

RegisterNetEvent('buzzer-onlineEvent:client:updateMisson')
AddEventHandler('buzzer-onlineEvent:client:updateMisson',function(name, type, amount)
    TriggerServerEvent("buzzer-onlineEvent:server:updateMisson", name, type, amount)
end)

RegisterNetEvent('buzzer-onlineEvent:client:updatePlaytime')
AddEventHandler('buzzer-onlineEvent:client:updatePlaytime',function(playTimeDb)
    playTime = playTimeDb
end)

function ToggleEventUI()
    isShow = not isShow
    SendNUIMessage({
        toggle = isShow
    })
    SetNuiFocus(isShow, isShow)
end

RegisterNUICallback('close', function(data, cb)
    ToggleEventUI()
    cb(true)
end)

RegisterNUICallback('joinActivityHourly', function(data, cb)
    local name = data.eventName
    ESX.TriggerServerCallback('buzzer-onlineEvent:server:joinActivityHourly', function(result)
        if result then
            ESX.ShowNotification("Bắt đầu tham gia event " .. result.label)
            ToggleEventUI()
        end
        cb(result)
    end, name)
end)

RegisterNUICallback('claim', function(data, cb)
    local day = data.day
    ESX.TriggerServerCallback('buzzer-onlineEvent:server:claimDay', function(result)
        if result then
            ESX.ShowNotification("Đã nhận quà thành công")
        else
            ESX.ShowNotification("Đã nhận quà")
        end
        cb(result)
    end, day)
end)

RegisterNUICallback('claimPlayTime', function(data, cb)
    local timeReward = tonumber(data.timeReward)
    ESX.TriggerServerCallback('buzzer-onlineEvent:server:claimPlayTime', function(result)
        if result then
            ESX.ShowNotification("Đã nhận quà thành công")
        end
        cb(result)
    end, timeReward)
end)

RegisterCommand('ToggleEventUI', function()
    if not ESX.PlayerData.dead then
        ESX.TriggerServerCallback('buzzer-onlineEvent:server:retriveData', function(eventData)
            if eventData and eventData ~= {} then
                eventData.timeReward.playTime = playTime
                ToggleEventUI()
                SendNUIMessage({
                    eventData = eventData
                })
            end
        end)
    end
end)

RegisterKeyMapping('ToggleEventUI', 'Toggle Event UI', 'keyboard', 'j')

RegisterCommand('nv', function(source, args, raw)
    local name, amount = args[1], tonumber(args[2]) or 0
    if name and amount then
        TriggerServerEvent("buzzer-onlineEvent:server:updateMisson", name, amount)
    end
end)

CreateThread(function()
    while true do
		Wait(60000)
        playTime = playTime + 1
        TriggerServerEvent("buzzer-onlineEvent:server:addHour")
    end
end)