local playerAccpet = {}
local playerOnline = {}

AddEventHandler('playerDropped', function (reason)
    for k, v in pairs(playerOnline) do
        if v == source then
            playerOnline[k] = nil
            break
        end
    end
end)

CreateThread(function()
    while true do
        for k, v in pairs(playerOnline) do

            TriggerClientEvent('dz-antinetwork:client:sync', tonumber(k))
        end

        Wait(Config.TimeChecking)

        CheckingNetWork()
    end
end)

RegisterNetEvent('dz-antinetwork:server:login', function()
    local src = source
    playerOnline[tostring(src)] = 0
end)

RegisterNetEvent('dz-antinetwork:server:checking', function()
    local src = source
    playerAccpet[#playerAccpet+1] = src

end)

function findAllow(src)
    for k, v in pairs(playerAccpet) do
        if v == src then
            return true
        end
    end

    return false
end

function CheckingNetWork()
    for k, v in pairs(playerOnline) do
        local allow = findAllow(tonumber(k))

        if not allow then
            playerOnline[k] = playerOnline[k] + 1

            if playerOnline[k] == Config.CheckAmount then
                if tonumber(k) and GetPlayerName(tonumber(k)) then
                    print(GetPlayerName(tonumber(k)) .. ' | '..Config.KickNotify)
                    DropPlayer(tonumber(k), 'TimeOut')
                    local data = {
                        id = tonumber(k),
                        name = GetPlayerName(tonumber(k))
                    }
                    Logs(data)
                    if Config.DiscordLogs.enable then
                        DiscordLogs(data)
                    end
                    playerOnline[k] = nil
                end
            end
        end
    end

    playerAccpet = {}
end

function DiscordLogs(data)
    local embedData = {
        {
            ['title'] = Config.DiscordLogs.title,
            ['color'] = 16711680,
            ['footer'] = {
                ['text'] = os.date('%c'),
            },
            ['description'] = GetPlayerName(data.id) .. ' | '..Config.KickNotify,
            ['author'] = {
                ['name'] = 'Developed by BuzzerStore | https://discord.gg/wZ5qkeH3HD',
            },
        }
    }

    PerformHttpRequest(Config.DiscordLogs.webhook, function() end, 'POST', json.encode(postData), { ['Content-Type'] = 'application/json' })
end