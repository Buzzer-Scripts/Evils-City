local ESX = exports['es_extended']:getSharedObject()
local pingMenuOpen = false
local delayPing = false

RegisterCommand('pingjob', function(source)
    openPingMenu()
end)

function openPingMenu()
    pingMenuOpen = not pingMenuOpen
    SendNUIMessage({
        menu = 'ping',
        toggle = pingMenuOpen,
    })
    SetNuiFocus(pingMenuOpen, pingMenuOpen)
end

RegisterNuiCallback('close', function(data, cb)
    if pingMenuOpen then
        openPingMenu()
    end
end)

RegisterNuiCallback('callping', function(data, cb)
    if not delayPing then
        print(data.job)
        cb(true)
        delayPing = true
        Wait(60000)
        delayPing = false
    else
        cb(false)
đ    end
end)