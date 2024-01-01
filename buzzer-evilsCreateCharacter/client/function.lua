local SpawnCoords = vector3(-811.8, 175.2, 76.7)
local SpawnHeading = 111.01526641846
local camCoords = vector3(-814.0, 174.4, 76.9)
local Camera = {
	head = {x = camCoords.x, y = camCoords.y, z = camCoords.z+0.52, fov = 15.00},
	body = {x =  camCoords.x, y = camCoords.y, z = SpawnCoords.z, fov = 50.00},
}



cam, cam2, cam3, camSkin, isCameraActive = nil, nil, nil, nil, nil

function AnimCam()
    print("animcam")
    DoScreenFadeOut(1000)
    visible = true
    CurrentCoords = GetEntityCoords(PlayerPedId())
    DisplayRadar(false)
	local playerPed = PlayerPedId()
    Citizen.Wait(1000) 
    DestroyAllCams(true)
    cam2 = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA", Camera["body"].x, Camera["body"].y, Camera["body"].z, 0.00, 0.00, -70.00, Camera["body"].fov, false, 0)
    SetCamActive(cam2, true)
    RenderScriptCams(true, false, 2000, true, true) 
    DoScreenFadeIn(1000)
    Citizen.Wait(500)
    SetEntityCoords(GetPlayerPed(-1), SpawnCoords)
    SetEntityHeading(GetPlayerPed(-1), SpawnHeading)
    FreezeEntityPosition(GetPlayerPed(-1), false)
    Citizen.Wait(500)
    cam3 = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA",camCoords, 0.00, 0.00, -70.00, 80.00, false, 0)
    PointCamAtCoord(cam3,camCoords)
    SetCamActiveWithInterp(cam2, cam3, 3000, true, true)
    --LoadAnim("mp_character_creation@customise@male_a")
    --TaskPlayAnim(GetPlayerPed(-1), "mp_character_creation@customise@male_a", "intro", 1.0, 1.0, 4000, 0, 1, 0, 0, 0)
    Citizen.Wait(3000)
    local coords = GetEntityCoords(GetPlayerPed(-1))
    if GetDistanceBetweenCoords(coords, SpawnCoords, true) > 0.5 then
    	SetEntityCoords(GetPlayerPed(-1), SpawnCoords)
    	SetEntityHeading(GetPlayerPed(-1), SpawnHeading)
        FreezeEntityPosition(GetPlayerPed(-1), true)
    end
    Citizen.Wait(100)
    CreateSkinCam("body")
    SendNUIMessage({
        show = true, 
    })
    Citizen.Wait(1000)
end

function StartCharCreator(create)
    print("start skin changer")
    SetGender(true)

    if create then 
        CreateCharacter = true
        -- TriggerEvent("skinchanger:loadDefaultModel")
        -- Wait(1000)
    else
        CreateCharacter = false
    end


    TriggerEvent("skinchanger:getData", function(maxSkin)
        
        for k,v in pairs(Config.Skin) do 
            if maxSkin[v] then 
                maxSkin[k] = maxSkin[v]
            end
        end 
        
        SendNUIMessage({action = "updateMax", max = maxSkin})

        TriggerEvent('skinchanger:getSkin', function(skin)
            local lastCharacter = skin
    
    
            for k,v in pairs(Config.Skin) do 
                if skin[v] then 
                    skin[k] = skin[v]
                end
            end 
    

            SetNuiFocus(true, true)
            AnimCam()
            SendNUIMessage({action = "show", create = not (not create)})
            SendNUIMessage({action = "updateSkin", skin = skin})
            noclip_pos = GetEntityCoords(PlayerPedId(), false)
            noclip = true
        end)
    end)

end

function EndCharCreator(save)
    print("end skin changer")
    noclip = false
    SendNUIMessage({action = "hide"})
	local playerPed = GetPlayerPed(-1)
	DoScreenFadeOut(1000)
	Wait(1000)
	SetCamActive(camSkin,  false)
	RenderScriptCams(false,  false,  0,  true,  true)

	Wait(1000)
    DisplayRadar(true)
    visible = false
    DoScreenFadeIn(1000)
    SetNuiFocus(false, false)
    TriggerEvent("hm_server:toggleAllHud", true)
    TriggerEvent("hm_location:showIfCreator")
    TriggerEvent('skinchanger:getSkin', function(Character)
        TriggerServerEvent('esx_skin:save', Character)
        TriggerEvent('skinchanger:loadSkin', Character)
    end)
    FreezeEntityPosition(playerPed, false)
    if CreateCharacter then 
        SetEntityCoords(playerPed, Config.PlayerSpawn.x, Config.PlayerSpawn.y, Config.PlayerSpawn.z)
        SetEntityHeading(playerPed, Config.PlayerSpawn.h)
    else
        SetEntityCoords(playerPed, CurrentCoords.x, CurrentCoords.y, CurrentCoords.z)
    end
end

function CreateSkinCam(camera)
    local newCam = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA", Camera[camera].x, Camera[camera].y, Camera[camera].z, 0.00, 0.00, -70.00, Camera[camera].fov, false, 0)
    PointCamAtCoord(newCam, Camera[camera].x, Camera[camera].y, Camera[camera].z)
  
	if camSkin then
        SetCamActiveWithInterp(newCam, camSkin, 2000, true, true)
    end 

    RenderScriptCams(true, false, 2000, true, true) 
    camSkin = newCam
end

function LoadAnim(dict)
    while not HasAnimDictLoaded(dict) do
      RequestAnimDict(dict)
      Wait(10)
    end
end

function SetGender(isMale)
    TriggerEvent('skinchanger:getSkin', function(skin)
        if isMale then 
            skin["sex"] = 0
        else
            skin["sex"] = 1
        end

        TriggerEvent('skinchanger:loadSkin', skin)
        UpdateMaxValue()
    end)


end

function SetData(name, value)
    TriggerEvent('skinchanger:change', name, tonumber(value))
    UpdateMaxValue()
end


function UpdateMaxValue()
    TriggerEvent('skinchanger:getData', function(components, maxVals)
        local max = maxVals

        for k,v in pairs(Config.Skin) do 
            if max[v] then 
                max[k] = max[v]
            end
        end 

        SendNUIMessage({
            action = "updateMax",
            max = max
        })

      end)
end
