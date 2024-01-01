local open = false
local ESX = exports['es_extended']:getSharedObject()
local PlayerData = ESX.GetPlayerData()

local function DrawText3D(x, y, z, text)
  SetTextScale(0.35, 0.35)
  SetTextFont(4)
  SetTextProportional(1)
  SetTextColour(255, 255, 255, 215)
  SetTextEntry("STRING")
  SetTextCentre(true)
  AddTextComponentString(text)
  SetDrawOrigin(x, y, z, 0)
  DrawText(0.0, 0.0)
  ClearDrawOrigin()
end

RegisterNetEvent('esx:playerLoaded', function(playerData)
  PlayerData = playerData
end)

RegisterNetEvent('esx:setJob', function(job)
  PlayerData.job = job
end)

local function craft()
  SendNUIMessage({
    type = "open",
    recipes = Config.Recipes, -- Check xem
    ecoin = PlayerData.accounts[4],
    cash = PlayerData.accounts[1],
    name = PlayerData.name,
    avatar = nil,
  })
  SetNuiFocus(true, true)
end

RegisterNUICallback("checkitem", function(data, cb)
  local item = data.item
  local inv = {}
  for k, v in pairs(item.recipes) do
    local amount = 0
    for z, x in pairs(PlayerData.inventory) do
      if k == x.name then
        amount = x.count
      end
    end
    inv[#inv + 1] = { name = k, need = v, amount = amount }
  end
  cb(inv) -- [{"need":50,"name":"pumpkin","amount":0},{"need":10,"name":"steel","amount":11}]
end)

RegisterNUICallback("craft", function(data, cb)
  local item = data.item
  local response = TriggerServerCallback("buzzer-evilCraft:server:craft", item)
  cb(response)
end)

RegisterNUICallback("close", function(data)
  TriggerScreenblurFadeOut(1000)
  SetNuiFocus(false, false)
  open = false
end)

CreateThread(function()
  while true do
    local ped = PlayerPedId()
    local coords = GetEntityCoords(ped)
    for k, v in pairs(Config.Location) do
      local dst = #(coords - v)
      if dst < 3 then
        DrawText3D(v.x, v.y, v.z + 0.3, '[~b~E~s~] - Chế tạo')
        if dst < 2 then
          if IsControlJustReleased(0, 38) then
            if not open then
              craft()
            end
          end
        end
      end
    end
    Wait(3)
  end
end)
