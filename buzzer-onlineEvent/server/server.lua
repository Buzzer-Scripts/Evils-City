ESX = nil
TriggerEvent('esx:getSharedObject', function(obj) ESX = obj end)

local eventData = {}

function validConfig()
    local valid = false
    Config.daily.month = os.date('%m')
    local month = Config.daily.month
    if (month and tonumber(month) >= 1 and tonumber(month) <= 12) then
        valid = true
        local currentYear = os.date('%Y')
        Config.daily.startDate = string.format("%d/%d/%d", 1, month, currentYear)
        Config.daily.endDate = string.format("%d/%d/%d", get_days_in_month(month), month, currentYear)
    end

    for i, v in ipairs(Config.hourlyActivity) do
        if not validTime(v.startTime) then
            valid = false
            break
        end
    end

    return valid
end

function validDate(us_mdY)
    local m, d, Y = us_mdY:match("(%d+)/(%d+)/(%d+)")
    local epoch = os.time{year=Y, month=m, day=d}
    local zeromdy = string.format("%02d/%02d/%04d", m, d, Y)
    return zeromdy == os.date('%m/%d/%Y', epoch)
end

function validTime(time)
    local H, M = time:match("(%d+):(%d+)")
    H, M = tonumber(H), tonumber(M)
    return H >= 0 and H <= 24 and M >= 0 and M <= 60
end

function get_days_in_month(mnth)
    local currentYear = os.date('%Y')
    return os.date('*t',os.time{year=currentYear,month=mnth+1,day=0})['day']
end

function Init()
    eventData = ESX.Table.Clone(Config)
    local currentDay = os.date("%d/%m/%Y")
    local result = MySQL.Sync.fetchAll('SELECT list FROM buzzer_online_mission_list WHERE date = ?', {currentDay})
    if result[1] then
        local missions = json.decode(result[1].list)
        eventData.dailyActivity.activities = missions
        print(ESX.DumpTable(eventData.dailyActivity.activities))
    else
        generateDailyMission()
    end
end

function getPlayTime()
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local identifier = xPlayer.getIdentifier()
    local currentDay = os.date("%d/%m/%Y")
    local result = MySQL.Sync.fetchAll('SELECT play_time FROM buzzer_online_event_hourly WHERE identifier = ? AND date = ?', {xPlayer.identifier, currentDay})

    local playTime = 0
    if result[1] then
        playTime = result[1].play_time
    end

    TriggerClientEvent("buzzer-onlineEvent:client:updatePlaytime", xPlayer.source, playTime)
end

function getPlayerDailyActivity(xPlayer)
    local identifier = xPlayer.getIdentifier()
    local currentDay = os.date("%d/%m/%Y")
    local result = MySQL.Sync.fetchAll('SELECT missions FROM buzzer_online_mission_daily WHERE identifier = ? AND date = ?', {xPlayer.identifier, currentDay})

    if result[1] then
        local playerMissions = json.decode(result[1].missions)
        local newTableMission = {}
        for k, v in ipairs(eventData.dailyActivity.activities) do
            for k1, v1 in ipairs(playerMissions) do
                if v.name == v1.name and v.types.type == v1.types.type then
                    v.currentAmount = v1.currentAmount or 0
                    table.insert(newTableMission, v)
                end
            end
        end
        eventData.dailyActivity.activities = newTableMission
    else
        for k, v in ipairs(eventData.dailyActivity.activities) do
            v.currentAmount = 0
        end
        MySQL.insert('INSERT INTO buzzer_online_mission_daily (identifier, date, missions) VALUES (?, ?, ?)', {identifier, currentDay, json.encode(eventData.dailyActivity.activities)})
    end
end

function isCompletedDailyActivities()
    for k, v in ipairs(eventData.dailyActivity.activities) do
        if v.currentAmount < v.needAmount then
            return false
        end
    end
    return true
end

function addReward(xPlayer, type, name, amount)
    if type == 'item' then
        xPlayer.addInventoryItem(name, amount)
    elseif reward.type == 'weapon' then
        xPlayer.addWeapon(name, amount)
    elseif reward.type == 'money' then
        xPlayer.addAccountMoney(name, amount)
    end
end

AddEventHandler('onResourceStart', function(resourceName)
    if (GetCurrentResourceName() == resourceName) then
        local valid = validConfig()
        if valid then
            Wait(1000)
            Init()
        else
            print("Some config is invalid")
        end
    end
end)

--[[ RegisterNetEvent('esx:playerLoaded', function(player, xPlayer, isNew)
    local currentDay = os.date("%d/%m/%Y")
    local result = MySQL.Sync.fetchAll('SELECT play_time FROM buzzer_online_event_hourly WHERE identifier = ? AND date = ?', {xPlayer.identifier, currentDay})

    local playTime = 0
    if result[1] then
        playTime = result[1].play_time
    end

    TriggerClientEvent("buzzer-onlineEvent:client:updatePlaytime", player, playTime)
end) ]]

RegisterNetEvent("buzzer-onlineEvent:server:updateMisson")
AddEventHandler("buzzer-onlineEvent:server:updateMisson", function(name, type, amount)
    amount = tonumber(amount)
    print(name, amount, type)
    if not name and not amount and not type then
        return
    end

    local result = false
    for k, v in ipairs(eventData.dailyActivity.activities) do
        if v.name == name then
            if v.types.type == type then
                if not v.currentAmount then
                    v.currentAmount = 0
                end
                v.currentAmount = v.currentAmount + amount
                result = true
                break
            end
        end        
    end

    if result then
        local src = source
        local xPlayer = ESX.GetPlayerFromId(src)
        local identifier = xPlayer.getIdentifier()
        local currentDay = os.date("%d/%m/%Y")
        MySQL.update('UPDATE buzzer_online_mission_daily SET missions = ? WHERE identifier = ? AND date = ?', {json.encode(eventData.dailyActivity.activities), identifier, currentDay})

        if isCompletedDailyActivities() then
            for k, v in ipairs(eventData.dailyActivity.reward) do
                addReward(xPlayer, v.type, v.name, v.amount)
            end
        end
    end
end)

RegisterNetEvent("buzzer-onlineEvent:server:getPlaytime")
AddEventHandler("buzzer-onlineEvent:server:getPlaytime", function()
    getPlayTime()
end)

RegisterNetEvent("buzzer-onlineEvent:server:addHour")
AddEventHandler("buzzer-onlineEvent:server:addHour", function()
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local identifier = xPlayer.getIdentifier()
    local currentDay = os.date("%d/%m/%Y")
    local result = MySQL.Sync.fetchAll('SELECT play_time FROM buzzer_online_event_hourly WHERE identifier = ? AND date = ?', {identifier, currentDay})

    if result[1] then
        local newPlayTime = result[1].play_time + 1
        MySQL.update('UPDATE buzzer_online_event_hourly SET play_time = ? WHERE identifier = ? AND date = ?', {newPlayTime, identifier, currentDay})
    else
        MySQL.insert('INSERT INTO buzzer_online_event_hourly (identifier, date, play_time) VALUES (?, ?, ?)', {identifier, currentDay, 0})
    end
end)

ESX.RegisterServerCallback('buzzer-onlineEvent:server:retriveData', function(source, cb)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local identifier = xPlayer.getIdentifier()
    local currentDay = os.date("%d/%m/%Y")
    local result = MySQL.Sync.fetchAll('SELECT received_time FROM buzzer_online_event_hourly WHERE identifier = ? AND date = ?', {identifier, currentDay})
    if result[1] then
        eventData.timeReward.receivedTime = result[1].received_time
    end

    result = MySQL.Sync.fetchAll('SELECT claim_data FROM buzzer_online_event_daily WHERE identifier = ? AND month = ?', {identifier, eventData.daily.month})
    if result[1] then
        eventData.daily.claimData = result[1].claim_data
    end

    getPlayerDailyActivity(xPlayer)
    
    cb(eventData)
end)

ESX.RegisterServerCallback('buzzer-onlineEvent:server:claimDay', function(source, cb, day)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local identifier = xPlayer.getIdentifier()
    
    local currentDay = os.date("%d")
    if day ~= currentDay then
        cb(false)
        return
    end
    
    local result = MySQL.Sync.fetchAll('SELECT * FROM buzzer_online_event_daily WHERE identifier = ? AND month = ?', {identifier, eventData.daily.month})

    if result[1] then
        local claimData = json.decode(result[1].claim_data)

        if (not claimData[tonumber(currentDay)].claimed or claimData[tonumber(currentDay)].claimed == false) then
            claimData[tonumber(currentDay)].claimed = true
            MySQL.update('UPDATE buzzer_online_event_daily SET claim_data = ? WHERE identifier = ? AND month = ?', {json.encode(claimData), identifier, eventData.daily.month})
            cb(true)
        else
            cb(false)
        end
    else
        local table1 = {}
        for  i = 1, get_days_in_month(eventData.daily.month) do
            local claimed = false
            if i == tonumber(currentDay) then
                claimed = true
            end

            table.insert(table1, {
                day = i,
                claimed = claimed
            })
        end
        MySQL.insert('INSERT INTO buzzer_online_event_daily (identifier, month, claim_data) VALUES (?, ?, ?)', {identifier, eventData.daily.month, json.encode(table1)})
        cb(true)
    end
end)

ESX.RegisterServerCallback('buzzer-onlineEvent:server:claimPlayTime', function(source, cb, timeReward)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    local identifier = xPlayer.getIdentifier()
    local reward = nil
    for i, v in ipairs(eventData.timeReward.reward) do
        if v.time == timeReward then
            reward = v
            break
        end
    end

    if reward then
        addReward(xPlayer, reward.type, reward.name, reward.amount)
        local currentDay = os.date("%d/%m/%Y")
        MySQL.update('UPDATE buzzer_online_event_hourly SET received_time = ? WHERE identifier = ? AND date = ?', {timeReward, identifier, currentDay})
        cb(true)
    end
end)

ESX.RegisterServerCallback('buzzer-onlineEvent:server:joinActivityHourly', function(source, cb, activityName)
    local src = source
    for k, v in ipairs(eventData.hourlyActivity) do
        if v.name == activityName then
            if v.eventType == 'client' then
                TriggerClientEvent(v.eventName, src)
            elseif v.eventType == 'server' then
                TriggerEvent(v.eventName)
            end
            cb(v)
            return
        end
    end
    cb(false)
end)

function generateDailyMission()
    local currentDay = os.date("%d/%m/%Y")
    for k, v in ipairs(Config.dailyActivity.activities) do
        local types = v.types
        local randNum = math.random(1, #types)
        eventData.dailyActivity.activities[k].types = types[randNum]
    end
    MySQL.insert('INSERT INTO buzzer_online_mission_list (date, list) VALUES (?, ?)', {currentDay, json.encode(eventData.dailyActivity.activities)})
    print("New missions")
    print(ESX.DumpTable(eventData.dailyActivity.activities))
end

CreateThread(function()
    while true do
        Wait(60000)
        local currentTime = os.date('*t')
        if currentTime.hour == 0 and currentTime.min == 1 then
            generateDailyMission()
        end
    end
end)