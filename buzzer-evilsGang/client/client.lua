BZ = {}
BZ.__index = BZ
rt = nil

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
    }
    return o
end

RegisterNetEvent('esx:playerLoaded', function()
    while ESX.GetPlayerData().job == nil do
        Wait(0)
    end

    rt = BZ:Init()
    rt.PlayerData = ESX.GetPlayerData()
    ESX.TriggerServerCallback("buzzer-evilsgang:callback:getGangData", function(data, playerData)
        rt.gangData = data
    end, rt.PlayerData.job2.name)
    Wait(1000)
    rt:EventHandler()
    rt:MainThread()
end)

AddEventHandler('onResourceStart', function(name)
    if GetCurrentResourceName() == name then
        Wait(2000)
        rt = BZ:Init()
        rt.PlayerData = ESX.GetPlayerData()
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:getGangData", function(data, playerData)
            rt.gangData = data
        end, rt.PlayerData.job2.name)
        Wait(1000)
        rt:EventHandler()
        rt:MainThread()
    end
end)

RegisterKeyMapping('ToggleGangUIAS', 'Toggle Gang UI', 'keyboard', 'F10')

RegisterCommand('ToggleGangUIAS', function(source, args, raw)
    if not IsPedDeadOrDying(PlayerPedId()) then
        InitConfig()
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:getGangData", function(data, playerData)
            local nuiData = {}
            if data then
                ESX.TriggerServerCallback("buzzer-evilsgang:callback:getRequestsApplication", function(requests)
                    if requests > 0 then
                        SendNUIMessage({
                            event = "requestApplication",
                        })
                    end
                end, rt.PlayerData.job2.name)
                ESX.TriggerServerCallback("buzzer-evilsgang:callback:getDailyReward", function(isReceived)
                    SendNUIMessage({
                        event = "dailyReward",
                        isReceived = isReceived
                    })
                end, rt.PlayerData.job2.name)


                nuiData = {
                    event = "toggle",
                    data = "detail",
                    gang = data,
                    playerData = playerData
                }
            else
                nuiData = {
                    event = "toggle",
                    data = "list",
                    gangs = playerData,
                    myGang = rt.gangData
                }
            end

            SetNuiFocus(true, true)
            SendNUIMessage(nuiData)
        end, rt.PlayerData.job2.name)
    end
end)

function BZ:EventHandler()
    RegisterCommand('setGangPos', function(source)
        if not IsPedDeadOrDying(PlayerPedId()) then
            local pedCoords = GetEntityCoords(PlayerPedId(), true)
            TriggerServerEvent("buzzer-evilsgang:server:changeInventoryPos", self.PlayerData.job2.name, pedCoords)
        end
    end)

    RegisterNUICallback("setGaragePos", function(data, cb)
        local gang = Config.Gangs[self.gangData.gangName]

        local pedCoords = GetEntityCoords(PlayerPedId(), true)
        local dist = #(gang.Pos.coords - pedCoords)
        if (dist > gang.Pos.Dist) then
            TriggerEvent("buzzer-evilsgang:client:showNotify", "Ngoài Phạm Vi Cho Phép")
            return
        end

        ESX.TriggerServerCallback("buzzer-evilsgang:callback:setGaragePos", function(data)
            cb(data)
        end, self.PlayerData.job2.name, pedCoords)
    end)

    RegisterNUICallback("setInventoryPos", function(data, cb)
        local gang = Config.Gangs[self.gangData.gangName]

        local pedCoords = GetEntityCoords(PlayerPedId(), true)
        local dist = #(gang.Pos.coords - pedCoords)
        if (dist > gang.Pos.Dist) then
            TriggerEvent("buzzer-evilsgang:client:showNotify", "Ngoài Phạm Vi Cho Phép")
            return
        end

        ESX.TriggerServerCallback("buzzer-evilsgang:callback:setInventoryPos", function(data)
            cb(data)
        end, self.PlayerData.job2.name, pedCoords)
    end)

    RegisterNUICallback("setClothesPos", function(data, cb)
        local gang = Config.Gangs[self.gangData.gangName]

        local pedCoords = GetEntityCoords(PlayerPedId(), true)
        local dist = #(gang.Pos.coords - pedCoords)
        if (dist > gang.Pos.Dist) then
            TriggerEvent("buzzer-evilsgang:client:showNotify", "Ngoài Phạm Vi Cho Phép")
            return
        end
        
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:setClothesPos", function(data)
            cb(data)
        end, self.PlayerData.job2.name, pedCoords)
    end)

    RegisterNUICallback('checkHouse', function(data, cb)
        local gang = Config.Gangs[self.gangData.gangName]
    
        if gang then
            if self.PlayerData.job2.grade_name == 'boss' then
                cb({
                    status = true,
                })
            else
                cb({
                    status = false,
                    msg = 'Bạn không phải chủ gang'
                })
            end
        else
            cb({
                status = false,
                msg = 'Chưa có nhà gang'
            })
        end
    end)

    RegisterNuiCallback('close', function(data)
        SetNuiFocus(false, false)
        if (data and data.msg) then
            ESX.ShowNotification(data.msg)
        end
    end)
    
    RegisterNetEvent("esx:setJob2")
    AddEventHandler("esx:setJob2", function(job)
        self.PlayerData.job2 = job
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
        end, self.PlayerData.job2.name)
    end)

    RegisterNUICallback("approveToGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:approveToGang", function(data)
            cb(data)
        end, data.gangName, data.identifier)
    end)

    RegisterNUICallback("requestToGang", function(data, cb)
        if not self.gangData then
            ESX.TriggerServerCallback("buzzer-evilsgang:callback:requestToGang", function(result)
                cb(result)
            end, data.gangName)
        else
            cb(false)
        end
    end)

    RegisterNUICallback("approveToGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:approveToGang", function(data)
            cb(data)
        end, self.PlayerData.job2.name, data.identifier)
    end)

    RegisterNUICallback("rejectJoinGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:rejectJoinGang", function(data)
            cb(data)
        end, self.PlayerData.job2.name, data.identifier)
    end)

    RegisterNUICallback("createGang", function(data, cb)
        if not self.gangData then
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
        end, self.PlayerData.job2.name, data.indentifier)
    end)

    RegisterNUICallback("renameGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:renameGang", function(data)
            cb(data)
        end, self.PlayerData.job2.name, data.newGangName)
    end)

    RegisterNUICallback("editSlogan", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:editSlogan", function(data)
            cb(data)
        end, self.PlayerData.job2.name, data.newSlogan)
    end)

    RegisterNUICallback("requestList", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:requestList", function(data)
            cb(data)
        end, self.PlayerData.job2.name)
    end)

    RegisterNUICallback("leaveGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:leaveGang", function(data)
            cb(data)
        end, self.PlayerData.job2.name)
    end)

    RegisterNUICallback("receiveDailyReward", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:receiveDailyReward", function(data)
            cb(data)
        end, self.PlayerData.job2.name)
    end)

    RegisterNUICallback("setGrade", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:setGrade", function(data)
            cb(data)
        end, self.PlayerData.job2.name, data.members, data.grade)
    end)

    RegisterNUICallback("upgradeGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:upgradeGang", function(data)
            cb(data)
        end, self.PlayerData.job2.name, data.members, data.grade)
    end)

    RegisterNUICallback("logs", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:logs", function(data)
            cb(data)
        end, self.PlayerData.job2.name)
    end)

    RegisterNUICallback("deleteGang", function(data, cb)
        ESX.TriggerServerCallback("buzzer-evilsgang:callback:deleteGang", function(data)
            cb(data)
        end, self.PlayerData.job2.name)
    end)

    RegisterNUICallback("readNotification", function(data, cb)
        TriggerServerEvent("buzzer-evilsgang:server:readNotification", self.PlayerData.job2.name, data.type)
        cb(true)
    end)

    RegisterNetEvent("buzzer-evilsgang:client:showNotify")
    AddEventHandler("buzzer-evilsgang:client:showNotify", function(msg)
        SendNUIMessage({
            event = 'show-notify',
            msg = msg
        })
    end)

    RegisterNetEvent("buzzer-evilsgang:client:syncData")
    AddEventHandler("buzzer-evilsgang:client:syncData", function(data)
        self.gangData = data
    end)
end


function BZ:MainThread()
    CreateThread(function()
        while true do 
            Wait(0) 
            if self.gangData and self.gangData.inventoryPos and self.gangData.inventoryPos.x then 
                local pedCoords = GetEntityCoords(PlayerPedId(), true)
                local distance = GetDistanceBetweenCoords(pedCoords, self.gangData.inventoryPos.x, self.gangData.inventoryPos.y, self.gangData.inventoryPos.z, true)
                if distance <= 20.0  then 
                    DrawMarker(6, self.gangData.inventoryPos.x, self.gangData.inventoryPos.y, self.gangData.inventoryPos.z - 0.99, 0.0, 0.0, 0.0, 270.0, 0.0, 0.0, 2.0, 2.0, 2.0, 22, 199, 154, 150, false, false, 2, nil, nil, false)
                    if distance <= 1.0 then 
                        local playerPed = PlayerPedId()
                        ESX.ShowHelpNotification("Nhấn [E] để mở kho đồ")
                        if IsControlJustReleased(0, 38) then 
                            if  not IsPedInAnyVehicle(playerPed, false) then
						        TriggerEvent('inventory:openSecondInventory', 'stash',  'gang_' .. self.PlayerData.job2.name)
                            else
                                ESX.ShowNotification("Không thể mở khi đang ở trên phương tiện")
                            end
                        end
                    end
                else
                    Wait(1000)
                end
            end
        end
    end)

    CreateThread(function()
        while true do 
            Wait(0) 
            if self.gangData and self.gangData.garagePos and self.gangData.garagePos.x then 
                local playerPed = PlayerPedId()
                local pedCoords = GetEntityCoords(playerPed)
                local distance = #(vector3(pedCoords.x, pedCoords.y, pedCoords.z) - vector3(self.gangData.garagePos.x, self.gangData.garagePos.y, self.gangData.garagePos.z))
                if distance <= 20.0 then 
                    DrawMarker(6, self.gangData.garagePos.x, self.gangData.garagePos.y, self.gangData.garagePos.z - 0.99, 0.0, 0.0, 0.0, 270.0, 0.0, 0.0, 2.0, 2.0, 2.0, 22, 199, 154, 150, false, false, 2, nil, nil, false)
                    if distance <= 1.0 then
                        local inVehicle = false
                        if not IsPedInAnyVehicle(playerPed, false) then
                            ESX.ShowHelpNotification("Nhấn [E] để mở danh sách phương tiện")
                        else
                            inVehicle = true
                            ESX.ShowHelpNotification("Nhấn [E] để cat xe")
                        end
                        if IsControlJustReleased(0, 38) then 
                            if not inVehicle then
						        OpenGarage()
                            else
                                local vehicle = GetVehiclePedIsIn(playerPed, false)
                                ESX.ShowNotification('Đã cất xe')
					            ESX.Game.DeleteVehicle(vehicle)
                            end
                        end
                    end
                else
                    Wait(1000)
                end
            end
        end
    end)
    
    CreateThread(function()
        while true do 
            Wait(0) 
            if self.gangData and self.gangData.clothesPos and self.gangData.clothesPos.x then 
                local playerPed = PlayerPedId()
                local pedCoords = GetEntityCoords(playerPed)
                local distance = #(vector3(pedCoords.x, pedCoords.y, pedCoords.z) - vector3(self.gangData.clothesPos.x, self.gangData.clothesPos.y, self.gangData.clothesPos.z))
                if distance <= 20.0 then 
                    DrawMarker(6, self.gangData.clothesPos.x, self.gangData.clothesPos.y, self.gangData.clothesPos.z - 0.99, 0.0, 0.0, 0.0, 270.0, 0.0, 0.0, 2.0, 2.0, 2.0, 22, 199, 154, 150, false, false, 2, nil, nil, false)
                    if distance <= 1.0 then
                        ESX.ShowHelpNotification("Nhấn [E] để mở tủ quần áo")

                        if IsControlJustReleased(0, 38) then 
                            TriggerEvent('esx_clothing:client:openOutfitMenu')
                        end
                    end
                else
                    Wait(1000)
                end
            end
        end
    end)

    CreateThread(function()
        while ESX.GetPlayerData().job == nil do
            Wait(0)
        end

        for k, v in pairs(Config.Gangs) do
            addBlip(v.Pos.coords, v.Pos.name, v.Pos.Dist, v.Pos.Icon, v.Pos.Color, v.Pos.RadiusColor)
        end
    end)

    function OpenGarage()
        local elements = {}
        local gang = Config.Gangs[self.gangData.gangName]

        if not gang then
            return
        end

        for k,v in pairs(gang.vehicleList) do
            table.insert(elements, {title = v, value = v})
        end

        ESX.OpenContext("right", elements, function(menu,element)
            ESX.CloseContext()
            local vehicleProps = element.value

            ESX.Game.SpawnVehicle(element.value, self.gangData.garagePos, 270.0, function(vehicle)
                local playerPed = PlayerPedId()
                TaskWarpPedIntoVehicle(playerPed,  vehicle,  -1)
            end)

        end)
    end

    function addBlip(coords, text, dist, icon, color, colorradius)
        local radius = AddBlipForRadius(coords, dist)
    
        SetBlipHighDetail(radius, true)
        SetBlipColour(radius, colorradius)
        SetBlipAlpha(radius, 128)
    
        -- create a blip in the middle
        local blip = AddBlipForCoord(coords)
    
        SetBlipHighDetail(blip, true)
        SetBlipSprite (blip, icon)
        SetBlipScale  (blip, 0.8)
        SetBlipColour (blip, color)
        SetBlipAsShortRange(blip, true)
    
        BeginTextCommandSetBlipName("STRING")
        AddTextComponentString(text)
        EndTextCommandSetBlipName(blip)
    end
end

function InitConfig()
    SendNUIMessage({
        event = 'init-config',
        config = Config
    })
end