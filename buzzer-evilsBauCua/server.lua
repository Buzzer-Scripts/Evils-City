ESX = exports['es_extended']:getSharedObject()
local Items = {'ho', 'caMap', 'teGiac', 'soi', 'rua', 'voi'};
local dice = {}
local bet = {
    ho = {},
    caMap = {},
    teGiac = {},
    soi = {},
    rua = {},
    voi = {}
}

RegisterNetEvent('buzzer-evilsBauCua:server:Bet', function(side, amount)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    local money = xPlayer.getAccount('money').money

    if amount <= 0 then
        xPlayer.showNotification('Chưa chọn mức cược !')
        return 
    end

    if money < amount then 
        xPlayer.showNotification('Bạn chưa đặt cược !')
        return 
    end

    if bet[side] then
        
        xPlayer.removeMoney(amount)

        if bet[side][xPlayer.getIdentifier()] then
            bet[side][xPlayer.getIdentifier()] += amount
        else
            bet[side][xPlayer.getIdentifier()] = amount
        end

        TriggerClientEvent('buzzer-evilsBauCua:client:refreshBet', -1)
    end
end)

RegisterNetEvent('buzzer-evilsBauCua:server:resetBet', function()
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)

    for k, v in pairs(bet) do
        for k2, v2 in pairs(bet[k]) do
            if k2 == xPlayer.getIdentifier() then
                xPlayer.addMoney(bet[k][k2])
                bet[k][k2] = 0
            end
        end
    end

    TriggerClientEvent('buzzer-evilsBauCua:client:refreshBet', -1)
end)

ESX.RegisterServerCallback('buzzer-evilsBauCua:server:getDice', function(source, cb)
    cb(dice)
end)

ESX.RegisterServerCallback('buzzer-evilsBauCua:server:getBet', function(source, cb)
    cb(bet)
end)

function getWin(key)
    local count = 0
    for _, value in ipairs(dice) do
        if value == key then
            count = count + 1
        end
    end
    return count
end

function newRound()
    dice = {}

    for i = 3,1,-1 do 
        dice[#dice+1] = Items[math.random(1, #Items)]
    end

    function waitBet()
        local timeRemaining = Config.TimeBet

        CreateThread(function()
            while timeRemaining > 0 do
                timeRemaining = timeRemaining - 1
                Wait(1000)
                TriggerClientEvent('buzzer-evilsBauCua:client:setTime', -1, timeRemaining)
            end

            timeRemaining = Config.TimeNewRound * 1000

            MySQL.insert('INSERT INTO `buzzer_baucua` (bet, dice, time) VALUES (?, ?, ?)', {
                json.encode(bet), json.encode(dice), os.time()
            })
            -- trả thưởng --

            for k, v in pairs(bet) do
                for k2, v2 in pairs(bet[k]) do
                    if getWin(k) > 0 then
                        local reward = math.floor(v2 + ((v2 * Config.Reward) * getWin(k)))
                        local xPlayer = ESX.GetPlayerFromIdentifier(k2)

                        if xPlayer then
                            xPlayer.addMoney(reward)
                        else
                            local data = MySQL.Sync.fetchAll('SELECT * FROM users WHERE identifier = ?', {k})
    
                            if data[1] then
                                local accounts = json.decode(data[1].accounts)
                                accounts['money'] = accounts['money'] + math.floor(amount + reward)
                                MySQL.update('UPDATE users SET accounts = ? WHERE identifier = ?', {json.encode(accounts), k})
                            end
                        end
                    end
                end
            end
            -- trả thưởng --
            Wait(timeRemaining)
            TriggerClientEvent('buzzer-evilsBauCua:client:refreshGame', -1)
            Wait(1000)
            newRound()
        end)
    end

    waitBet()
end

newRound()