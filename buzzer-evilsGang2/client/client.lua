BZ = {}
BZ.__index = BZ

function BZ:Init()
    local o = {}
    setmetatable(o, BZ)
    o.PlayerData = {}
    o.isOpen = false
    o.gangData = {
        gangName = "",
        gangText = "",
        gangLevel = 0,
        gangMember = 0,
        members = {},
        store = {},
        gangGrade = {},
        upgradeUnlock = {},
        upgradeRequire = {},
    }
    return o
end

CreateThread(function()
    rt = BZ:Init()
    if ESX.IsPlayerLoaded() then 
        rt.PlayerData = ESX.GetPlayerData()
    end
    ESX.TriggerServerCallback("buzzer-evilsgang:callback:getGangData", function(data)
        rt.gangData = data
    end, rt.PlayerData.job.name)
    Wait(1000)
    InitConfig()
    rt:EventHandler()
    rt:MainThread()
end)

function BZ:EventHandler()
    RegisterCommand('crew', function(source)
        if not IsPedDeadOrDying(PlayerPedId()) then
            self:OpenCrewList()
        end
    end)

    RegisterCommand('mycrew', function(source)
        if not IsPedDeadOrDying(PlayerPedId()) then
            self:OpenMyCrew()
        end
    end)

    RegisterNuiCallback('close', function(data)
        SetNuiFocus(false, false)
    end)
    
    RegisterNetEvent("esx:setJob")
    AddEventHandler("esx:setJob", function(job)
        self.PlayerData.job = job
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:getGangData", function(data)
            if (data) then
                self.gangData = data
            else
                self.gangData = {
                    gangName = "",
                    gangText = "",
                    gangLevel = 0,
                    gangMember = 0,
                    members = {},
                    store = {},
                    gangGrade = {},
                    upgradeUnlock = {},
                    upgradeRequire = {},
                }
            end
        end, self.PlayerData.job.name)
    end)

    RegisterNUICallback("requestToGang", function(data, cb)
        if self.gangData.gangName == "" then
            TriggerServerEvent("buzzer-evilsgang:server:requestToGang", data.gangName)
            cb(true)
        else
            cb(false)
        end
    end)

    RegisterNUICallback("createGang", function(data, cb)
        if self.gangData.gangName == "" then
            ESX.TriggerServerCallback("buzzer-evilsgang:callback:createGang", function(data)
                cb(data)
            end, data.gangName, data.gangLabel, data.slogan)
        else
            cb(false)
        end
    end)


    ---Call from js here
    RegisterNUICallback("kickFromGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:kickFromGang", function(data)
            cb(data)
        end, self.PlayerData.job.name, data.indentifier)
    end)

    RegisterNUICallback("renameGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:renameGang", function(data)
            cb(data)
        end, self.PlayerData.job.name, data.newGangName)
    end)

    RegisterNUICallback("editSlogan", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:editSlogan", function(data)
            cb(data)
        end, self.PlayerData.job.name, data.newSlogan)
    end)

    RegisterNUICallback("requestList", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:requestList", function(data)
            cb(data)
        end, self.PlayerData.job.name)
    end)

    RegisterNUICallback("leaveGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:leaveGang", function(data)
            cb(data)
        end, self.PlayerData.job.name)
    end)

    RegisterNUICallback("receiveDailyReward", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:receiveDailyReward", function(data)
            cb(data)
        end, self.PlayerData.job.name)
    end)

    RegisterNetEvent("buzzer-evilsgang:client:showNotify")
    AddEventHandler("buzzer-evilsgang:client:showNotify", function(msg)
        SendNUIMessage({
            event = 'show-notify',
            msg = msg
        })
    end)
end


function BZ:MainThread()

end

function InitConfig()
    SendNUIMessage({
        event = 'init-config',
        config = Config
    })
end

function BZ:OpenCrewList()
    ESX.TriggerServerCallback("buzzer-evilsgang:callback:getGangData", function(data)
        self.isOpen = true
        SetNuiFocus(true, true)
        SendNUIMessage({
            event = "toggle",
            data = "list",
            gangs = data,
            myGang = self.gangData
        })
    end)
end


function BZ:OpenMyCrew()
    ESX.TriggerServerCallback("buzzer-evilsgang:callback:getGangData", function(data, playerData)
        self.isOpen = true
        SetNuiFocus(true, true)
        SendNUIMessage({
            event = "toggle",
            data = "detail",
            gang = data,
            playerData = playerData
        })
    end, self.PlayerData.job.name)

    ESX.TriggerServerCallback("buzzer-evilsgang:callback:getDailyReward", function(isReceived)
        SendNUIMessage({
            event = "dailyReward",
            isReceived = isReceived
        })
    end, self.PlayerData.job.name)
end
