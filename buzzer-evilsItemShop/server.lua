ESX = exports['es_extended']:getSharedObject()

ESX.RegisterServerCallback('buzzer-evilsItemShop:server:getItemData', function(source, cb)
    local src = source
    local dayOfWeek = tonumber(os.date("%w")) + 1

    cb(ESX.Items, dayOfWeek)
end)

ESX.RegisterServerCallback('buzzer-evilsItemShop:server:buyItems', function(source, cb, dataItems, key)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local money = Config.CoinType
    local retval = false
    local total = 0
    if key == 'normal' then
        money = 'bank'
    end
    
    local account = xPlayer.getAccount(money).money

    for k, v in pairs(dataItems) do
        total = total + (v.price * v.count)
    end

    if account >= total then
        xPlayer.removeAccountMoney(money, total)

        for k, v in pairs(dataItems) do
            xPlayer.addInventoryItem(v.name, v.count)
        end

        retval = true
    end

    cb(retval)
end)

ESX.RegisterServerCallback('buzzer-evilsItemShop:server:GetInfo', function(source, cb)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    local info = {
        name = GetPlayerName(src),
        coin = xPlayer.getAccount(Config.CoinType).money,
        bank = xPlayer.getAccount('bank').money
    }

    cb(info)
end)