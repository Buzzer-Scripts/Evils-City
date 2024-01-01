PlayerDataItems = {}
UsableItems = {}
Drops = {}
Opened = {}

AddEventHandler('esx:playerLoaded', function(source)
    TriggerClientEvent('esx_inventory:client:refreshDrops', source, Drops)
end)

AddEventHandler('playerDropped', function()
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    if not PlayerDataItems[''..src..''] then
        MySQL.update('UPDATE buzzer_inventory SET inventory = ? WHERE owner = ?', {'[]', xPlayer.getIdentifier()})
        MySQL.update('UPDATE buzzer_inventory_hotbar SET inventory = ? WHERE owner = ?', {'[]', xPlayer.getIdentifier()})
    else
        MySQL.update('UPDATE buzzer_inventory SET inventory = ? WHERE owner = ?', {json.encode(PlayerDataItems[''..src..''].inventory), xPlayer.getIdentifier()})
        MySQL.update('UPDATE buzzer_inventory_hotbar SET inventory = ? WHERE owner = ?', {json.encode(PlayerDataItems[''..src..''].hotbar), xPlayer.getIdentifier()})

    end
end)

RegisterNetEvent('esx_inventory:server:busy', function(idother)
    TriggerClientEvent('esx_inventory:client:closeinv', tonumber(idother))
    Opened[idother] = true
end)

RegisterNetEvent('esx_inventory:server:unbusy', function(idother)
    Opened[idother] = false
end)

ESX.RegisterServerCallback('esx_inventory:server:checkbusy', function(source, cb)
    local src = source

    cb(Opened[src])
end)

RegisterNetEvent('esx_inventory:server:loadInventory', function()
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    if not PlayerDataItems[''..src..''] then
        local result = MySQL.single.await('SELECT * FROM buzzer_inventory WHERE owner = ?', {xPlayer.getIdentifier()})
        local result2 = MySQL.single.await('SELECT * FROM buzzer_inventory_hotbar WHERE owner = ?', {xPlayer.getIdentifier()})

        if result and result2 then
            PlayerDataItems[''..src..''] = {}
            PlayerDataItems[''..src..''].inventory = json.decode(result.inventory)
            PlayerDataItems[''..src..''].hotbar = json.decode(result2.inventory)
        else
            PlayerDataItems[''..src..''] = {}
            PlayerDataItems[''..src..''].inventory = {}
            PlayerDataItems[''..src..''].hotbar = {}

            MySQL.insert('INSERT INTO buzzer_inventory (owner, inventory) VALUES (?, ?)', {xPlayer.getIdentifier(), '[]'})
            MySQL.insert('INSERT INTO buzzer_inventory_hotbar (owner, inventory) VALUES (?, ?)', {xPlayer.getIdentifier(), '[]'})
        end
    end

    TriggerClientEvent('esx_inventory:client:savePlayerInventory', src, PlayerDataItems[''..src..''])
end)

RegisterNetEvent('esx_inventory:server:savePlayerInventorySQL', function(data)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    if data then
        PlayerDataItems[''..src..''] = data
    end
    if not PlayerDataItems[''..src..''] then
        MySQL.update('UPDATE buzzer_inventory SET inventory = ? WHERE owner = ?', {'[]', xPlayer.getIdentifier()})
        MySQL.update('UPDATE buzzer_inventory_hotbar SET inventory = ? WHERE owner = ?', {'[]', xPlayer.getIdentifier()})
    else
        MySQL.update('UPDATE buzzer_inventory SET inventory = ? WHERE owner = ?', {json.encode(PlayerDataItems[''..src..''].inventory), xPlayer.getIdentifier()})
        MySQL.update('UPDATE buzzer_inventory_hotbar SET inventory = ? WHERE owner = ?', {json.encode(PlayerDataItems[''..src..''].hotbar), xPlayer.getIdentifier()})
    end
end)

RegisterNetEvent('esx_inventory:server:savePlayerInventory', function(data)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    PlayerDataItems[''..src..''] = data

    MySQL.update('UPDATE buzzer_inventory SET inventory = ? WHERE owner = ?', {json.encode(PlayerDataItems[''..src..''].inventory), xPlayer.getIdentifier()})
    MySQL.update('UPDATE buzzer_inventory_hotbar SET inventory = ? WHERE owner = ?', {json.encode(PlayerDataItems[''..src..''].hotbar), xPlayer.getIdentifier()})
end)

RegisterNetEvent('esx_inventory:server:saveOtherInventory', function(id, data)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(id)

    if not PlayerDataItems[''..id..''] then
        PlayerDataItems[''..id..''] = {}
        PlayerDataItems[''..id..''].hotbar = {}
        PlayerDataItems[''..id..''].inventory = {}

    end
    PlayerDataItems[''..id..''].inventory = data

    if not isDrop(id) then
        if xPlayer then
            MySQL.update('UPDATE buzzer_inventory SET inventory = ? WHERE owner = ?', {json.encode(data), xPlayer.getIdentifier()})


            TriggerClientEvent('esx_inventory:client:savePlayerInventory', xPlayer.source, PlayerDataItems[''..id..''])

        else
            MySQL.update('UPDATE buzzer_inventory SET inventory = ? WHERE owner = ?', {json.encode(data), id})
        end
    else

        if not Drops[id] then
            Drops[id] = {}
            Drops[id].inventory = PlayerDataItems[''..id..''].inventory
            Drops[id].hotbar = PlayerDataItems[''..id..''].hotbar
            Drops[id].coords = GetEntityCoords(GetPlayerPed(src))
        else
            Drops[id].inventory = PlayerDataItems[''..id..''].inventory
            Drops[id].hotbar = PlayerDataItems[''..id..''].hotbar
        end

        TriggerClientEvent('esx_inventory:client:refreshDrops', -1, Drops)
    end

    TriggerClientEvent('esx_inventory:client:refreshOther', -1, PlayerDataItems[''..id..''])

end)

RegisterNetEvent('esx_inventory:server:UseItemHotBar', function(slot)
	local src = source
	local itemData = GetItemBySlot(src, slot, true)
	if not itemData then return end

    TriggerClientEvent('esx_inventory:client:ItemBox', src, itemData.name, 'use')

    if isWeapon(itemData.name) then
        equidWeapon(src, itemData)
    else
        UseItem(src, itemData.name, itemData, ishotbar)
    end
end)

RegisterNetEvent('esx_inventory:server:RemoveItemBySlot', function(slot, amount, ishotbar)
	local src = source

    RemoveItemBySlot(src, slot, amount, ishotbar)
end)

RegisterNetEvent('esx_inventory:server:giveItem', function(itemData, amount, target, typeItem)
	local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local targetPlayer = ESX.GetPlayerFromId(target)
    local ishotbar = false

    if xPlayer and targetPlayer and itemData then
        
        if itemData.amount < amount then
            TriggerClientEvent('esx:showNotification', src, 'Bạn không có đủ số lượng này') 
            return
        end

        if typeItem == 'hotbar' then
            ishotbar = true
        end

        if RemoveItemBySlot(src, itemData.slot, amount, ishotbar) then
            TriggerClientEvent('esx_inventory:client:ItemBox', src, itemData.name, 'remove', amount)

            itemData.amount = amount

            AddItemByData(target, itemData)
            TriggerClientEvent('esx_inventory:client:ItemBox', target, itemData.name, 'add', amount)
        end
    end
end)

RegisterNetEvent('esx_inventory:server:UseItem', function(inventory, item)
	local src = source
	local itemData = nil
    local ishotbar = false

    if inventory == 'other' then
        return
    end

    if inventory == 'hotbar' then
        ishotbar = true
        itemData = GetItemBySlot(src, item.slot, true)
    else
        itemData = GetItemBySlot(src, item.slot)

        if isWeapon(item.name) then
            TriggerClientEvent('esx:showNotification', src, 'Hãy kéo vũ khí lên hotbar để sử dụng')
            return
        end
    end

    if not itemData then return end

    if isWeapon(itemData.name) then
        equidWeapon(src, itemData)
    else
        UseItem(src, itemData.name, itemData, ishotbar)
    end
end)

RegisterNetEvent('esx_inventory:server:removeComponent', function(name, isskin)
    local src = source

    if isskin then
        return 
    end

    RemoveItem(src, name, 1)
end)

RegisterNetEvent('esx_inventory:server:addComponent', function(name)
    local src = source

    AddItem(src, name, 1)
end)

RegisterNetEvent('esx_inventory:server:RemoveItem', function(item, amount, slot, ishotbar)
    local src = source
    RemoveItem(source, item, amount, slot, ishotbar)
end)

ESX.RegisterServerCallback('esx_inventory:server:getInventory', function(source, cb, other)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    cb(getPlayerInventory(src), getOtherInventory(other))
end)

ESX.RegisterServerCallback('ESX:HasItem', function(source, cb, items, amount)
    cb(HasItem(source, itemname, amount))
end)

function getPlayerInventory(source)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    if not PlayerDataItems[''..src..''] then
        local result = MySQL.single.await('SELECT * FROM buzzer_inventory WHERE owner = ?', {xPlayer.getIdentifier()})
        local result2 = MySQL.single.await('SELECT * FROM buzzer_inventory_hotbar WHERE owner = ?', {xPlayer.getIdentifier()})

        if result then
            PlayerDataItems[''..src..''] = {}
            PlayerDataItems[''..src..''].inventory = json.decode(result.inventory)
            PlayerDataItems[''..src..''].hotbar = json.decode(result2.inventory)
        else
            PlayerDataItems[''..src..''] = {}
            PlayerDataItems[''..src..''].inventory = {}
            PlayerDataItems[''..src..''].hotbar = {}
        end
    end

    return PlayerDataItems[''..src..''] or {}
end

function getOtherInventory(id)
    local xPlayer = ESX.GetPlayerFromId(id)
    local result = nil

    if xPlayer then
        result = MySQL.single.await('SELECT * FROM buzzer_inventory WHERE owner = ?', {xPlayer.getIdentifier()})
    end

    if result then
        if not PlayerDataItems[''..id..''] then
            PlayerDataItems[''..id..''] = {}
            PlayerDataItems[''..id..''].inventory = json.decode(result.inventory)
            PlayerDataItems[''..id..''].hotbar = {} -- để trống
            return PlayerDataItems[''..id..'']
        else
            return PlayerDataItems[''..id..'']
        end
    else

        if not isDrop(id) then
            MySQL.insert('INSERT INTO buzzer_inventory (owner, inventory) VALUES (?, ?)', {id, '[]'})
        end

        if not PlayerDataItems[id] then
            PlayerDataItems[id] = {}
            PlayerDataItems[id].inventory = {}
            PlayerDataItems[id].hotbar = {} -- để trống
        end
        return PlayerDataItems[id]
    end
end

function isDrop(inventory)
    local bool = false
    if string.match(inventory, "drop") then
        bool = true
    end

    return bool
end

function isWeapon(itemName)
    local bool = false
    if string.match (itemName, "WEAPON_") then
        bool = true
    end

    return bool
end

function createMewSerial()
    local code = os.time() -- easy random code lmao

    return code
end
-- export function --

function AddItem(source, item, amount, metadata)
    local src = source
    local slotdaco = {}
    local slot = 1
    local added = false
    local addedamount = 0
    local amount = tonumber(amount)

    if not Shared.Items[item] then
        TriggerClientEvent('esx:showNotification', src, 'Item Khong Ton Tai')
        return
    end

    local cacheInv = PlayerDataItems[''..src..'']

    for k, v in pairs(cacheInv.inventory) do
        if v.name == item and not added then
            local checklimit = v.amount + amount

            if checklimit <= Shared.Items[item].limit then
                v.amount = checklimit
                added = true
                cacheInv.inventory[k] = v
            end
        end
        table.insert(slotdaco, v.slot)
    end

    if #slotdaco >= Config.Inventory['player'].slot and not added then
        TriggerClientEvent('esx:showNotification', src, 'Kho đồ đã hết chỗ trống')
        return false
    end

    while (addedamount < amount and not added) do
        Wait(0)
        if not added then
            for _, v in pairs(slotdaco) do
                if v == slot then
                    slot = slot + 1
                end
            end
    
            local metadata = metadata or Shared.Items[item].metadata or {}

            local addamount = amount - addedamount

            if not (addamount <= 0) then

                if addamount > Shared.Items[item].limit then
                    addamount = Shared.Items[item].limit
                end
        
                if isWeapon(item) then
                    local newserial = createMewSerial()
        
                    metadata = {
                        serial = newserial,
                        ammo = 0,
                        inclip = 0,
                        components = {}
                    }
                end
        
                local newItem = {
                    label = Shared.Items[item].label,
                    name = Shared.Items[item].name,
                    amount = addamount, -- stash data from html
                    desc = Shared.Items[item].description, 
                    quality = Shared.Items[item].quality, -- need update from html
                    canUse = Shared.Items[item].canUse,
                    weight = Shared.Items[item].weight,
                    metadata = metadata,
                    slot = slot
                }
        
                addedamount = addedamount + addamount
                table.insert(cacheInv.inventory, newItem)
                table.insert(slotdaco, slot)
            end
        end

        if addedamount >= amount then
            added = true
            break
        end
    end

    if added then
        TriggerClientEvent('esx_inventory:client:savePlayerInventory', src, cacheInv)
        TriggerClientEvent('esx_inventory:client:ItemBox', src, item, 'add', amount)
    end

    return added
end

exports("AddItem", AddItem)

function AddItemByData(source, itemData)
    local src = source
    local cacheInv = PlayerDataItems[''..source..'']
    local slotdaco = {}
    local addedamount = 0
    local slot = 1
    local added = false
    if cacheInv then

        local addamount = itemData.amount

        if addamount > Shared.Items[itemData.name].limit then
            addamount = Shared.Items[itemData.name].limit
        end

        for k, v in pairs(cacheInv.inventory) do
            if v.name == item and not added and v.quality == itemData.quality then
                local checklimit = v.amount + itemData.amount
    
                if checklimit <= Shared.Items[item].limit then
                    v.amount = checklimit
                    added = true
                    cacheInv.inventory[k] = v
                end
            end
            table.insert(slotdaco, v.slot)
        end
    
        if #slotdaco >= Config.Inventory['player'].slot and not added then
            TriggerClientEvent('esx:showNotification', src, 'Kho đồ đã hết chỗ trống')
            return false
        end
    
        while (addedamount < itemData.amount and not added) do
            Wait(0)
            if not added then
                for _, v in pairs(slotdaco) do
                    if v == slot then
                        slot = slot + 1
                    end
                end
        
                local newItem = {
                    label = itemData.label,
                    name = itemData.name,
                    amount = itemData.amount, -- stash data from html
                    desc = itemData.desc, 
                    quality = itemData.quality, -- need update from html
                    canUse = itemData.canUse,
                    weight = itemData.weight,
                    metadata = itemData.metadata,
                    slot = slot
                }
        
                addedamount = addedamount + addamount
                table.insert(cacheInv.inventory, newItem)
                table.insert(slotdaco, slot)
            end
    
            if addedamount >= itemData.amount then
                added = true
                break
            end
        end
    
        if added then
            TriggerClientEvent('esx_inventory:client:savePlayerInventory', src, cacheInv)
            TriggerClientEvent('esx_inventory:client:ItemBox', src, itemData.name, 'add', itemData.amount)

        end
    
        return added
    else
        return false
    end
end

exports("AddItemByData", AddItemByData)

function RemoveItem(source, item, amount, slot, ishotbar)
    local ishotbar = ishotbar or false
    local src = source
    local remove = false
    if not Shared.Items[item] then
        TriggerClientEvent('esx:showNotification', src, 'Item Khong Ton Tai')
        return
    end

    local cacheInv = PlayerDataItems[''..src..'']

    if cacheInv then
        if not ishotbar then
            for k, v in pairs(cacheInv.inventory) do

                if v.name == item  and not remove then
                    if slot ~= nil then
                        if v.slot == slot then
                            v.amount = v.amount - amount
                            if v.amount <= 0 then 
                                table.remove(cacheInv.inventory, k)
                            else
                                cacheInv.inventory[k] = v
                            end
                            remove = true
                        end
                    else
                        v.amount = v.amount - amount
                        if v.amount <= 0 then 
                            table.remove(cacheInv.inventory, k)
                        else
                            cacheInv.inventory[k] = v
                        end
                        remove = true
                    end
                end
            end
        end

        if not remove then
            for k, v in pairs(cacheInv.hotbar) do

                if v.name == item and not remove then
                    if slot ~= nil then
                        if v.slot == slot then
                            v.amount = v.amount - amount
                            if v.amount <= 0 then 
                                table.remove(cacheInv.hotbar, k)
                            else
                                cacheInv.hotbar[k] = v
                            end
                            remove = true
                        end
                    else
                        v.amount = v.amount - amount
                        if v.amount <= 0 then 
                            table.remove(cacheInv.hotbar, k)
                        else
                            cacheInv.hotbar[k] = v
                        end
                        remove = true
                    end
                end
            end
        end
    end

    if remove then
        TriggerClientEvent('esx_inventory:client:savePlayerInventory', src, cacheInv)
        TriggerClientEvent('esx_inventory:client:ItemBox', src, item, 'remove', amount)
    end
    
    return remove
end

exports("RemoveItem", RemoveItem)

function RemoveItemBySlot(source, slot, amount, ishotbar)
    local src = source
    local remove = false

    local cacheInv = PlayerDataItems[''..src..'']

    if ishotbar then

        for k, v in pairs(cacheInv.hotbar) do

            if v.slot == slot and not remove then
                v.amount = v.amount - amount
                if v.amount <= 0 then 
                    table.remove(cacheInv.hotbar, k)
                else
                    cacheInv.hotbar[k] = v
                end
                remove = true
            end
        end
    else
        for k, v in pairs(cacheInv.inventory) do

            if v.slot == slot and not remove then
                v.amount = v.amount - amount

                if v.amount <= 0 then
                    table.remove(cacheInv.inventory, k)
                else
                    cacheInv.inventory[k] = v
                end

                remove = true
            end
        end
    end

    if remove then
        TriggerClientEvent('esx_inventory:client:savePlayerInventory', src, cacheInv)
    end
    
    return remove
end

exports("RemoveItemBySlot", RemoveItemBySlot)

function GetItemBySlot(source, slot, hotbar)
    if hotbar then
        if PlayerDataItems[''..source..''] and PlayerDataItems[''..source..''].hotbar then
            for k, v in pairs(PlayerDataItems[''..source..''].hotbar) do
                if v.slot == slot then
                    return v
                end
            end
        end
    else
        if PlayerDataItems[''..source..''] and PlayerDataItems[''..source..''].inventory then
            for k, v in pairs(PlayerDataItems[''..source..''].inventory) do
                if v.slot == slot then
                    return v
                end
            end
        end
    end

    return nil
end

exports("GetItemBySlot", GetItemBySlot)

function HasItem(source, itemname, amount)
    local src = source
    local found = false
    local amount = tonumber(amount) or 1

    if not PlayerDataItems[''..src..''] then
        return false
    end

    local cacheInv = PlayerDataItems[''..src..'']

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

function CreateUseableItem(item, data)
    if Shared.Items[item] and Shared.Items[item].canUse then
        UsableItems[item] = data
    end
end

RegisterNetEvent('buzzer-cusInventory:server:CreateUseableItem', function(item, data)
    if Shared.Items[item] and Shared.Items[item].canUse then
        UsableItems[item] = data
    end
end)

exports("CreateUseableItem", CreateUseableItem)

function UseItem(source, item, ...)
    if not UsableItems[item] then return end

    UsableItems[item](source, ...)
end

exports("UseItem", item)

function equidWeapon(source, itemData)
    TriggerClientEvent('esx_inventory:client:equidWeapon', source, itemData)
end

exports("equidWeapon", equidWeapon)

function getInventory(source)
    local src = source
    local items = {}

    for k, v in pairs(PlayerDataItems[''..src..''].hotbar) do
        v.hotbar = true
        v.count = v.amount
        table.insert(items, v)
    end

    for k, v in pairs(PlayerDataItems[''..src..''].inventory) do
        v.hotbar = false
        v.count = v.amount
        table.insert(items, v)
    end

    return items
end

exports("getInventory", getInventory)

function getInventorySQL(source, identifier)
    local src = source
    local items = {}

    if not PlayerDataItems[''..src..''] then
        local result = MySQL.single.await('SELECT * FROM buzzer_inventory WHERE owner = ?', {identifier})
        local result2 = MySQL.single.await('SELECT * FROM buzzer_inventory_hotbar WHERE owner = ?', {identifier})

        if result and result2 then
            PlayerDataItems[''..src..''] = {}
            PlayerDataItems[''..src..''].inventory = json.decode(result.inventory)
            PlayerDataItems[''..src..''].hotbar = json.decode(result2.inventory)
        else
            PlayerDataItems[''..src..''] = {}
            PlayerDataItems[''..src..''].inventory = {}
            PlayerDataItems[''..src..''].hotbar = {}
        end
    end

    if PlayerDataItems[''..src..''] then
        for k, v in pairs(PlayerDataItems[''..src..''].hotbar) do
            v.hotbar = true
            v.count = v.amount
            table.insert(items, v)
        end

        for k, v in pairs(PlayerDataItems[''..src..''].inventory) do
            v.hotbar = false
            v.count = v.amount
            table.insert(items, v)
        end
    end

    return items
end

exports("getInventorySQL", getInventorySQL)

function getWeight(source)
    local src = source
    local totalWeight = 0

    if not PlayerDataItems[''..src..''] then
        local cacheInv = PlayerDataItems[''..src..'']
        for k, v in pairs(cacheInv.hotbar) do
            totalWeight = totalWeight + (v.amount * v.weight)
        end
        for k, v in pairs(cacheInv.inventory) do
            totalWeight = totalWeight + (v.amount * v.weight)
        end
    end
    return totalWeight
end

exports("getWeight", getWeight)

function getMaxWeight(source)

    return Config.Inventory['player'].weight
end

exports("getMaxWeight", getMaxWeight)

function getSharedItems()

    return Shared.Items
end

exports("getSharedItems", getSharedItems)

-- export function --

function ClearDrop()
   
    for k, v in pairs(Drops) do
        Drops[k] = nil
        PlayerDataItems[k] = nil
    end

    TriggerClientEvent('esx_inventory:client:refreshDrops', -1, Drops)

    SetTimeout(60000, ClearDrop)
end

ClearDrop()