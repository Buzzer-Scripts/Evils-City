noclip = false
noclip_pos = 0
visible = false
oldHeading = 0
CreateCharacter = false
CurrentCoords = nil
lastCharacter = nil 

--[[ RegisterCommand('crt', function()
    CreateCharacter = false
    SetNuiFocus(true, true)
  
    AnimCam()
    SendNUIMessage({
        show = true, 
    })
    noclip_pos = GetEntityCoords(PlayerPedId(), false)
    noclip = true
end) ]]


RegisterNetEvent('buzzer-evilsCreateCharacter:CreateCharacter')
AddEventHandler('buzzer-evilsCreateCharacter:CreateCharacter', function()
	StartCharCreator(true)
end)


RegisterNetEvent('buzzer-evilsCreateCharacter:EditCharacter')
AddEventHandler('buzzer-evilsCreateCharacter:EditCharacter', function()
    ESX.TriggerServerCallback("buzzer-evilsCreateCharacter:phauthuatthammy", function(allow)
        if allow then 
            StartCharCreator()
        end
	end)
end)


--[[ Citizen.CreateThread(function()
	while true do
		Citizen.Wait(1)
        if(noclip)then
            SetEntityCoordsNoOffset(PlayerPedId(), noclip_pos.x, noclip_pos.y, noclip_pos.z, 0, 0, 0)
		else
			Citizen.Wait(200)
		end
	end
end)  ]]

local exit = vector3(403.07287597656, -1000.1985473633, -99.00399017334)
local out = vector3(-258.65689086914, -976.17303466797, 31.219987869263)
Citizen.CreateThread(function()
    while true do 
        local ped = PlayerPedId()
        local pedCoords = GetEntityCoords(ped)
        local distance = #(pedCoords - exit)
        Wait(0)
        if distance <= 10.0 then 
            DrawMarker(6, exit.x, exit.y, exit.z - 0.99, 0.0, 0.0, 0.0, 270.0, 0.0, 0.0, 2.0, 2.0, 2.0, 22, 199, 154, 150, false, false, 2, nil, nil, false)
            if distance <= 1.2 then 
                ESX.ShowHelpNotification("Nhấn [E] để rời khỏi khu vực đăng ký")
                if IsControlJustReleased(0, 38) then 
                    SetEntityCoords(ped, out, 0.0, 0.0, 0.0, false)
                end
            end
        else
            Wait(5000)
        end
    end
end)

Citizen.CreateThread(function()
	while true do
		Citizen.Wait(1)
        if visible then

            while visible do 
                SetEntityHealth(GetPlayerPed(-1), 200)
                for k, i in ipairs(GetActivePlayers()) do
                    if NetworkIsPlayerActive(i) then
                        SetEntityVisible(GetPlayerPed(i), false, false)
                        SetEntityNoCollisionEntity(GetPlayerPed(i), GetPlayerPed(-1), false)
                    end
                    SetEntityVisible(PlayerPedId(), true, true)
                end
                Citizen.Wait(1)
            end

            for k, i in ipairs(GetActivePlayers()) do
                if NetworkIsPlayerActive(i) then
                    SetEntityVisible(GetPlayerPed(i), true, true)
                    SetEntityNoCollisionEntity(GetPlayerPed(i), GetPlayerPed(-1), true)
                end
            end
		else
			Citizen.Wait(500)
		end
	end
end)

RegisterNUICallback('play_sound', function(data, cb)
    local sound = data['sound']
    if sound == 'tabchange' then
        PlaySoundFrontend(-1, 'Continue_Appears', 'DLC_HEIST_PLANNING_BOARD_SOUNDS', 1)
    elseif sound == 'mouseover' then
        PlaySoundFrontend(-1, 'Faster_Click', 'RESPAWN_ONLINE_SOUNDSET', 1)
    elseif sound == 'panelbuttonclick' then
        PlaySoundFrontend(-1, 'Reset_Prop_Position', 'DLC_Dmod_Prop_Editor_Sounds', 0)
    elseif sound == 'optionchange' then
        PlaySoundFrontend(-1, 'HACKING_MOVE_CURSOR', 0, 1)
    end
end)

RegisterNUICallback('set_cam', function(data)
	print("Set Cam: "..data.view)
    CreateSkinCam(data.view)
end)

RegisterNUICallback('rot_cam', function(data)
    local Ped = GetPlayerPed(-1)
	local heading = GetEntityHeading(Ped) + tonumber(data.rot_z) + 0.0
	print("Rot Cam: "..heading)
	SetEntityHeading(Ped, heading)
end)


RegisterNUICallback('set_gender', function(data)
	local isMale = data.isMale
	print("Set gender - Male: ", isMale)
	SetGender(isMale)
end)

RegisterNUICallback('set_data', function(data)
	local name = data.name 
	local value = tonumber(data.value)
	print("Set Data - "..name..": "..value)
	SetData( Config.Skin[name] or name, value)
end)



RegisterNUICallback('close', function(data)
    EndCharCreator(data.save)
    if data.lastName and data.firstName and data.age and data.sex then 
        print("lastName: "..data.lastName)
        print("firstName: "..data.firstName)
        print("age: "..data.age)
        print("sex: "..data.sex)
        print("Send last-first Name, Age and sex to info")
        TriggerServerEvent("buzzer-evilsCreateCharacter:setIdentity", data.lastName, data.firstName, data.age, data.sex)
    end
end)


RegisterNUICallback('random_data', function(data)
    TriggerEvent('skinchanger:getData', function(components, maxVals)
        local max = maxVals

        for k,v in pairs(Config.Skin) do 
            if max[v] then 
                max[k] = max[v]
            end
        end 

        TriggerEvent('skinchanger:getSkin', function(skin)
                math.randomseed(GetGameTimer())
                local randomDad, randomMom
                
                if math.random(0,1) == 1 then 
                    randomDad = math.random(0, 20) 
                else
                    randomDad = 42 + math.random(0,2)
                end
        
                if math.random(0,1) == 1 then 
                    randomMom = math.random(21, 41) 
                else
                    randomMom = 45
                end
        
                skin["dad"] = randomDad
                skin["mom"] = randomMom
                local typeData = {'face',
                'skin',              'hair_1',           'hair_2',
                'hair_color_1',      'hair_color_2',     'eye_color',
                'eyebrows_1',      'eyebrows_2',     'eyebrows_3',
                'eyebrows_4',   'makeup_1',      'makeup_2',
                'makeup_3',    'makeup_4',   'lipstick_1',
                'lipstick_2', 'lipstick_3', 'lipstick_4',
                'beard_1',        'beard_2',        'beard_3',    
                'beard_4',
                'chest_1',        'chest_2',     'chest_3',
                'blemishes_1',         'blemishes_2',   'moles_1',
                'moles_2',        'wrinkles',         'wrinkle_thickness',
                'blush_1',             'blush_2',          'blush_3',
                'complexion_1',        'complexion_2',     'sun_1',
                'sun_2',            
                }
        
                local typeData2 = {
                    'nose_1',       'nose_2',
                    'nose_3',         'nose_4',        'nose_5',
                    'nose_6',              'eyebrows_1',   'eyebrows_2',
                    'eyebrows_3', 'eyebrows_4', 'eyebrows_5',
                    'eyebrows_6',      'lipstick_1',       'jaw_1',
                    'jaw_2',        'chin_1',      'chin_2',
                    'chin_3',        'chin_4',        'neck_thickness'
                }
        
                for k,v in pairs(typeData) do 
                    local maxType = max[v] or 0
                    local random = maxType
                    if maxType >= 0 then 
                        random = math.random(0, maxType*100)/100.0
                        if maxType ~= 1 then 
                            random = math.floor(random)
                        end
                    end
                    skin[v] = random
                    
                    print(v, random)
                end
        
                
                for k,v in pairs(typeData2) do 
                    local random = math.random(-100, 100)/100.0
                    skin[v] = random
                    print(v, random)
                end
    
            SendNUIMessage({action = "updateSkin", skin = skin})
            TriggerEvent('skinchanger:loadSkin', skin)
            UpdateMaxValue()
        end)
        
      
    end)
end)


RegisterNUICallback('reset_data', function(data)
    TriggerEvent('skinchanger:getSkin', function(skin)
        TriggerEvent("skinchanger:loadDefaultModel", true, function()
            TriggerEvent('skinchanger:getSkin', function(newSkin)
                for k,v in pairs(Config.Skin) do
                    if newSkin[v] then 
                        newSkin[k] = newSkin[v]
                    end
                end
                SendNUIMessage({action = "updateSkin", skin = newSkin})
                TriggerEvent('skinchanger:loadSkin', skin)
            end)
        end)
    end)
end)

RegisterCommand('testnv', function(source, args)
    --[[ DoScreenFadeIn(1000) ]]
    --[[ DestroyAllCams(true) ]]

	StartCharCreator(true)
end)


