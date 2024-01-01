ESX = exports['es_extended']:getSharedObject()

RegisterNetEvent('exp:server:sync', function()
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    
    if xPlayer then
        local result = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier', {xPlayer.getIdentifier()})
        if result[1] then
            TriggerClientEvent('exp:client:action', src, 'setExp', result[1].exp)
        end
    end
end)

RegisterNetEvent('exp:add', function(amount)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    if xPlayer then
        local result = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier', {xPlayer.getIdentifier()})
        if result[1] then
            local exp = tonumber(result[1].exp) + amount

            MySQL.update('UPDATE users SET exp = ? WHERE identifier = ?', {exp, xPlayer.getIdentifier()})

            TriggerClientEvent('exp:client:action', src, 'addExp', amount)
        end
    end
end)

RegisterNetEvent('exp:remove', function(amount)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    if xPlayer then
        local result = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier', {xPlayer.getIdentifier()})
        if result[1] then
            local exp = tonumber(result[1].exp) - amount

            if exp < 0 then
                exp = 0
            end

            MySQL.update('UPDATE users SET exp = ? WHERE identifier = ?', {exp, xPlayer.getIdentifier()})

            TriggerClientEvent('exp:client:action', src, 'removeExp', amount)
        end
    end
end)

RegisterNetEvent('exp:set', function(amount)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    
    if xPlayer then
        local result = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier', {xPlayer.getIdentifier()})
        if result[1] then
            local exp = amount

            if exp < 0 then
                exp = 0
            end
            
            MySQL.update('UPDATE users SET exp = ? WHERE identifier = ?', {exp, xPlayer.getIdentifier()})

            TriggerClientEvent('exp:client:action', src, 'setExp', exp)
        end
    end
end)

RegisterCommand('setexp', function(source, args)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local targetPlayer = ESX.GetPlayerFromId(args[1])
    if xPlayer.getGroup() == 'admin' then
        if targetPlayer then
            local result = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier', {targetPlayer.getIdentifier()})
            if result[1] then
                local exp = tonumber(args[2])
    
                if exp < 0 then
                    exp = 0
                end
                
                MySQL.update('UPDATE users SET exp = ? WHERE identifier = ?', {exp, targetPlayer.getIdentifier()})
    
                TriggerClientEvent('exp:client:action', targetPlayer.source, 'setExp', exp)
            end
        end
    end
end)

RegisterCommand('addexp', function(source, args)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local targetPlayer = ESX.GetPlayerFromId(args[1])
    if xPlayer.getGroup() == 'admin' then
        if targetPlayer then
            local result = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier', {targetPlayer.getIdentifier()})
            if result[1] then
                local exp = tonumber(result[1].exp) + tonumber(args[2])
    
                MySQL.update('UPDATE users SET exp = ? WHERE identifier = ?', {exp, targetPlayer.getIdentifier()})
    
                TriggerClientEvent('exp:client:action', targetPlayer.source, 'addExp', tonumber(args[2]))
            end
        end
    end
end)

RegisterCommand('removeexp', function(source, args)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local targetPlayer = ESX.GetPlayerFromId(args[1])
    if xPlayer.getGroup() == 'admin' then
        if targetPlayer then
            local result = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier', {targetPlayer.getIdentifier()})
            if result[1] then
                local exp = tonumber(result[1].exp) - tonumber(args[2])
    
                if exp < 0 then
                    exp = 0
                end
    
                MySQL.update('UPDATE users SET exp = ? WHERE identifier = ?', {exp, xPlayer.getIdentifier()})
    
                TriggerClientEvent('exp:client:action', targetPlayer.source, 'removeExp', tonumber(args[2]))
            end
        end
    end
end)