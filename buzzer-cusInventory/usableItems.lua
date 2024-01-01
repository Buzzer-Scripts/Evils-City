--[[ RegisterCommand('giveitemnew', function(source, args)
    AddItem(args[1], args[2], args[3])
end)

RegisterCommand('removeitemnew', function(source, args)
    print(RemoveItem(args[1], args[2], args[3], args[4]))
end) ]]

for k, v in pairs(Config.AmmoType) do
    ESX.RegisterUsableItem(k, function(source, itemData, ishotbar)
        local src = source
        TriggerClientEvent('esx_inventory:client:giveWeaponAmmoByItem', src, k)
    end)
end

ESX.RegisterUsableItem('giapcanhsat', function(source, itemData, ishotbar)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    if xPlayer.job.name == 'police' then
        TriggerClientEvent('esx_inventory:client:armor', src, 'giapcanhsat')
    else
        TriggerClientEvent('esx:showNotification', src, 'Bạn chưa vào ca')
    end
end)

ESX.RegisterUsableItem('giap1', function(source, itemData, ishotbar)
    local src = source
    TriggerClientEvent('esx_inventory:client:armor', src, 'giap1')
end)

ESX.RegisterUsableItem('giap2', function(source, itemData, ishotbar)
    local src = source
    TriggerClientEvent('esx_inventory:client:armor', src, 'giap2')
end)