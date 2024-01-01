local toggle = false

RegisterCommand('casino', function()
    toggle()
end)

function toggle()
    toggle = not toggle

    SendNUIMessage({
        action = 'toggle',
        status = toggle
    })

    SetNuiFocus(toggle, toggle)
end

RegisterNuiCallback('select', function(data, cb)
    if data then
        ExecuteCommand(data.select)
    end
end)