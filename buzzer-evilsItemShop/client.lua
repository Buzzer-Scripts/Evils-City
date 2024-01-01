ESX = exports['es_extended']:getSharedObject()

RegisterNetEvent('buzzer-evilsItemShop:client:open', function()
    ESX.TriggerServerCallback('buzzer-evilsItemShop:server:getItemData', function(Items, time) 
        SendNUIMessage({
            action = 'open',
            dataItem = {
                ecoin = createInfoItem(Config.ItemECOIN, Items),
                weekly = createInfoItem(Config.ItemWEEKLY[time], Items),
                normal = createInfoItem(Config.ItemNORMAL, Items),
            },
        })

        UpdateInfo()
        SetNuiFocus(true, true)
    end)
end)

function UpdateInfo()
    ESX.TriggerServerCallback('buzzer-evilsItemShop:server:GetInfo', function(data) 
        SendNUIMessage({
            action = 'update',
            info = data
        })
    end)
end

RegisterNuiCallback('exit', function()
    SendNUIMessage({
        action = 'close'
    })
    SetNuiFocus(false, false)
end)

RegisterNuiCallback('buyAction', function(data, call)
    ESX.TriggerServerCallback('buzzer-evilsItemShop:server:buyItems', function(status) 
        UpdateInfo()
        call(status)
    end, data.itemsBuy, data.typeShop)
end)

function createInfoItem(itemlist, dataObject)
    local newitem = {}

    for k, v in pairs(itemlist) do
        local data = dataObject[v.name]
        v.label = data.label
        v.weight = data.weight / 1000

        table.insert(newitem, v)
    end

    return newitem
end