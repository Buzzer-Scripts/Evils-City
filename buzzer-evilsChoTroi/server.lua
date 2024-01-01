local ESX = exports['es_extended']:getSharedObject()
local dataPrice = {}

ESX.RegisterServerCallback('buzzer-evilsChoTroi:server:getData', function(source, cb)
    cb(dataPrice)
end)

ESX.RegisterServerCallback('buzzer-evilsChoTroi:server:SellItems', function(source, cb, item, amount, price)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local xItem = xPlayer.getInventoryItem(item)

    if xItem and xItem.count >= amount then
        xPlayer.removeInventoryItem(item, amount)

        xPlayer.addMoney(price)

        cb(true)
    else
        cb(false)
    end
end)

function CreateNewData()
    local newData = {}

    while ESX == nil do
        Wait(0)
    end

    for k, v in pairs(Config.SellItems) do
        table.insert(newData, {
            name = v.name,
            label = ESX.GetItemLabel(v.name),
            price = math.random(v.min, v.max)
        })
    end

    dataPrice = newData

    TriggerClientEvent('buzzer-evilsChoTroi:reloadPrice', -1)
    SetTimeout(60 * 60000, CreateNewData)
end

CreateNewData()