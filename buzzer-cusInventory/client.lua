local cacheInv = {}
local currentOtherInv = nil
local loaded = false
local open = false
local Drops = {}
local currentDrop = nil
local currentWeaponData = nil
local openplayer = nil
local usedarmor = false
local PlayerData = nil


RegisterNetEvent('esx:playerLoaded', function(xPlayer)
	PlayerData = xPlayer
end)

RegisterNetEvent('esx:setJob')
AddEventHandler('esx:setJob', function(job)
	PlayerData.job = job
end)

RegisterCommand('inventory', function(source)
    if not IsPedDeadOrDying(PlayerPedId()) then
        openInv()
    end
end)

RegisterCommand('closeinv', function(source)
    closeInv(currentOtherInv)
end)

RegisterCommand('hotbar', function()
    if not IsPedDeadOrDying(PlayerPedId()) then
        hotbar()
    end
end)

RegisterKeyMapping('inventory', 'open inventory', 'keyboard', 'F2')
RegisterKeyMapping('hotbar', 'open hotbar', 'keyboard', 'TAB')

RegisterNetEvent('esx:playerLoaded', function(playerData)
    loadSharedItem()
end)

AddEventHandler('onResourceStart', function(name)
    if GetCurrentResourceName() == name then
        loadSharedItem()
        SetCurrentPedWeapon(PlayerPedId(), GetHashKey('WEAPON_UNARMED'), true)
    end
end)

AddEventHandler('onResourceStop', function(name)
    if GetCurrentResourceName() == name then
        saveWeaponAmmo()
        TriggerServerEvent('esx_inventory:server:savePlayerInventorySQL', cacheInv)
    end
end)

for i = 1, 5 do
    RegisterCommand('slot' .. i, function()
        if not IsPedDeadOrDying(PlayerPedId()) then
            TriggerServerEvent('esx_inventory:server:UseItemHotBar', i)
        end
    end, false)
    RegisterKeyMapping('slot' .. i, 'Fast Slot ' .. i, 'keyboard', i)
end

function openInv(other)
    ESX.TriggerServerCallback('esx_inventory:server:checkbusy', function(canOpen)
        if not canOpen then
            local other = other or {
                id = currentDrop or 'drop-'..newDropID(Drops),
                label = 'Mặt Đất',
                slot = Config.Inventory['drop'].slot,
                weight = Config.Inventory['drop'].weight,
            }
    
            currentOtherInv = other
    
            ESX.TriggerServerCallback('esx_inventory:server:getInventory', function(dataItems, dataOther, canOpen)
                open = true
                cacheInv = dataItems
                local data = {
                    Items = cacheInv,
                    OtherItems = dataOther,
                    Inventory = Config.Inventory['player']
                }
                SendNUIMessage({
                    action = 'open',
                    dataInv = data,
                    other = other
                })
                SetNuiFocus(true, true)
            end, other.id)
        else
            ESX.ShowNotification('đang có người mở kho đồ của bạn')
        end
    end)
end

function openPlayerInv(id)
    local other = {
        id = id,
        label = 'Kho Đồ ID'..id,
        slot = Config.Inventory['player'].slot,
        weight = Config.Inventory['player'].weight,
    }

    currentOtherInv = other

    ESX.TriggerServerCallback('esx_inventory:server:getInventory', function(dataItems, dataOther)
        open = true
        cacheInv = dataItems
        openplayer = id
        local data = {
            Items = cacheInv,
            OtherItems = dataOther,
            Inventory = Config.Inventory['player']
        }
        SendNUIMessage({
            action = 'open',
            dataInv = data,
            other = other
        })
        SetNuiFocus(true, true)

        TriggerServerEvent('esx_inventory:server:busy', other.id)
    end, other.id)
end

exports("openPlayerInv", openPlayerInv)

function hotbar()
    SendNUIMessage({
        action = 'hotbar',
    })
end

function loadSharedItem()
    PlayerData = ESX.GetPlayerData()
    Wait(1000)
    SendNUIMessage({
        action = 'loadshared',
        Items = Shared.Items,
        Components = Shared.WeaponComponets,
    })
    TriggerServerEvent('esx_inventory:server:loadInventory')
end

function closeInv()
    SendNUIMessage({
        action = 'close',
        other = currentOtherInv
    })

    if openplayer then
        TriggerServerEvent('esx_inventory:server:unbusy', openplayer)
        openplayer = nil
    end

    currentDrop = nil
    SetNuiFocus(false, false)
end

function revertItem(item)
    local data = {}

    for k, v in pairs(item) do
        local dataItem = {
            label = Shared.Items[v.name].label,
            name = Shared.Items[v.name].name,
            amount = v.amount, -- stash data from html
            desc = Shared.Items[v.name].description, 
            quality = v.quality, -- need update from html
            canUse = Shared.Items[v.name].canUse,
            weight = Shared.Items[v.name].weight,
            slot = tonumber(v.slot),
            metadata = v.metadata
        }

        table.insert(data, dataItem)
    end

    return data
end

function newDropID(drops)
    local id = 1

    for k, v in pairs(drops) do
        id = id + 1
    end
    return id
end

RegisterNuiCallback('closeinv', function(data, cb)
    closeInv()
    --TriggerServerEvent('esx_inventory:server:savePlayerInventorySQL', cacheInv)

    -- code here --
    -- currentOtherInv = nil
    open = false
end)

RegisterNuiCallback('saveinv', function(data, cb)
    if data and (data.playerData and data.playerHotbar) then
        local dataInventory = revertItem(data.playerData)
        local dataHotbar = revertItem(data.playerHotbar)

        cacheInv.inventory = dataInventory
        cacheInv.hotbar = dataHotbar

        TriggerServerEvent('esx_inventory:server:savePlayerInventory', cacheInv)
    end

    -- tách riêng là có chủ đích sau này --
    if data and data.otherData then

        TriggerServerEvent('esx_inventory:server:saveOtherInventory', currentOtherInv.id, data.otherData)
    end
end)

RegisterNuiCallback('removeItem', function(data, cb)
    TriggerServerEvent('esx_inventory:server:RemoveItemBySlot', data.slot, data.amount, data.isHotbar)
end)

RegisterNuiCallback('useItem', function(data, cb)
    TriggerServerEvent('esx_inventory:server:UseItem', data.type, data.itemData)
end)

RegisterNuiCallback('giveItem', function(data, cb)
    if data then
        local targetPed = GetPlayerPed(GetPlayerFromServerId(data.playerId))
        local dist = #(GetEntityCoords(PlayerPedId()) - GetEntityCoords(targetPed))

        if targetPed ~= -1 and dist < 2 then
            TriggerServerEvent('esx_inventory:server:giveItem', data.itemData, tonumber(data.amount), data.playerId, data.typeItem)
        else
            ESX.ShowNotification('ID Này không ở gần bạn')
        end
    end
end)

RegisterNuiCallback('addComponent', function(data, cb)
    TriggerServerEvent('esx_inventory:server:removeComponent', data.itemData.name)
    Wait(100)
    giveComponentToWeapon(data.itemData.name)
end)

RegisterNuiCallback('removeComponent', function(data, cb)
    TriggerServerEvent('esx_inventory:server:addComponent', data.itemData.name)
    Wait(100)
    removeComponentWeapon(data.itemData.name)
end)

RegisterNetEvent('esx_inventory:client:refresh', function(data)
    local data = {
        Items = data or cacheInv,
        OtherItems = currentOtherInv,
        Inventory = Config.Inventory['player']
    }

    SendNUIMessage({
        action = 'refresh',
        dataInv = data,
        other = currentOtherInv
    })
end)

RegisterNetEvent('esx_inventory:client:refreshOther', function(data)
    SendNUIMessage({
        action = 'refreshOther',
        dataInv = data,
        other = currentOtherInv
    })
end)

RegisterNetEvent('esx_inventory:client:closeinv', function()
    closeInv(currentOtherInv)
end)

RegisterNetEvent('esx_inventory:client:refreshDrops', function(data)
    Drops = data
end)

RegisterNetEvent('esx_inventory:client:LoadSkinWeapon', function(itemName)
    LoadSkinWeapon(itemName)
end)

RegisterNetEvent('esx_inventory:client:giveComponentToWeapon', function(itemName)
    giveComponentToWeapon(itemName)
end)

RegisterNetEvent('esx_inventory:client:ItemBox', function(itemName, itemAction, itemAmount)
    SendNUIMessage({
        action = 'itembox',
        itemName = itemName,
        itemAction = itemAction,
        itemAmount = itemAmount
    })
end)

RegisterNetEvent('esx_inventory:client:giveWeaponAmmoByItem', function(itemName)

    if currentWeaponData then
        giveWeaponAmmo(nil, itemName)
        TriggerServerEvent('esx_inventory:server:RemoveItem', itemName, 1)
    else
        ESX.ShowNotification('Bạn không cầm vũ khí trên tay')
    end
end)

RegisterNetEvent('esx_inventory:client:savePlayerInventory', function(dataItem)
    TriggerServerEvent('esx_inventory:server:savePlayerInventory', dataItem)
    cacheInv = dataItem
    if loaded then

        local other = currentOtherInv or {
            id = currentDrop or 'drop-'..newDropID(Drops),
            slot = Config.Inventory['drop'].slot,
            weight = Config.Inventory['drop'].weight,
        }
    
        currentOtherInv = other

        ESX.TriggerServerCallback('esx_inventory:server:getInventory', function(dataItems, dataOther)


            local data = {
                Items = cacheInv,
                OtherItems = dataOther,
                Inventory = Config.Inventory['player']
            }
            SendNUIMessage({
                action = 'refresh',
                dataInv = data,
                other = other
            })
        end, other.id)
    end

    loaded = true
end)

RegisterNetEvent('esx_inventory:client:equidWeapon', function(weaponData)
    equidWeapon(weaponData)
end)

function equidWeapon(weaponData)
    local ped = PlayerPedId()

    if currentWeaponData and weaponData then
        if weaponData.metadata.serial == currentWeaponData.metadata.serial then
            saveWeaponAmmo()
            currentWeaponData = nil
            updateCurrentWeapon()
            RemoveAllPedWeapons(ped, true)
        else
            if weaponData and weaponData.metadata then
                saveWeaponAmmo()
                currentWeaponData = weaponData
                updateCurrentWeapon()
                RemoveAllPedWeapons(ped, true) -- remove before give
                GiveWeaponToPed(ped, GetHashKey(currentWeaponData.name), currentWeaponData.metadata.ammo, false, false)

                SetCurrentPedWeapon(ped, GetHashKey(currentWeaponData.name), true)

                if currentWeaponData.metadata.components then
                    equidComponent(currentWeaponData.metadata.components)
                end

                SetPedAmmo(ped, GetHashKey(currentWeaponData.name), currentWeaponData.metadata.ammo)
            end
        end
    else
        if weaponData and weaponData.metadata then
            currentWeaponData = weaponData
            updateCurrentWeapon()
            RemoveAllPedWeapons(ped, true) -- remove before give
            GiveWeaponToPed(ped, GetHashKey(currentWeaponData.name), currentWeaponData.metadata.ammo, false, false)
            SetCurrentPedWeapon(ped, GetHashKey(currentWeaponData.name), true)

            if currentWeaponData.metadata.components then
                equidComponent(currentWeaponData.metadata.components)
            end

            SetPedAmmo(ped, GetHashKey(currentWeaponData.name), currentWeaponData.metadata.ammo)
        end
    end
end

function equidComponent(dataComponents)
    if currentWeaponData then
        local ped = PlayerPedId()
        
        for k, v in pairs(dataComponents) do
            local component = Shared.WeaponComponets[currentWeaponData.name].components[v]

            GiveWeaponComponentToPed(ped, GetHashKey(currentWeaponData.name), GetHashKey(component))
        end
    end
end

function giveComponentToWeapon(itemName, isskin)
    if currentWeaponData then
        local found = false
        for k, v in pairs(currentWeaponData.metadata.components) do
            if itemName == v then
                ESX.ShowNotification('Đã trang bị phụ kiện này')
                --removeComponentWeapon(itemName)
                found = true
                break
            end
        end

        if not found then
            table.insert(currentWeaponData.metadata.components, itemName)
            equidComponent(currentWeaponData.metadata.components)
            for k, v in pairs(cacheInv.hotbar) do
                if (v.metadata and currentWeaponData.metadata) and (v.metadata.serial == currentWeaponData.metadata.serial) then
                    cacheInv.hotbar[k] = currentWeaponData
                    TriggerEvent('esx_inventory:client:savePlayerInventory', cacheInv)
                    Wait(100)
                    updateCurrentWeapon()
                    break
                end
            end
        end
    else
        ESX.ShowNotification('Không tìm thấy vũ khí trên tay')
    end
end

function removeComponentWeapon(itemName)
    local found = false
    if currentWeaponData then
        for k, v in pairs(currentWeaponData.metadata.components) do
            if itemName == v then
                local component = Shared.WeaponComponets[currentWeaponData.name].components[itemName]

                RemoveWeaponComponentFromPed(PlayerPedId(), GetHashKey(currentWeaponData.name), GetHashKey(component))
                SetPedWeaponTintIndex(PlayerPedId(), GetHashKey(currentWeaponData.name), 0) -- RESET COLOR
                table.remove(currentWeaponData.metadata.components, k)

                found = true
            end
        end

        if found then
            for k, v in pairs(cacheInv.hotbar) do
                if (v.metadata and currentWeaponData.metadata) and (v.metadata.serial == currentWeaponData.metadata.serial) then
                    cacheInv.hotbar[k] = currentWeaponData
                    TriggerEvent('esx_inventory:client:savePlayerInventory', cacheInv)
                    Wait(100)
                    updateCurrentWeapon()
                    break
                end
            end
        end
    else
        ESX.ShowNotification('Không tìm thấy vũ khí trên tay')
    end
end

function saveWeaponAmmo()
    if currentWeaponData then
        local status, ammo = GetAmmoInClip(PlayerPedId(), GetHashKey(currentWeaponData.name))
        currentWeaponData.metadata.ammo = (GetAmmoInPedWeapon(PlayerPedId(), GetHashKey(currentWeaponData.name)))

        currentWeaponData.metadata.inclip = ammo

        for k, v in pairs(cacheInv.hotbar) do
            Wait(0)
            if v.metadata and (v.metadata.serial == currentWeaponData.metadata.serial) then
                cacheInv.hotbar[k] = currentWeaponData
                TriggerEvent('esx_inventory:client:savePlayerInventory', cacheInv)

                TriggerServerEvent('esx_inventory:server:savePlayerInventorySQL', cacheInv)
                break
            end
        end
    end
end

function giveWeaponAmmo(amount, itemName)
    if currentWeaponData then

        if amount then
            SetPedAmmo(PlayerPedId(), GetHashKey(currentWeaponData.name), amount)
        else

            if itemName then
                local ammoData = Config.AmmoType[itemName]
                local found = false
                if not ammoData then
                    return
                end

                for k, v in pairs(ammoData.weapon) do
                    if v == currentWeaponData.name then
                        found = true
                    end
                end

                if not found then
                    ESX.ShowNotification('loại đạn không phù hợp')
                    return
                end

                SetPedAmmo(PlayerPedId(), GetHashKey(currentWeaponData.name), (GetAmmoInPedWeapon(PlayerPedId(), GetHashKey(currentWeaponData.name)) + ammoData.amount))
            end
        end
    end
end

function updateCurrentWeapon(status)
    SendNUIMessage({
        action = 'currentWeapon',
        data = currentWeaponData,
        refresh = status or false
    })
end

function LoadSkinWeapon(itemName)
    if currentWeaponData then
        local found = false
        for k, v in pairs(currentWeaponData.metadata.components) do
            if itemName == v then
                found = true
                removeComponentWeapon(itemName)
                break
            else
                local componentData = Shared.Items[v]
                if componentData and componentData.metadata and componentData.metadata.skin then
                    removeComponentWeapon(v)
                    found = true
                    Wait(100)
                    giveComponentToWeapon(itemName, true)
                    break
                end
            end
        end

        if not found then
            local componentData = Shared.Items[itemName]
            if componentData and componentData.metadata and componentData.metadata.skin then
                removeComponentWeapon(itemName)
                Wait(100)
                giveComponentToWeapon(itemName, true)
            end
        end
    else
        ESX.ShowNotification('Bạn chưa cầm súng trên tay')
    end
end

SetWeaponsNoAutoswap(true)
SetWeaponsNoAutoreload(true)

CreateThread(function()
    while true do

        -- Hud Components
        disableHUD() -- cần chuyển qua 1 script khác
        -- Drop Data
        local ped = PlayerPedId()
        local pedcoords = GetEntityCoords(ped)
    
        currentDrop = nil
        for k, v in pairs(Drops) do
            local dist = #(pedcoords - v.coords)
    
            if dist < 5 and #v.inventory > 0 then
                DrawMarker(2, v.coords.x, v.coords.y, v.coords.z - 0.5, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.3, 0.3, 0.3, 255, 255, 255, 100, false, true, 0, false)
            end

            if dist < 1.5 then
                currentDrop = k
            end
        end
    
        if Drops[currentDrop] and #(pedcoords - Drops[currentDrop].coords) > 1.5 then
            currentDrop = nil
        end
        -- Density

        local weaponinHand = false
        if cacheInv and cacheInv.hotbar and currentWeaponData then
            for k, v in pairs(cacheInv.hotbar) do
                if v.slot == currentWeaponData.slot then 
                    weaponinHand = true
                end
            end
        end

        if not weaponinHand and currentWeaponData then
            
            RemoveAllPedWeapons(ped, true)
            currentWeaponData = nil
            updateCurrentWeapon()
        end

        local foundWeapon = false
        local canUse = false
        if currentWeaponData and PlayerData.job then

            for k, v in pairs(Config.PoliceWeaponAccess) do
                for k2, v2 in pairs(v) do
                    if currentWeaponData.name == v2 then
                        foundWeapon = true
                    end
                end
            end
            local Access = Config.PoliceWeaponAccess[PlayerData.job.grade]

            for k, v in pairs(Access) do
                if currentWeaponData.name == v then
                    canUse = true
                end
            end

            if not canUse and foundWeapon then
                RemoveAllPedWeapons(ped, true)
                currentWeaponData = nil
                updateCurrentWeapon()
                ESX.ShowNotification('không thể cầm vũ khí của cảnh sát')
            end
        end

        if usedarmor then
            if (GetPedArmour(PlayerPedId()) <= 0) then
                usedarmor = false

                TriggerEvent('skinchanger:getSkin', function(skin)
                    local bullet_wear = {
                        bproof_1 = 0,  bproof_2 = 0
                    }
            
                    TriggerEvent('skinchanger:loadClothes', skin, bullet_wear)
                end)
            end
        end
        Wait(0)
    end
end)

function disableHUD()
    local disableHudComponents = {1, 2, 3, 4, 7, 9, 13, 19, 20, 21}
    local disableControls = {37}
    
    for i = 1, #disableHudComponents do
        HideHudComponentThisFrame(disableHudComponents[i])
    end

    for i = 1, #disableControls do
        DisableControlAction(2, disableControls[i], true)
    end

    --DisplayAmmoThisFrame(displayAmmo)
end
-- export function --

local function HasItem(itemname, amount)
    local found = false
    local amount = tonumber(amount) or 1

    if json.encode(cacheInv) == '[]' then
        return false
    end

    for k, v in pairs(cacheInv.inventory) do
        if v.name == itemname and v.amount >= amount and not found then
            found = true
        end
    end

    for k, v in pairs(cacheInv.hotbar) do
        if v.name == itemname and v.amount >= amount and not found then
            found = true
        end
    end

    return found
end

exports("HasItem", HasItem)

exports("openInv", openInv)

RegisterNetEvent('esx_inventory:client:armor', function(itemName)
    if itemName == 'giapcanhsat' then
        TriggerEvent("progressbar:client:progress", {
            name = "unique_action_name",
            duration = 2000,
            label = "Đang mặc giáp...",
            useWhileDead = false,
            canCancel = true,
            controlDisables = {
                disableMovement = false,
                disableCarMovement = true,
                disableMouse = false,
                disableCombat = true,
            },
            animation = {
                animDict = "clothingshirt",
                anim = "try_shirt_positive_d",
            },
        }, function(status)
            if not status then
                SetPedArmour(PlayerPedId(), 150)
                ClearPedTasksImmediately(PlayerPedId())
            else
                ClearPedTasksImmediately(PlayerPedId())
            end
        end)
    elseif itemName == 'giap1' then
        TriggerEvent("progressbar:client:progress", {
            name = "unique_action_name",
            duration = 2000,
            label = "Đang mặc giáp...",
            useWhileDead = false,
            canCancel = true,
            controlDisables = {
                disableMovement = false,
                disableCarMovement = true,
                disableMouse = false,
                disableCombat = true,
            },
            animation = {
                animDict = "clothingshirt",
                anim = "try_shirt_positive_d",
            },
        }, function(status)
            if not status then
                SetPedArmour(PlayerPedId(), 100)
                ClearPedTasksImmediately(PlayerPedId())
            else
                ClearPedTasksImmediately(PlayerPedId())
            end
        end)
    elseif itemName == 'giap2' then
        TriggerEvent("progressbar:client:progress", {
            name = "unique_action_name",
            duration = 2000,
            label = "Đang mặc giáp...",
            useWhileDead = false,
            canCancel = true,
            controlDisables = {
                disableMovement = false,
                disableCarMovement = true,
                disableMouse = false,
                disableCombat = true,
            },
            animation = {
                animDict = "clothingshirt",
                anim = "try_shirt_positive_d",
            },
        }, function(status)
            if not status then
                SetPedArmour(PlayerPedId(), 150)
                ClearPedTasksImmediately(PlayerPedId())
            else
                ClearPedTasksImmediately(PlayerPedId())
            end
        end)
    end

    usedarmor = true

    Wait(100)

	TriggerEvent('skinchanger:getSkin', function(skin)
		local bullet_wear = {
            male = {
                bproof_1 = 11,  bproof_2 = 1
            },
            female = {
                bproof_1 = 13,  bproof_2 = 1
            }
        }

		if skin.sex == 0 then
			uniformObject = bullet_wear.male
		else
			uniformObject = bullet_wear.female
		end

        TriggerEvent('skinchanger:loadClothes', skin, uniformObject)
	end)

    TriggerServerEvent('esx_inventory:server:RemoveItem', itemName, 1)

end)

function getSharedItems()

    return Shared.Items
end

exports("getSharedItems", getSharedItems)