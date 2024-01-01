ESX = exports['es_extended']:getSharedObject()

ESX.RegisterServerCallback('buzzer-carShop:server:getVehicleList', function(source, cb)
    local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_carshop', {})
    if result[1] then
        local src = source
        local xPlayer = ESX.GetPlayerFromId(src)
        local myInfo = {
            name = GetPlayerName(src),
            money = xPlayer.getAccount(Config.CoinType).money,
            bank = xPlayer.getAccount('bank').money,
            avatar = nil
        }
        cb(result, myInfo)
    else
        cb(false)
    end
end)

RegisterNetEvent('buzzer-carShop:server:testVehicle', function(dataVehicle)
    local src = source
    local ped = GetPlayerPed(src)
    local world = os.time()
    local lastCoords = GetEntityCoords(ped)

    SetPlayerRoutingBucket(src, world)
    SetEntityCoords(ped, vector3(Config.TestVehicle.coords.x, Config.TestVehicle.coords.y, Config.TestVehicle.coords.z))
    Wait(100)
    ESX.OneSync.SpawnVehicle(dataVehicle.name, vector3(Config.TestVehicle.coords.x, Config.TestVehicle.coords.y, Config.TestVehicle.coords.z), Config.TestVehicle.coords.w, {}, function(netid)
        local vehicle = NetworkGetEntityFromNetworkId(netid)
        Wait(300)

        while not DoesEntityExist(vehicle) do
            Wait(0)
        end
        SetEntityRoutingBucket(vehicle, world)
        Wait(200)
        TaskWarpPedIntoVehicle(ped, vehicle, -1)
        TriggerClientEvent('buzzer-carShop:client:countTime', src, Config.TestVehicle.time + 2)

    end)

    TriggerClientEvent('esx:showNotification', src, 'Bạn có '..Config.TestVehicle.time..' giây để lái thử')
    Wait((Config.TestVehicle.time + 2) * 1000)
    TriggerClientEvent('esx:showNotification', src, 'Lái thử đã kết thúc')
    SetEntityCoords(ped, lastCoords)
    SetPlayerRoutingBucket(src, 0)
end)

RegisterNetEvent('buzzer-carShop:server:buyVehicle', function(dataVehicle)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    local money = xPlayer.getAccount(Config.CoinType).money

    local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_carshop WHERE name = ?', {dataVehicle.name})

    if result[1] then
        if result[1].stock > 0 then
            if money >= dataVehicle.price then
                local ped = GetPlayerPed(src)
                
                ESX.OneSync.SpawnVehicle(dataVehicle.name, GetEntityCoords(ped), GetEntityHeading(ped), {}, function(netid)
                    local vehicle = NetworkGetEntityFromNetworkId(netid)
                    Wait(300)
                    TaskWarpPedIntoVehicle(GetPlayerPed(src), vehicle, -1)
                    TriggerClientEvent('buzzer-carShop:client:saveVehicle', src, netid, dataVehicle)
                    xPlayer.removeAccountMoney(Config.CoinType, dataVehicle.price)
                    MySQL.update('UPDATE buzzer_carshop SET stock = stock-1 WHERE name = ?', {dataVehicle.name})
                end)
            else
                TriggerClientEvent('esx:showNotification', src, 'Bạn không đủ tiền để mua')
            end
        else
            TriggerClientEvent('esx:showNotification', src, 'Xe đã hết hàng')
        end
    end
end)

RegisterNetEvent('buzzer-carShop:server:saveVehicle', function(plate, mods)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    MySQL.insert('INSERT INTO `owned_vehicles` (owner, plate, vehicle) VALUES (?, ?, ?)', {xPlayer.getIdentifier(), plate, json.encode(mods)})

    TriggerClientEvent('esx:showNotification', src, 'Mua Xe Thành Công')
end)

RegisterNetEvent('buzzer-carShop:server:addVehicle', function(data)
    local src = source

    local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_carshop WHERE name = ?', {data.name})

    if result[1] then
        TriggerClientEvent('esx:showNotification', src, 'Xe đã tồn tại trong cửa hàng')
    else
        MySQL.insert('INSERT INTO `buzzer_carshop` (name, label, price, stock, maxstock, maxspeed, timeboost, fuelmax, category, imgurl) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', {
            data.name, data.label, data.price, data.stock, data.maxstock, data.maxspeed, data.timeboost, data.fuelmax, data.category, data.imgurl
        })

        TriggerClientEvent('esx:showNotification', src, 'Thêm xe thành công')
    end
end)

ESX.RegisterCommand('addxe', 'admin', function(xPlayer)
    xPlayer.triggerEvent('buzzer-carShop:client:addVehicle')
end)