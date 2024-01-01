local spawnnedObjects = 0
local Objects = {}
local spawnStart = false

AddEventHandler('onResourceStop', function(name)
    if GetCurrentResourceName() == name then
        for k, v in pairs(Objects) do
            DeleteObject(v)
        end
    end
end)

RegisterNetEvent('buzzer-halloweenGame:client:sync', function(status)
    spawnStart = status

    if spawnStart then
        SendNUIMessage({
            action = 'onStartTime',
            status = false
        })

        SendNUIMessage({
            action = 'onShowBoard',
            status = true
        })

        CheckCoords()
    end
end)

RegisterNetEvent('buzzer-halloweenGame:client:syncPoint', function(data)

    print(json.encode(data))
end)

RegisterNetEvent('buzzer-halloweenGame:client:onStartTime', function()
    local updateTime = Config.TimeStart

    CreateThread(function()
        SendNUIMessage({
            action = 'onStartTime',
            status = true
        })
        while updateTime > 0 do
            Wait(1000)
            updateTime -= 1

            SendNUIMessage({
                action = 'updateTime',
                time = updateTime
            })
        end
    end)
end)

function SpawnLocalObject(model, coords, cb)
    local model = (type(model) == 'number' and model or GetHashKey(model))
    CreateThread(function()
        RequestModel(model)
        while not HasModelLoaded(model) do
            Wait(100)
        end
        local obj = CreateObject(model, coords.x, coords.y, coords.z, false, false, true)
        SetModelAsNoLongerNeeded(model)
        SetEntityCollision(obj, false, false)
        if cb then
            cb(obj)
        end
    end)
end

function SpawnObjects()
	while spawnnedObjects < 5 do
		Wait(1000)
		local objectCoord = GenerateObjectCoords()

		SpawnLocalObject(Config.Object, objectCoord, function(obj)
			PlaceObjectOnGroundProperly(obj)
			FreezeEntityPosition(obj, true)
			

			table.insert(Objects, obj)
			spawnnedObjects = spawnnedObjects + 1
		end)
	end
end

function ValidateObjectCoord(spawncoord)
	if spawnnedObjects > 0 then
		local validate = true

		for k, v in pairs(Objects) do
			if GetDistanceBetweenCoords(spawncoord, GetEntityCoords(v), true) < 5 then
				validate = false
			end
		end

        local pedcoords = GetEntityCoords(PlayerPedId())

		if GetDistanceBetweenCoords(spawncoord, pedcoords, false) > 50 then
			validate = false
		end

		return validate
	else
		return true
	end
end

function GenerateObjectCoords()
	while true do
		local objectCoordX, objectCoordY

		math.randomseed(GetGameTimer())
		local modX = math.random(-10, 10)

		Wait(100)

		math.randomseed(GetGameTimer())
		local modY = math.random(-10, 10)

        local pedcoords = GetEntityCoords(PlayerPedId())

		objectCoordX = pedcoords.x + modX
		objectCoordY = pedcoords.y + modY

		local coordZ = GetCoordZObject(objectCoordX, objectCoordY)
		local coord = vector3(objectCoordX, objectCoordY, coordZ)

		if ValidateObjectCoord(coord) then
			return coord
		end
	end
end

function GetCoordZObject(x, y)
	local groundCheckHeights = { 31.0, 32.0, 33.0, 34.0, 35.0, 36.0, 37.0, 38.0, 39.0, 40.0, 50.0 }

	for i, height in ipairs(groundCheckHeights) do
		local foundGround, z = GetGroundZFor_3dCoord(x, y, height)

		if foundGround then
			return z
		end
	end

	return 31.85
end

function CheckCoords()
    Wait(1000)
	CreateThread(function()
		while spawnStart do
            local pedcoords = GetEntityCoords(PlayerPedId())

            for k, v in pairs(Objects) do
                if #(pedcoords - GetEntityCoords(v)) > 20.0 then
                    DeleteObject(v)
                end
            end
            SpawnObjects()
			Wait(2000)
		end
	end)
end

CreateThread(function()
    while true do
        local sleep = 500
        local ped = PlayerPedId()
        local pedcoords = GetEntityCoords(ped)

        if spawnStart then
            for k, v in pairs(Objects) do
                if #(pedcoords - GetEntityCoords(v)) < 1.5 then
                    sleep = 5
                    ESX.ShowHelpNotification('Bấm [E] để nhặt')

                    if IsControlJustPressed(0, 38) then
                        TriggerEvent("progressbar:client:progress", {
                            name = "unique_action_name",
                            duration = 1500,
                            label = "Đang Nhặt",
                            useWhileDead = false,
                            canCancel = false,
                            controlDisables = {
                                disableMovement = true,
                                disableCarMovement = true,
                                disableMouse = false,
                                disableCombat = true,
                            },
                        }, function(status)
                            if not status then
                                if DoesEntityExist(v) then
                                    SendNUIMessage({
                                        action = 'pickup',
                                    })
                                    DeleteObject(v)
                                    TriggerServerEvent('buzzer-halloweenGame:server:pickup')
                                end
                            end
                        end)
                    end
                end
            end
        end

        Wait(sleep)
    end
end)