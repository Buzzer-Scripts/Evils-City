BZ = {}
BZ.__index = BZ

function BZ:Init(name, label, job_slogan, level, owner, ownerName)
    local o = {}
    setmetatable(o, BZ)
    o.gangName = name
    o.gangLabel = label
    o.gangText = job_slogan
    o.gangLevel = level
    o.gangMembers = 0
    o.bossInfo = {
        identifier = owner,
        name = ownerName
    }
    o.members = {}
    o.gangGrade = {}
    o.upgradeUnlock = {}
    o.upgradeRequire = {}
    
    MySQL.Async.fetchAll("SELECT * FROM job_grades WHERE job_name = @job", {
        ["@job"] = o.gangName
    }, function(result)
        for i = 1, #result, 1 do
            o.gangGrade[tonumber(result[i].grade)] = {
                name = result[i].name,
                label = result[i].label,
            }
        end
    end)

    MySQL.Async.fetchAll("SELECT * FROM users WHERE job = @job", {
        ['@job'] = o.gangName
    }, function(result)
        for i = 1, #result, 1 do
            local rePlayer = ESX.GetPlayerFromIdentifier(result[i].identifier)
            local isOnline = false
            if rePlayer then
                isOnline = true
            end

            table.insert(o.members, {
                isOnline = isOnline,
                name = result[i].firstname .. ' ' .. result[i].lastname,
                grade = result[i].job_grade,
                identifier = result[i].identifier
            })
        end
        o.gangMembers = #result
    end)
    return o
end

function BZ:UpdateData(gang)
    self.members = {}
    MySQL.Async.fetchAll("SELECT * FROM users WHERE job = @job", {
        ['@job'] = self.gangName
    }, function(result)
        for i = 1, #result, 1 do 
            local rePlayer = ESX.GetPlayerFromIdentifier(result[i].identifier)
            local isOnline = false
            if rePlayer then
                isOnline = true
            end
            
            table.insert(self.members, {
                isOnline = isOnline,
                name = result[i].firstname .. ' ' .. result[i].lastname,
                grade = result[i].job_grade,
                identifier = result[i].identifier
            })
        end
        self.gangMembers = #result
    end)
end

function BZ:print()
    print(json.encode(self))
end

function BZ:getMember(identifier)
    for k,v in pairs(self.members) do
        if v.identifier == identifier then
            return v
        end
    end
end

function BZ:getRequestList()
    local result = MySQL.Sync.fetchAll('SELECT requested_members FROM buzzer_gangs WHERE name = ?', {self.gangName})
    if result[1] then
        local requestedMembers = json.decode(result[1].requested_members)
        return requestedMembers
    end
end

Gangs = {}

MySQL.ready(function()
    print("SQL TASK")
    Wait(500)
    MySQL.Async.fetchAll("SELECT * FROM buzzer_gangs", {}, function(result)
        for i = 1, #result, 1 do
            Gangs[result[i].name] = BZ:Init(result[i].name, result[i].label, result[i].slogan, result[i].level, result[i].owner, result[i].owner_name)
        end
    end)
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:getGangData", function(source, cb, gangName)
    if gangName then
        if Gangs[gangName] then
            local _source = source
            local xPlayer = ESX.GetPlayerFromId(_source)
            cb(Gangs[gangName], Gangs[gangName]:getMember(xPlayer.getIdentifier()))
        else
            cb(false)
        end
    else
        cb(Gangs)
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:createGang", function(source, cb, gangName, gangLabel, slogan)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    local resultJob = MySQL.Sync.fetchAll('SELECT * FROM jobs WHERE name = ?', {gangName})
    if resultJob[1] then
        cb("Tên gang này đã tồn tại")
    else
        if xPlayer.getMoney() >= Config.CreateGangPrice then 

            MySQL.Async.execute("INSERT INTO jobs (name, label, whitelisted) VALUES (@name, @label, @whitelisted)", {
                ['@name'] = gangName,
                ['@label'] = gangLabel,
                ['@whitelisted'] = 1
            }, function(rowChanged)
                print("JOB CREATED")
            end)

            MySQL.Async.execute("INSERT INTO job_grades (job_name, grade, name, label, salary, skin_male, skin_female) VALUES (@job_name, @grade, @name, @label, @salary, @skin_male, @skin_female)", {
                ['@job_name'] = gangName,
                ['@grade'] = 0,
                ['@name'] = "recruit",
                ['@label'] = "Đàn Em",
                ['@salary'] = 0,
                ['@skin_male'] = "{}",
                ['@skin_female'] = "{}"
            }, function(rowChanged)
                print("GRADE 0 CREATED")
            end)

            MySQL.Async.execute("INSERT INTO job_grades (job_name, grade, name, label, salary, skin_male, skin_female) VALUES (@job_name, @grade, @name, @label, @salary, @skin_male, @skin_female)", {
                ['@job_name'] = gangName,
                ['@grade'] = 1,
                ['@name'] = "lady",
                ['@label'] = "Bóng Hồng",
                ['@salary'] = 0,
                ['@skin_male'] = "{}",
                ['@skin_female'] = "{}"
            }, function(rowChanged)
                print("GRADE 1 CREATED")
            end)

            MySQL.Async.execute("INSERT INTO job_grades (job_name, grade, name, label, salary, skin_male, skin_female) VALUES (@job_name, @grade, @name, @label, @salary, @skin_male, @skin_female)", {
                ['@job_name'] = gangName,
                ['@grade'] = 2,
                ['@name'] = "secretary",
                ['@label'] = "Thư Ký",
                ['@salary'] = 0,
                ['@skin_male'] = "{}",
                ['@skin_female'] = "{}"
            }, function(rowChanged)
                print("GRADE 2 CREATED")
            end)

            MySQL.Async.execute("INSERT INTO job_grades (job_name, grade, name, label, salary, skin_male, skin_female) VALUES (@job_name, @grade, @name, @label, @salary, @skin_male, @skin_female)", {
                ['@job_name'] = gangName,
                ['@grade'] = 3,
                ['@name'] = "manager",
                ['@label'] = "Phó Boss",
                ['@salary'] = 0,
                ['@skin_male'] = "{}",
                ['@skin_female'] = "{}"
            }, function(rowChanged)
                print("GRADE 3 CREATED")
            end)

            MySQL.Async.execute("INSERT INTO job_grades (job_name, grade, name, label, salary, skin_male, skin_female) VALUES (@job_name, @grade, @name, @label, @salary, @skin_male, @skin_female)", {
                ['@job_name'] = gangName,
                ['@grade'] = 4,
                ['@name'] = "boss",
                ['@label'] = "Boss",
                ['@salary'] = 0,
                ['@skin_male'] = "{}",
                ['@skin_female'] = "{}"
            }, function(rowChanged)
                print("GRADE 4 CREATED")
            end)

            MySQL.Async.execute("INSERT INTO buzzer_gangs (name, label, owner, owner_name, slogan) VALUES (@name, @label, @owner, @owner_name, @slogan)", {
                ['@name'] = gangName,
                ['@label'] = gangLabel,
                ['@owner'] = xPlayer.getIdentifier(),
                ['@owner_name'] = xPlayer.getName(),
                ['@slogan'] = slogan,
            })
            
            Gangs[gangName] = BZ:Init(gangName, ganngLabel, slogan, 0, xPlayer.getIdentifier(), xPlayer.getName())
            ESX.RefreshJobs()
            Waut(1000)
            -- TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, ("%s đã được đăng ký, bạn sẽ làm chủ của %s"):format(gangName, gangLabel))
            xPlayer.setJob(gangName, 4)
            xPlayer.removeMoney(Config.CreateGangPrice)
            cb(true)
        else
            cb("Không đủ ~y~" .. Config.CreateGangPrice .. "$~w~ để tạo gang")
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:kickFromGang", function(source, cb, gangName, identifier)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 4) then
            local targetPlayer = ESX.GetPlayerFromIdentifier(identifier)
            if targetPlayer then
                targetPlayer.setJob("unemployed", 0)
            end

            MySQL.Async.execute("UPDATE users SET job = @job, job_grade = @job_grade WHERE identifier = @identifier", {
                ['@job'] = 'unemployed',
                ['@job_grade'] = 0,
                ['@identifier'] = identifier,
            })

            Wait(500)
            Gangs[gangName]:UpdateData()
            Wait(1000)

            cb(Gangs[gangName])
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:leaveGang", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        xPlayer.setJob("unemployed", 0)
        ESX.SavePlayer(xPlayer)
        Wait(500)
        Gangs[gangName]:UpdateData()
        cb("OK")
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:requestList", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 4) then
            local list = Gangs[gangName]:getRequestList()
            for k,v in pairs(list) do
                local rePlayer = ESX.GetPlayerFromIdentifier(k)
                local isOnline = false
                if rePlayer then
                    isOnline = true
                end

                local newStand = {
                    timeRequested = v.timeRequested,
                    name = v.name,
                    isOnline = isOnline
                }
                list[k] = newStand
            end
            cb(list)
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:renameGang", function(source, cb, gangName, newGangLabel)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 4) then
            Gangs[gangName].gangLabel = newGangLabel
            MySQL.Async.execute("UPDATE buzzer_gangs SET label = @label WHERE name = @gangName", {
                ['@label'] = newGangLabel,
                ['@gangName'] = gangName
            })
            cb(Gangs[gangName])
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:editSlogan", function(source, cb, gangName, newSlogan)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 4) then
            Gangs[gangName].gangText = newSlogan
            MySQL.Async.execute("UPDATE buzzer_gangs SET slogan = @slogan WHERE name = @gangName", {
                ['@slogan'] = newSlogan,
                ['@gangName'] = gangName
            })
            cb(Gangs[gangName])
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:getDailyReward", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        local currentDay = os.date("%d/%m/%Y")
        local result = MySQL.Sync.fetchAll('SELECT date FROM buzzer_gangs_daily_reward WHERE date = ?', {currentDay})

        if result[1] then
            cb(true)
        else
            cb(false)
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:receiveDailyReward", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        local level = tostring(Gangs[gangName].gangLevel)
        for k,v in pairs(Config.Level[level].DailyReward) do
            xPlayer.addInventoryItem(v.name, v.amount)
        end

        local currentDay = os.date("%d/%m/%Y")
        MySQL.Async.execute("INSERT INTO buzzer_gangs_daily_reward (identifier, date) VALUES (@identifier, @date)", {
            ['@date'] = currentDay,
            ['@identifier'] = xPlayer.getIdentifier()
        })
        cb("OK")
    end
end)

RegisterNetEvent("buzzer-evilsgang:server:requestToGang")
AddEventHandler("buzzer-evilsgang:server:requestToGang", function(gangName)
    local _source = source
    MySQL.Async.fetchAll("SELECT requested_members FROM buzzer_gangs WHERE name = @gangName", {["@gangName"] = gangName}, function(result)
        if result[1] then
            local requestedMembers = json.decode(result[1].requested_members)
            local xPlayer = ESX.GetPlayerFromId(_source)
            if xPlayer then
                if requestedMembers[xPlayer.getIdentifier()] then
                    if (os.time() - tonumber(requestedMembers[xPlayer.getIdentifier()].timeRequested) > 86400) then
                        requestedMembers[xPlayer.getIdentifier()].timeRequested = os.time()
                    else
                        TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Bạn phải đợi 24h để xin vào gang")
                    end
                else
                    requestedMembers[xPlayer.getIdentifier()] = {
                        timeRequested = os.time(),
                        name = xPlayer.getName()
                    }
                end

                MySQL.Async.execute("UPDATE buzzer_gangs SET requested_members = @requested_members WHERE name = @gangName", {
                    ['@requested_members'] = json.encode(requestedMembers),
                    ['@gangName'] = gangName
                })
            end
        end
    end)
end)


BZ:Init()