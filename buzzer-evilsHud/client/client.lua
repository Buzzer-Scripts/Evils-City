BZ = {}
BZ.__index = BZ

AddEventHandler('onResourceStart', function(resource)
	if GetCurrentResourceName() ~= resource then return end
	Wait(1000)
	BZ:Init()
	Wait(1000)
	BZ:ToggleNUI(true)
end)

-- On player loaded
AddEventHandler('esx:playerLoaded', function(xPlayer)
	Wait(1000)
	BZ:Init()
	Wait(1000)
	BZ:ToggleNUI(true)
end)

--[[ CreateThread(function()
    while ESX == nil do
		Wait(1)
	end
	Wait(1000)
	BZ:Init()
end) ]]

function BZ:Init()
	local o = {}
    setmetatable(o, BZ)
	o.PlayerData = {}
    o.accounts = {
        ['bank'] = 0,
        ['money'] = 0,
        ['black_money'] = 0,
        ['ecoin'] = 0
    }
	o.Jobs = {
		["police"] = 0,
		["ambulance"] = 0,
		["mechanic"] = 0,
		["army"] = 0,
	}
    o.Ped = PlayerPedId()
    o.thrist = 0
    o.hunger = 0
    o.PlyerId = PlayerId()
    o.ServerId = GetPlayerServerId()
	o.isShowGuide = true
    if ESX.IsPlayerLoaded() then
        o.PlayerData = ESX.GetPlayerData()
		
        for k, v in pairs(o.PlayerData.accounts) do
            o.accounts[v.name] = v.money
        end
    end
    o:EventHandler()
	o:UpdateNUI()
	o:MainThread()
	o:VoiceThread()
	RegisterCommand('ToggleGuideUI', function()
		o:ToggleGuideUI()
	end)
	
	RegisterKeyMapping('ToggleGuideUI', 'Toggle Guide UI', 'keyboard', 'minus')
end

function BZ:VoiceThread()
    CreateThread(function()
        local isTalking = false
        local player = PlayerId()
        local isPaused = false
        while true do 
            Wait(100)
            if NetworkIsPlayerTalking(player) then 
                if not isTalking then 
                    isTalking = true
                    
                    SendNUIMessage({
                        action = "setVoice",
                        value = true
                    })
                end
            else 
                if isTalking then 
                    isTalking = false
                    SendNUIMessage({
                        action = "setVoice",
                        value = false
                    })
                end
            end
            if IsPauseMenuActive() then
                if not isPaused then 
                    isPaused = true 
                    self:ToggleNUI(false)
                end
            else
                if isPaused then 
                    isPaused = false
                    self:ToggleNUI(true)
                end
            end
        end
    end)
end

function BZ:UpdateNUI()
    SendNUIMessage({ action = 'setDateTime' })
	SendNUIMessage({
		action = 'setInfoServer',
		value = {
			id = GetPlayerServerId(PlayerId()) or 0,
			totalPlayers = self.totalPlayers or 0,
			jobs = self.Jobs,
		}
	}) 

	SendNUIMessage({
		action = 'setInfoPlayer',
		value = {
			name = self.PlayerData.name,
			job1 = self.PlayerData.job and self.PlayerData.job.label .. " - " .. self.PlayerData.job.grade_label,
			job2 = self.PlayerData.job2 and self.PlayerData.job2.label .. " - " .. self.PlayerData.job2.grade_label,
			money = tonumber(self.accounts["money"]),
			black_money = tonumber(self.accounts["black_money"]),
			bank = tonumber(self.accounts["bank"]),
			ecoin = tonumber(self.accounts["ecoin"]),
			hunger = math.floor(self.hunger),
			thrist = math.floor(self.thrist),
			health = math.floor(GetEntityHealth(PlayerPedId()) - 100),
			armour = math.floor(GetPedArmour(PlayerPedId())),
			stamina = math.floor(100 - GetPlayerSprintStaminaRemaining(PlayerId())),
			oxigen = math.floor(GetPlayerUnderwaterTimeRemaining(PlayerId())*10),
            showOxigen = IsPedSwimming(PlayerPedId())
		}
	})
end

RegisterNetEvent('buzzer-evilsHud:client:toggle', function(status)
	BZ:ToggleNUI(status)
end)

function BZ:ToggleNUI(toggle)
    SendNUIMessage({
        action = "toggleUi",
        value = toggle,
		mapHUD = Config.EnableMapHUD
    })
end

function BZ:ToggleGuideUI()
	self.isShowGuide = not self.isShowGuide
    SendNUIMessage({
        action = "toggleGuideUi",
        value = self.isShowGuide
    })
end

function BZ:MainThread()

	--Disable HealthBar
	if Config.EnableMapHUD then
		CreateThread(function()
			local minimap = RequestScaleformMovie("minimap")
			SetRadarBigmapEnabled(false, false)
			while true do
				Wait(0)
				BeginScaleformMovieMethod(minimap, "SETUP_HEALTH_ARMOUR")
				ScaleformMovieMethodAddParamInt(3)
				EndScaleformMovieMethod()
			end
		end)
	end

    CreateThread(function()
        while true do
            Wait(1000)
            self.ped = PlayerPedId()
            TriggerEvent('esx_status:getStatus', 'hunger', function(status)
                self.hunger = status.val / 10000
            end)
            TriggerEvent('esx_status:getStatus', 'thirst', function(status)
                self.thrist = status.val / 10000
            end)
            self:UpdateNUI()
        end
    end)

    CreateThread(function ()
        while true do
            while true do
                HideHudComponentThisFrame(2)
                HideHudComponentThisFrame(9)
                HideHudComponentThisFrame(7)
                Wait(0)
            end
        end
    end)

	CreateThread(function()
		while true do
			Wait(60000)
			SendNUIMessage({ action = 'setDateTime' })
		end
	end)

	local seatbeltEjectSpeed = 45.0 
	local seatbeltEjectAccel = 999.0
	local seatbeltIsOn = false
	local currSpeed = 0.0
	local prevVelocity = {x = 0.0, y = 0.0, z = 0.0}
	local vehiclesCars = {0,1,2,3,4,5,6,7,8,9,10,11,12,17,18,19,20};

	function SeatBeltLoop()
		CreateThread(function()
			while true do
				sleep = 0
				if seatbeltIsOn then
					DisableControlAction(0, 75, true)
					DisableControlAction(27, 75, true)
				end
				if not seatbeltIsOn then break end
				Wait(sleep)
			end
		end)
	end

	CreateThread(function()
		while true do
			Wait(200)
			local player = PlayerPedId()
			local vehicle = GetVehiclePedIsIn(player, false)
			local position = GetEntityCoords(player)
			local vehicleIsOn = GetIsVehicleEngineRunning(vehicle)
			local vehicleInfo
			if IsPedInAnyVehicle(player, false) and vehicleIsOn then
				local vehicleClass = GetVehicleClass(vehicle)
	
				-- Vehicle Speed
				local vehicleSpeedSource = GetEntitySpeed(vehicle)
				local vehicleSpeed = math.ceil(vehicleSpeedSource * 3.6)
	
				-- Vehicle Fuel and Gear
				local vehicleFuel
				vehicleFuel = GetVehicleFuelLevel(vehicle)
	
				local vehicleGear = GetVehicleCurrentGear(vehicle)
	
				if (vehicleSpeed == 0 and vehicleGear == 0) or (vehicleSpeed == 0 and vehicleGear == 1) then
					vehicleGear = 'N'
				elseif vehicleSpeed > 0 and vehicleGear == 0 then
					vehicleGear = 'R'
				end
	
				-- Vehicle Lights
				local vehicleVal,vehicleLights,vehicleHighlights  = GetVehicleLightsState(vehicle)
				local vehicleIsLightsOn
				if vehicleLights == 1 and vehicleHighlights == 0 then
					vehicleIsLightsOn = 'normal'
				elseif (vehicleLights == 1 and vehicleHighlights == 1) or (vehicleLights == 0 and vehicleHighlights == 1) then
					vehicleIsLightsOn = 'high'
				else
					vehicleIsLightsOn = 'off'
				end
	
				-- Vehicle Siren
				local vehicleSiren
	
				if IsVehicleSirenOn(vehicle) then
					vehicleSiren = true
				else
					vehicleSiren = false
				end

				-- Vehicle Seatbelt
				if has_value(vehiclesCars, vehicleClass) == true and vehicleClass ~= 8 then
					local prevSpeed = currSpeed
					currSpeed = vehicleSpeedSource

					SetPedConfigFlag(PlayerPedId(), 32, true)
					if not seatbeltIsOn then
						local vehIsMovingFwd = GetEntitySpeedVector(vehicle, true).y > 1.0
						local vehAcc = (prevSpeed - currSpeed) / GetFrameTime()
						if (vehIsMovingFwd and (prevSpeed > (seatbeltEjectSpeed/2.237)) and (vehAcc > (seatbeltEjectAccel*9.81))) then

							SetEntityCoords(player, position.x, position.y, position.z - 0.47, true, true, true)
							SetEntityVelocity(player, prevVelocity.x, prevVelocity.y, prevVelocity.z)
							SetPedToRagdoll(player, 1000, 1000, 0, 0, 0, 0)
						else
							-- Update previous velocity for ejecting player
							prevVelocity = GetEntityVelocity(vehicle)
						end

					else
						DisableControlAction(0, 75)
					end
				end


				local health = GetVehicleEngineHealth(vehicle)
				local lockStatus = GetVehicleDoorLockStatus(vehicle)
				vehicleInfo = {
					action = 'updateVehicle',
					value = {
						status = true,
						speed = vehicleSpeed,
						nail = vehicleNailSpeed,
						gear = vehicleGear,
						fuel = vehicleFuel,
						lights = vehicleIsLightsOn,
						signals = vehicleSignalIndicator,
						cruiser = vehicleCruiser,
						type = vehicleClass,
						siren = vehicleSiren,
						health = health,
						lockStatus = lockStatus,
						seatbelt = seatbeltIsOn
					}
				}
			else
				vehicleCruiser = false
				vehicleNailSpeed = 0
				vehicleSignalIndicator = 'off'
	
				vehicleInfo = {
					action = 'updateVehicle',
					value = {
						status = false,
						nail = vehicleNailSpeed,
						cruiser = vehicleCruiser,
						signals = vehicleSignalIndicator,
						type = 0,
					}
				}
			end
	
			SendNUIMessage(vehicleInfo)
		end
	end)

	Citizen.CreateThread(function()
		while true do
			local sleep = 1000
			Citizen.Wait(sleep)
			local player = PlayerPedId()
			local x, y, z = table.unpack(GetEntityCoords(player, true))
			local currentStreetHash, intersectStreetHash = GetStreetNameAtCoord(x, y, z, currentStreetHash, intersectStreetHash)
			currentStreetName = GetStreetNameFromHashKey(currentStreetHash)
			intersectStreetName = GetStreetNameFromHashKey(intersectStreetHash)
			zone = tostring(GetNameOfZone(x, y, z))
			playerStreetsLocation = Config.ZoneNames[tostring(zone)]
			if IsPedInAnyVehicle(player) then
				sleep = 500
			end
			if not zone then
				zone = "UNKNOWN"
				Config.ZoneNames['UNKNOWN'] = zone
			elseif not Config.ZoneNames[tostring(zone)] then
				local undefinedZone = zone .. " " .. x .. " " .. y .. " " .. z
				Config.ZoneNames[tostring(zone)] = "Undefined Zone"
			end
	
			if currentStreetName ~= nil and currentStreetName ~= "" then
				playerStreetsLocation = currentStreetName .. " - " .. Config.ZoneNames[tostring(zone)] .. ""
			else
				playerStreetsLocation = Config.ZoneNames[tostring(zone)]
			end

			street = playerStreetsLocation
			SendNUIMessage({
				action = 'setStreetInfo',
				value = {
					street = street
				}
			})
		end
	end)

	-- Weapon
	CreateThread(function ()
		while true do
			local sleep = 1000
			local ped = PlayerPedId()
			local armed = IsPedArmed(ped, 7)
			local weaponInfo = {
				action = "updateWeapon",
				value = {}
			}
			if armed then
				local _, weaponHash = GetCurrentPedWeapon(ped)
				local WeaponData = ESX.GetWeaponFromHash(weaponHash)
				local _, ammo = GetAmmoInClip(ped, weaponHash)
				local maxammo = math.floor(GetAmmoInPedWeapon(ped, weaponHash) - ammo)
				-- WeaponData.name = WeaponData.name:lower() or 'weapon_unarmed'
				local melee = false
				if tostring(GetWeapontypeGroup(weaponHash)) == '-728555052' or tostring(GetWeapontypeGroup(weaponHash)) == '2685387236' or tostring(GetWeapontypeGroup(weaponHash)) == '-1609580060' then
					melee = true
				end
				weaponInfo.value = {
					melee = melee,
					isAim = IsPlayerFreeAiming(PlayerId()),
					ammoClip = ammo,
					ammoRemaining = maxammo
				}
				sleep = 500
			end
			weaponInfo.value.armed = armed
			SendNUIMessage(weaponInfo)
			Wait(sleep)
		end
	end)

	RegisterCommand('ToggleSeatBelt', function()
		if not ESX.PlayerData.dead then
			local player = PlayerPedId()
			local vehicle = GetVehiclePedIsIn(player, false)
			local vehicleClass = GetVehicleClass(vehicle)

			if IsPedInAnyVehicle(player, false) and GetIsVehicleEngineRunning(vehicle) then
				seatbeltIsOn = not seatbeltIsOn

				SeatBeltLoop()
			end
		end
	end)

	RegisterKeyMapping('ToggleSeatBelt', 'Toggle Seatbelt', 'keyboard', Config.SeatBeltKey)

end

function BZ:EventHandler()
    --[[ RegisterNetEvent("esx:playerLoaded", function (xPlayer)
        self.PlayerData = xPlayer

        for k, v in pairs(self.PlayerData.accounts) do
            self.accounts[v.name] = v.money
        end

    end) ]]

    RegisterNetEvent("esx:setJob", function(job)
        self.PlayerData.job = job
    end)

    RegisterNetEvent("esx:setJob2", function(job)
        self.PlayerData.job2 = job
    end)

    RegisterNetEvent("buzzer-evilsHud:updateConnectedPlayers")
	AddEventHandler("buzzer-evilsHud:updateConnectedPlayers", function(c)
		local count = 0
		self.Jobs = {
			["police"] = 0,
			["ambulance"] = 0,
			["mechanic"] = 0,
			["army"] = 0,
		}
		for k,v in pairs(c) do
			count += 1
			if v.job == 'ambulance' then
				self.Jobs['ambulance'] += 1
			elseif v.job == 'police' then
				self.Jobs['police'] += 1
			elseif v.job == 'army' then
				self.Jobs['army'] += 1
			elseif v.job == 'mechanic' then
				self.Jobs['mechanic'] += 1
			end
		end
        self.totalPlayers = count
    end)

    RegisterNetEvent('esx:setAccountMoney')
    AddEventHandler('esx:setAccountMoney', function(account)
        self.accounts[account.name] = account.money
    end)

    AddEventHandler("buzzer-evilsHud:client:toggleUI", function(toggle)
        self:ToggleNUI(toggle)
    end)
    
end

function has_value(tab, val)
    for index, value in ipairs(tab) do
        if value == val then
            return true
        end
    end

    return false
end