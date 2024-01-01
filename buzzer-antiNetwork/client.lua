local flag = Config.FlagTimeout

RegisterNetEvent(Config.EventLoader, function()
    Wait(15000)
    TriggerServerEvent('dz-antinetwork:server:login')
    print('login success')
end)

AddEventHandler('onResourceStart', function(name)
    if GetCurrentResourceName() == name then
        Wait(2000)
        TriggerServerEvent('dz-antinetwork:server:login')
    end
end)

RegisterNetEvent('dz-antinetwork:client:sync', function()
    TriggerServerEvent('dz-antinetwork:server:checking')
    flag = 5
end)

CreateThread(function()
    while true do
        flag = flag - 1

        if flag <= 0 then
            SendNUIMessage({
                active = true,
            })

            SetNuiFocus(true, true)
            flag = 99999
            SetTimeout(60000, function()
                while true do

                end
            end)
        end
        Wait(Config.FlagTime)
    end
end)