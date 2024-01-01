ESX = exports['es_extended']:getSharedObject()
local Players = {}

RegisterNetEvent('buzzer-evilsAddCoin:server:login', function()
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    table.insert(Players, {
        identifier = xPlayer.getIdentifier(),
        id = src
    })
end)

AddEventHandler('esx:playerLoaded', function(playerId, xPlayer)
    table.insert(Players, {
        identifier = xPlayer.getIdentifier(),
        id = playerId
    })
end)

ESX.RegisterServerCallback('buzzer-evilsAddCoin:server:checkID', function(source, cb, id) 
    local src = source
    local xPlayer = ESX.GetPlayerFromId(id)

    if xPlayer then
        local data = {
            checker = src,
            id = id,
            name = GetPlayerName(id),
            identifier = xPlayer.getIdentifier(),
        }

        cb(data)
    else
        cb(false)
    end
end)

function getIDFromString(input)
    local number = string.match(input, "NAP%s+(%d+)")
    if number then
        return number
    else
        return false
    end
end

function cronMBBANK()
    PerformHttpRequest('https://fivem-license.com/api/mbbank.php?phone=xxxxx&password=xxxx@&account=xxxx', function(err, text, headers) 
        data = json.decode(text)
        if data and data.transactionHistoryList then
            local bankData = data.transactionHistoryList

            for k, v in pairs(bankData) do
                local findPAY = getIDFromString(v.description)

                if findPAY then
                    local findrefNo = string.sub(v.refNo, 1, 16)
                    local wasPay = false
                    local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_addcoin_history WHERE refNo = ?', {findrefNo})

                    if result[1] then
                        wasPay = true
                    end

                    if not wasPay then
                        local amount = tonumber(v.creditAmount)
                        local khuyenmai = 0
                        local xPlayer = ESX.GetPlayerFromId(findPAY)

                        if Config.KM > 0 then
                            khuyenmai = amount/100
                        end
                        if xPlayer then
                            xPlayer.addAccountMoney(Config.Coin, math.floor(amount + khuyenmai))
                            xPlayer.showNotification(math.floor(amount + khuyenmai)..' ECOIN Đã được nạp vào tài khoản của bạn')
                            MySQL.insert('INSERT INTO `buzzer_addcoin_history` (refNo, identifier, amount, time) VALUES (?, ?, ?, ?)', {findrefNo, xPlayer.getIdentifier(), math.floor(amount + khuyenmai), os.date("%H:%M %d/%m/%Y", epochTime)})
                        else
                            for k2, v2 in pairs(Players) do
                                if tonumber(v2.id) == tonumber(findPAY) then
                                    local data = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier = ?', {v2.identifier})

                                    if data[1] then
                                        local accounts = json.decode(data[1].accounts)
                                        accounts[Config.Coin] = accounts[Config.Coin] + math.floor(amount + khuyenmai)
                                        MySQL.update('UPDATE users SET accounts = ? WHERE identifier = ?', {json.encode(accounts), v2.identifier})
                                        MySQL.insert('INSERT INTO `buzzer_addcoin_history` (refNo, identifier, amount, time) VALUES (?, ?, ?, ?)', {findrefNo, v2.identifier, math.floor(amount + khuyenmai), os.date("%H:%M %d/%m/%Y", epochTime)})
                                    end
                                end
                            end
                        end
                    end
                end
            end
        end
    end) 

    SetTimeout(20000, cronMBBANK)
end

cronMBBANK()
