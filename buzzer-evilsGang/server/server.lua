BZ = {}
BZ.__index = BZ

function BZ:Init(name, label, job_slogan, level, owner, ownerName, inv_pos, garage_pos, clothes_pos)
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
    o.inventoryPos = inv_pos
    o.notifications = {}
    o.garagePos = garage_pos
    o.clothesPos = clothes_pos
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

    MySQL.Async.fetchAll("SELECT * FROM users WHERE job2 = @job", {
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
                grade = result[i].job2_grade,
                identifier = result[i].identifier
            })
        end
        o.gangMembers = #result
    end)
    return o
end

function BZ:UpdateData(gang)
    self.members = {}
    MySQL.Async.fetchAll("SELECT * FROM users WHERE job2 = @job", {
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
                grade = result[i].job2_grade,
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

function BZ:AddMember(xPlayer)
    table.insert(self.members, {
        isOnline = true,
        name = GetPlayerName(xPlayer.source),
        grade = xPlayer.job2.grade,
        identifier = xPlayer.identifier
    })
end

function BZ:RemoveMember(identifier)
    for i = 1, #self.members, 1 do 
        if self.members[i].identifier == identifier then 
            table.remove(self.members, i)
            break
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

function BZ:getLogs()
    local result = MySQL.Sync.fetchAll('SELECT date, log, type FROM buzzer_gangs_logs WHERE gang = ? ORDER BY DATE DESC', {self.gangName})
    return result or {}
end

function BZ:UpdateInventoryPos(coords)
    self.inventoryPos = coords
    MySQL.Async.execute("UPDATE buzzer_gangs SET inventory_position = @inventory_pos WHERE name = @name", {
        ['@name'] = self.gangName,
        ['@inventory_pos'] = json.encode(coords)
    })
end

function BZ:UpdateGaragePos(coords)
    self.garagePosition = coords
    MySQL.Async.execute("UPDATE buzzer_gangs SET garage_position = @garage_position WHERE name = @name", {
        ['@name'] = self.gangName,
        ['@garage_position'] = json.encode(coords)
    })
end

function BZ:UpdateClothesPos(coords)
    self.clothesPosition = coords
    MySQL.Async.execute("UPDATE buzzer_gangs SET clothes_position = @clothes_position WHERE name = @name", {
        ['@name'] = self.gangName,
        ['@clothes_position'] = json.encode(coords)
    })
end

function BZ:SyncData()
    local xPlayers = ESX.GetPlayers()
	local count = 0
	for k, v in pairs(xPlayers) do
		local xPlayer = ESX.GetPlayerFromId(v)

		if xPlayer and xPlayer.job2.name == self.gangName then
            TriggerClientEvent('buzzer-evilsgang:client:syncData', xPlayer.source, self)
		end
	end
end

function BZ:SetNotification(type, isNew)
    for k,v in pairs(self.members) do
        if self.notifications[v.identifier] then
            if type == 'log' then
                self.notifications[v.identifier].new_logs = isNew
            elseif type == 'request' then
                self.notifications[v.identifier].new_request = isNew
            end
        else
            self.notifications[v.identifier] = {
                new_logs = true,
                new_request = true
            }
        end
    end

    --[[ local result = MySQL.Sync.fetchAll('SELECT new_logs, new_request FROM buzzer_gangs_notification WHERE identifier = ? AND gang = @gang', {identifier, self.gangName})
    if result[1] then
        local newLogs = result[1].new_logs
        local newRequest = result[1].new_request

        if type == 'log' then
            newLogs = isNew
        elseif type == 'request' then
            newRequest = isNew
        end
        
        MySQL.Async.execute("UPDATE buzzer_gangs_notification SET new_logs = @new_logs, new_request = @new_request WHERE identifier = @identifier AND gang = @gang", {
            ['@new_logs'] = newLogs,
            ['@new_request'] = newRequest,
            ['@identifier'] = identifier,
            ['@gang'] = self.gangName,
        })
    else
        MySQL.Async.execute("INSERT INTO buzzer_gangs_notification (identifier, gang, new_logs, new_request) VALUES (@identifier, @gang, @new_logs, @new_request)", {
            ['@identifier'] = identifier,
            ['@gang'] = self.gangName,
            ['@new_logs'] = 1
            ['@new_request'] = 1
        })
    end ]]
end

function BZ:UpdateMemberStatus(playerId, identifier, status)
    for k, v in pairs(self.members) do 
        if identifier and v.identifier == identifier then 
            self.members[k].isOnline = status
            self.members[k].id = playerId
            break
        elseif v.id and v.id == playerId and not status then
            self.members[k].isOnline = status
            self.members[k].id = nil
        end
    end
end

Gangs = {}

MySQL.ready(function()
    print("SQL TASK")
    Wait(500)
    MySQL.Async.fetchAll("SELECT * FROM buzzer_gangs WHERE delete_time IS NULL", {}, function(result)
        for i = 1, #result, 1 do
            Gangs[result[i].name] = BZ:Init(result[i].name, result[i].label, result[i].slogan, result[i].level, result[i].owner, result[i].owner_name, json.decode(result[i].inventory_position), json.decode(result[i].garage_position), json.decode(result[i].clothes_position))
        end
    end)
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:getGangData", function(source, cb, gangName)
    if Gangs[gangName] then
        local _source = source
        local xPlayer = ESX.GetPlayerFromId(_source)
        cb(Gangs[gangName], Gangs[gangName]:getMember(xPlayer.getIdentifier()))
    else
        cb(false, Gangs)
    end
end)

function getRequestList(list)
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
    return list
end

AddEventHandler("esx:playerLoaded", function(playerId, xPlayer)
    local jobName = xPlayer.job2.name
    if Gangs[jobName] then
        Gangs[jobName]:UpdateMemberStatus(playerId, xPlayer.getIdentifier(), true)
    end
end)

AddEventHandler('esx:playerDropped', function(playerId)
    if Gangs[jobName] then
        Gangs[jobName]:UpdateMemberStatus(playerId, nil, false)
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:logs", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            cb(Gangs[gangName]:getLogs())
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:approveToGang", function(source, cb, gangName, identifier)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            local list = Gangs[gangName]:getRequestList()
            local rePlayer = ESX.GetPlayerFromIdentifier(identifier)
            if rePlayer then
                rePlayer.setJob2(gangName, 0)
                rePlayer.showNotification("Bạn đã được duyệt vào gang " .. Gangs[gangName].gangLabel)
            end

            MySQL.Async.execute("UPDATE users SET job2 = @job, job2_grade = @job_grade WHERE identifier = @identifier", {
                ['@job'] = gangName,
                ['@job_grade'] = 0,
                ['@identifier'] = identifier,
            })

            Wait(500)

            list[identifier] = nil

            MySQL.Async.execute("UPDATE buzzer_gangs SET requested_members = @requested_members WHERE name = @gangName", {
                ['@requested_members'] = json.encode(list),
                ['@gangName'] = gangName
            })

            cb(getRequestList(list))
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:rejectJoinGang", function(source, cb, gangName, identifier)
local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            local list = Gangs[gangName]:getRequestList()

            list[identifier] = nil

            MySQL.Async.execute("UPDATE buzzer_gangs SET requested_members = @requested_members WHERE name = @gangName", {
                ['@requested_members'] = json.encode(list),
                ['@gangName'] = gangName
            })

            cb(getRequestList(list))
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:createGang", function(source, cb, gangName, gangLabel, slogan)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)
    local result = MySQL.Sync.fetchAll('SELECT datetime FROM buzzer_gangs_logs_members WHERE identifier = ? AND type = ? ORDER BY datetime DESC', {xPlayer.getIdentifier(), 'delete'})
    local allow = false
    if result[1] then
        if (os.time() - result[1].datetime > 86400) then
            allow = true
        else
            TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Bạn phải đợi 24h để tạo gang")
        end
    else
        allow = true
    end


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

            MySQL.Async.execute("INSERT INTO buzzer_gangs (name, label, owner, owner_name, slogan, create_time) VALUES (@name, @label, @owner, @owner_name, @slogan, @create_time)", {
                ['@name'] = gangName,
                ['@label'] = gangLabel,
                ['@owner'] = xPlayer.getIdentifier(),
                ['@owner_name'] = xPlayer.getName(),
                ['@slogan'] = slogan,
                ['@create_time'] = os.time(),
            })
            Wait(3000)
            Gangs[gangName] = BZ:Init(gangName, gangLabel, slogan, 1, xPlayer.getIdentifier(), xPlayer.getName())
            ESX.RefreshJobs()
            Wait(2000)
            xPlayer.setJob2(gangName, 4)
            xPlayer.removeMoney(Config.CreateGangPrice)

            MySQL.Async.execute("UPDATE users SET job2 = @job, job2_grade = @job_grade WHERE identifier = @identifier", {
                ['@job'] = gangName,
                ['@job_grade'] = 4,
                ['@identifier'] = xPlayer.getIdentifier(),
            })
            cb(true)
        else
            ESX.ShowNotification("Không đủ ~y~" .. Config.CreateGangPrice .. "$~w~ để tạo gang")
            cb("Không đủ ~y~" .. Config.CreateGangPrice .. "$~w~ để tạo gang")
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:kickFromGang", function(source, cb, gangName, identifier)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            local targetPlayer = ESX.GetPlayerFromIdentifier(identifier)
            if targetPlayer then
                targetPlayer.setJob2("unemployed", 0)
                TriggerClientEvent('buzzer-evilsgang:client:syncData', targetPlayer.source, false)
            end

            MySQL.Async.execute("UPDATE users SET job2 = @job, job2_grade = @job_grade WHERE identifier = @identifier", {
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
        xPlayer.setJob2("unemployed", 0)
        
        MySQL.Async.execute("UPDATE users SET job2 = @job, job2_grade = @job_grade WHERE identifier = @identifier", {
            ['@job'] = 'unemployed',
            ['@job_grade'] = 0,
            ['@identifier'] = xPlayer.getIdentifier(),
        })

        Wait(500)
        Gangs[gangName]:UpdateData()

        MySQL.Async.execute("INSERT INTO buzzer_gangs_logs_members (identifier, datetime, type, last_gang) VALUES (@identifier, @datetime, @type, @last_gang)", {
            ['@identifier'] = xPlayer.getIdentifier(),
            ['@datetime'] = os.time(),
            ['@type'] = 'leave',
            ['@last_gang'] = gangName,
        })

        TriggerClientEvent('buzzer-evilsgang:client:syncData', xPlayer.source, false)

        cb("OK")
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:requestList", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            local list = Gangs[gangName]:getRequestList()
            
            cb(getRequestList(list))
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:renameGang", function(source, cb, gangName, newGangLabel)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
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
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            Gangs[gangName].gangText = newSlogan
            MySQL.Async.execute("UPDATE buzzer_gangs SET slogan = @slogan WHERE name = @gangName", {
                ['@slogan'] = newSlogan,
                ['@gangName'] = gangName
            })
            cb(Gangs[gangName])
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:setGrade", function(source, cb, gangName, members, grade)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)
    grade = tonumber(grade)
    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            if (grade > 3) then
                TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Bạn không thể bổ nhiệm cho chức vụ Boss")
            else
                for k,v in pairs(members) do
                    if (v == Gangs[gangName].bossInfo.identifier) then
                        TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Không thể bổ nhiệm chức vụ cho chủ gang")
                    elseif (v == xPlayer.getIdentifier()) then
                        TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Không thể bổ nhiệm cho chính bạn")
                    elseif (Gangs[gangName]:getMember(v).grade > Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade) then
                        TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Không thể bổ nhiệm cho người có chức vụ cao hơn bạn")
                    else
                        local targetPlayer = ESX.GetPlayerFromIdentifier(v)
                        if targetPlayer then
                            targetPlayer.setJob2(gangName, grade)
                            targetPlayer.showNotification("Chúc mừng. Bạn đã được lên chức trong gang " .. Gangs[gangName].gangLabel)
                        end

                        MySQL.Async.execute("UPDATE users SET job2_grade = @job_grade WHERE identifier = @identifier", {
                            ['@job_grade'] = grade,
                            ['@identifier'] = v,
                        })
                        TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Đã bổ nhiệm cho " .. Gangs[gangName]:getMember(v).name)
                    end
                end
            end
            
            Wait(500)
            Gangs[gangName]:UpdateData()
            Wait(500)

            cb(Gangs[gangName])
        end
    end
end)


ESX.RegisterServerCallback("buzzer-evilsgang:callback:getDailyReward", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        local currentDay = os.date("%d/%m/%Y")
        local result = MySQL.Sync.fetchAll('SELECT date FROM buzzer_gangs_daily_reward WHERE date = ? AND identifier = ?', {currentDay, xPlayer.getIdentifier()})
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

ESX.RegisterServerCallback("buzzer-evilsgang:callback:upgradeGang", function(source, cb, gangName, members, grade)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)
    
    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            local level = tostring(Gangs[gangName].gangLevel)
            local full = true
            for k,v in pairs(Config.Level[level].UpgradeItem) do
                local xAmount = xPlayer.getInventoryItem(v.name).count
                if xAmount < tonumber(v.amount) then
                    full = false
                    break
                end
            end

            -- full = true
            if full then
                for k,v in pairs(Config.Level[level].UpgradeItem) do
                    xPlayer.removeInventoryItem(v.name, v.amount)
                end

                for k,v in pairs(Gangs[gangName].members) do
                    local targetPlayer = ESX.GetPlayerFromIdentifier(v.identifier)
                    if targetPlayer then
                        for k,v in pairs(Config.Level[level].UpgradeReward) do
                            targetPlayer.addInventoryItem(v.name, v.amount)
                        end
                    else
                        local result = MySQL.Sync.fetchAll('SELECT inventory FROM users WHERE identifier = ?', {v.identifier})
                        if (result[1]) then
                            inventory = result[1]
                            for k,v in pairs(Config.Level[level].UpgradeReward) do
                                if inventory[v.name] then
                                    inventory[v.name] = inventory[v.name] + v.amount
                                else
                                    inventory[v.name] = v.amount
                                end
                            end

                            MySQL.Async.execute("UPDATE users SET inventory = @inventory WHERE identifier = @identifier", {
                                ['@inventory'] = inventory,
                                ['@identifier'] = identifier
                            })
                        end
                    end
                    
                end

                Wait(500)
                Gangs[gangName].gangLevel = Gangs[gangName].gangLevel + 1;
                MySQL.Async.execute("UPDATE buzzer_gangs SET level = @level WHERE name = @gangName", {
                    ['@level'] = Gangs[gangName].gangLevel,
                    ['@gangName'] = gangName
                })
                TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Thành công. Gang của bạn đã nâng lên cấp " .. Gangs[gangName].gangLevel)
                cb(Gangs[gangName])
            else
                TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Thiếu nguyên liệu để nâng cấp")
            end
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:deleteGang", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)
    
    if Gangs[gangName] then
        if (Gangs[gangName].bossInfo.identifier == xPlayer.getIdentifier()) then
            for k,v in pairs(Gangs[gangName].members) do
                local targetPlayer = ESX.GetPlayerFromIdentifier(v.identifier)
                if targetPlayer then
                    targetPlayer.setJob2('unemployed', 0)
                    TriggerClientEvent('buzzer-evilsgang:client:syncData', targetPlayer.source, false)
                    targetPlayer.showNotification('Gang ' .. Gangs[gangName].gangLabel .. ' đã bị xóa')
                end

                MySQL.Async.execute("UPDATE users SET job2 = @job, job2_grade = @job_grade WHERE identifier = @identifier", {
                    ['@job'] = 'unemployed',
                    ['@job_grade'] = 0,
                    ['@identifier'] = v.identifier,
                })
            end
            MySQL.Async.execute("UPDATE buzzer_gangs SET delete_time = @delete_time WHERE name = @name", {
                ['@delete_time'] = os.time(),
                ['@name'] = gangName,
            })
            MySQL.Async.execute('DELETE FROM jobs WHERE name = ?', {gangName})
            MySQL.Async.execute('DELETE FROM job_grades WHERE job_name = ?', {gangName})
            Wait(1000)
            ESX.RefreshJobs()

            Gangs[gangName] = nil
            TriggerClientEvent('buzzer-evilsgang:client:syncData', _source, false)

            MySQL.Async.execute("INSERT INTO buzzer_gangs_logs_members (identifier, datetime, type, last_gang) VALUES (@identifier, @datetime, @type, @last_gang)", {
                ['@identifier'] = xPlayer.getIdentifier(),
                ['@datetime'] = os.time(),
                ['@type'] = 'delete',
                ['@last_gang'] = gangName,
            })


            cb(true)
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:requestToGang", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    local result = MySQL.Sync.fetchAll('SELECT datetime FROM buzzer_gangs_logs_members WHERE identifier = ? AND type = ? ORDER BY datetime DESC', {xPlayer.getIdentifier(), 'leave'})
    local allow = false
    if result[1] then
        if (os.time() - result[1].datetime > 86400) then
            allow = true
        else
            TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Bạn phải đợi 24h để xin vào gang")
        end
    else
        allow = true
    end


    if allow then
        MySQL.Async.fetchAll("SELECT requested_members FROM buzzer_gangs WHERE name = @gangName", {["@gangName"] = gangName}, function(result)
            if result[1] then
                local requestedMembers = json.decode(result[1].requested_members)
                if xPlayer then
                    if requestedMembers[xPlayer.getIdentifier()] then
                        if (os.time() - tonumber(requestedMembers[xPlayer.getIdentifier()].timeRequested) > 86400) then
                            requestedMembers[xPlayer.getIdentifier()].timeRequested = os.time()
                            TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Bạn đã xin vào gang " .. Gangs[gangName].gangLabel)
                            Gangs[gangName]:SetNotification('request', true)
                            cb(true)
                        else
                            TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Bạn phải đợi 24h để xin vào gang")
                        end
                    else
                        requestedMembers[xPlayer.getIdentifier()] = {
                            timeRequested = os.time(),
                            name = xPlayer.getName()
                        }
                        TriggerClientEvent("buzzer-evilsgang:client:showNotify", _source, "Bạn đã xin vào gang " .. Gangs[gangName].gangLabel)
                        Gangs[gangName]:SetNotification('request', true)
                        cb(true)
                    end

                    MySQL.Async.execute("UPDATE buzzer_gangs SET requested_members = @requested_members WHERE name = @gangName", {
                        ['@requested_members'] = json.encode(requestedMembers),
                        ['@gangName'] = gangName
                    })
                end
            end
        end)
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:getRequestsApplication", function(source, cb, gangName)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            local list = Gangs[gangName]:getRequestList()
            local count = 0
            for k,v in pairs(list) do
                count = count + 1
            end
            cb(count)
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:setGaragePos", function(source, cb, gangName, coords)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            Gangs[gangName]:UpdateGaragePos(coords)
            Gangs[gangName]:SyncData()
            TriggerEvent("buzzer-evilsgang:server:recordLog", gangName, "garage", xPlayer.getName() .. " da dat vi tri garage moi")
            cb(true)
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:setInventoryPos", function(source, cb, gangName, coords)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            Gangs[gangName]:UpdateInventoryPos(coords)
            Gangs[gangName]:SyncData()
            TriggerEvent("buzzer-evilsgang:server:recordLog", gangName, "inventory", xPlayer.getName() .. " da dat vi tri kho do moi")
            cb(true)
        end
    end
end)

ESX.RegisterServerCallback("buzzer-evilsgang:callback:setClothesPos", function(source, cb, gangName, coords)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)

    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            Gangs[gangName]:UpdateClothesPos(coords)
            Gangs[gangName]:SyncData()
            TriggerEvent("buzzer-evilsgang:server:recordLog", gangName, "clothes", xPlayer.getName() .. " da dat vi tri kho quan ao moi")
            cb(true)
        end
    end
end)

RegisterNetEvent("buzzer-evilsgang:server:changeInventoryPos")
AddEventHandler("buzzer-evilsgang:server:changeInventoryPos", function(gangName, coords)
    local _source = source
    local xPlayer = ESX.GetPlayerFromId(_source)
    
    if Gangs[gangName] then
        if (Gangs[gangName]:getMember(xPlayer.getIdentifier()).grade >= 3) then
            Gangs[gangName]:UpdateInventoryPos(coords)
            Gangs[gangName]:SyncData()
        end
    end
end)

RegisterNetEvent("buzzer-evilsgang:server:recordLog")
AddEventHandler("buzzer-evilsgang:server:recordLog", function(gangName, type, text)
    local _source = source
    gangName = string.match(gangName, "gang_(.*)")
    if Gangs[gangName] then
        local date = os.time()
        MySQL.Async.execute("INSERT INTO buzzer_gangs_logs(gang, date, log, type) VALUES (@gang, @date, @log, @type)", {
            ['@gang'] = gangName,
            ['@date'] = date,
            ['@log'] = text,
            ['@type'] = type
        })
        Gangs[gangName]:SetNotification('log', true)
    end
end)

RegisterNetEvent("buzzer-evilsgang:server:readNotification")
AddEventHandler("buzzer-evilsgang:server:readNotification", function(gangName, type)
    if Gangs[gangName] then
        Gangs[gangName]:SetNotification(type, false)
    end
end)

AddEventHandler("esx:setJob2", function(playerId, job, lastJob)
    local xPlayer = ESX.GetPlayerFromId(playerId)
    if Gangs[lastJob.name] then 
        Gangs[lastJob.name]:RemoveMember(xPlayer.identifier)
        Gangs[lastJob.name].gangMembers = Gangs[lastJob.name].gangMembers - 1
        Gangs[lastJob.name]:SyncData()
    end
    if Gangs[job.name] then 
        Gangs[job.name]:AddMember(xPlayer)
        Gangs[job.name].gangMembers = Gangs[job.name].gangMembers + 1
    end
end)

BZ:Init()