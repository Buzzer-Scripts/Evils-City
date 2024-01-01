local ESX = exports['es_extended']:getSharedObject()

RegisterNetEvent('buzzer-evilsTradingMarket:server:likeItem', function(id, status)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_trademarket WHERE id = ?', {id})

    if result[1] then
        if status then
            local data = json.decode(result[1].liked)

            if not data[xPlayer.getIdentifier()] then
                data[xPlayer.getIdentifier()] = true
                MySQL.update('UPDATE buzzer_trademarket SET liked = ? WHERE id = ?', {json.encode(data), id})
            end

        else
            local data = json.decode(result[1].liked)

            for k, v in pairs(data) do
                if k == xPlayer.getIdentifier() then
                    data[k] = nil
                    break
                end
            end

            MySQL.update('UPDATE buzzer_trademarket SET liked = ? WHERE id = ?', {json.encode(data), id})
        end

    end
end)

ESX.RegisterServerCallback('buzzer-evilsTradingMarket:server:getInventory', function(source, cb)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    local inventory = {}
    local weapons = MySQL.query.await("SELECT * FROM user_weapons")

    for k, v in pairs(xPlayer.getInventory()) do
        if v.count > 0 then
            table.insert(inventory, v)
        end
    end

    for k, v in ipairs(weapons) do
        if v.owner == xPlayer.getIdentifier() then
            table.insert(inventory, {
                label = Config.Weapons[v.name].name,
                name = v.name,
                usable = false,
                rare = 0,
                weight = 0,
                canRemove = 1,
                count = 1,
                id = v.id, 
            })
        end
    end


    print(json.encode(inventory))
    cb(inventory)
end)

ESX.RegisterServerCallback('buzzer-evilsTradingMarket:server:SellItems', function(source, cb, item, amount, price)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local money = xPlayer.getAccount('money').money
    local xItem = xPlayer.getInventoryItem(item)
    local isWeapon = false
    local hasWeapon = false
    local WeaponSeri = ''
    if string.sub(item, 1, 7) == "WEAPON_" then
        isWeapon = true

        local weapons = MySQL.query.await("SELECT * FROM user_weapons")

        for k, v in ipairs(weapons) do
            if v.owner == xPlayer.getIdentifier() and v.name == item then
                hasWeapon = true
                WeaponSeri = v.id
                break
            end
        end
    end


    if (xItem and xItem.count >= amount) or (hasWeapon and amount == 1) then

        if money >= Config.FeeSelling then
            if hasWeapon then
                TriggerEvent('inventory:removeWeapon', WeaponSeri)
            else
                xPlayer.removeInventoryItem(item, amount)
            end

            MySQL.insert('INSERT INTO `buzzer_trademarket` (seller, item, amount, price, time, liked) VALUES (?, ?, ?, ?, ?, ?)', {
                xPlayer.getIdentifier(), item, amount, price, os.time(), '{}'
            })

            local callback = {
                status = true
            }

            cb(callback)
        else
            local callback = {
                status = false,
                error = 'Không đủ tiền phí để đăng bán'
            }

            cb(callback)
        end
        
    else
        local callback = {
            status = false,
            error = 'Không đủ số lượng để bán'
        }

        cb(callback)
    end
end)

ESX.RegisterServerCallback('buzzer-evilsTradingMarket:server:getSelling', function(source, cb)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local list = {}

    local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_trademarket WHERE seller = ?', {xPlayer.getIdentifier()})

    for k, v in pairs(result) do
        local xItem = getItemData(v.item, src)

        table.insert(list, {
            id = v.id,
            name = v.item,
            label = xItem.label,
            count = v.amount,
            weight = v.amount * xItem.weight,
            price = v.price,
        })
    end

    cb(list)
end)

ESX.RegisterServerCallback('buzzer-evilsTradingMarket:server:getAllSellingItems', function(source, cb)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local list = {}

    local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_trademarket', {})

    for k, v in pairs(result) do
        local xItem = getItemData(v.item, src)
        local itemLiked = false
        local typeItems = 'normal'

        local dataLike = json.decode(v.liked)

        if dataLike[xPlayer.getIdentifier()] then
            itemLiked = true
        end

        if string.find(v.item, 'WEAPON_') then
            typeItems = 'weapons'
        elseif string.find(v.item, 'COMPONENT_') then
            typeItems = 'components'
        end

        table.insert(list, {
            id = v.id,
            name = v.item,
            label = xItem.label,
            count = v.amount,
            weight = v.amount * xItem.weight,
            price = v.price,
            liked = itemLiked,
            type = typeItems
        })
    end

    cb(list)
end)

ESX.RegisterServerCallback('buzzer-evilsTradingMarket:server:RemoveItem', function(source, cb, id)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local isWeapon = false
    local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_trademarket WHERE id = ?', {id})

    if result[1] then
        if string.sub(result[1].item, 1, 7) == "WEAPON_" then
            isWeapon = true
        end
        if isWeapon or xPlayer.canCarryItem(result[1].item, result[1].amount) then
            if isWeapon then
                TriggerEvent('inventory:addWeapon', xPlayer.getIdentifier(), result[1].item)
            else
                xPlayer.addInventoryItem(result[1].item, result[1].amount)
            end

            MySQL.update('DELETE FROM buzzer_trademarket WHERE id = ?', {
                id
            })

            cb(true)
        else
            cb(false)
        end
    else
        cb(false)
    end
end)

ESX.RegisterServerCallback('buzzer-evilsTradingMarket:server:BuyItems', function(source, cb, cart)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local found = false

    if cart then
        for k, v in pairs(cart) do
            local money = xPlayer.getAccount('money').money
            local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_trademarket WHERE id = ?', {v.id})

            if v.price <= money then
                if result[1] then
                    local targetPlayer = ESX.GetPlayerFromIdentifier(result[1].seller)

                    if targetPlayer then
                        targetPlayer.addMoney(v.price)
                    else
                        local data = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier = ?', {result[1].seller})
                        if data[1] then
                            local accounts = json.decode(data[1].accounts)
                            accounts['money'] = accounts['money'] + v.price
                            MySQL.update('UPDATE users SET accounts = ? WHERE identifier = ?', {json.encode(accounts), result[1].seller})
                        end
                    end

                    xPlayer.removeMoney(v.price)
                    
                    local isWeapon = false

                    if string.sub(result[1].item, 1, 7) == "WEAPON_" then
                        isWeapon = true
                    end

                    if isWeapon then
                        TriggerEvent('inventory:addWeapon', xPlayer.getIdentifier(), v.name)
                    else
                        xPlayer.addInventoryItem(v.name, v.count)
                    end

                    MySQL.update('DELETE FROM buzzer_trademarket WHERE id = ?', {
                        v.id
                    })

                    found = true
                end
            end
        end
    end

    cb(found)
end)

ESX.RegisterServerCallback('buzzer-evilsTradingMarket:getProfile', function(source, cb)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
 
    local data = {
        name = GetPlayerName(src),
        money = xPlayer.getAccount('money').money,
        bank = xPlayer.getAccount('bank').money
    }

    cb(data)
end)

function getItemData(item, src)
    local xPlayer = ESX.GetPlayerFromId(src)
    local isWeapon = false

    if string.sub(item, 1, 7) == "WEAPON_" then
        local weapons = {}

        weapons.label = Config.Weapons[item].name
        weapons.name = item
        weapons.count = 1
        weapons.weight = 0

        return weapons
    else
        if ESX.Items[item] then
            return ESX.Items[item]
        end
    end

    return false
end

RegisterCommand('loadout', function(source)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    print(ESX.Items['WEAPON_PISTOL'])
end)