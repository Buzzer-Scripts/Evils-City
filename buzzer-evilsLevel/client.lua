local ESX = exports['es_extended']:getSharedObject()
local myExp = 0
local open = false
local spam = false
local Exp = {
    0,
	800, 2100, 3800, 6100, 9500,
	12500, 16000, 19800, 24000, 28500,
	33400, 38700, 44200, 50200, 56400, 
	63000, 69900, 77100, 84700, 92500,
    100700, 109200, 118000, 127100, 136500, 
	146200,	156200, 166500, 177100, 188000, 
	199200, 210700, 222400, 234500, 246800, 
	259400, 272300, 285500, 299000, 312700, 
	326800, 341000, 355600, 370500, 385600, 
	401000, 416600, 432600, 448800, 465200, 
	482000, 499000, 516300, 533800, 551600,
	569600, 588000, 606500, 625400, 644500, 
	663800, 683400, 703300, 723400, 743800, 
	764500, 785400, 806500, 827900, 849600, 
	871500, 893600, 916000, 938700, 961600, 
	984700, 1008100, 1031800, 1055700, 1079800, 
	1104200, 1128800, 1153700, 1178800, 1204200, 
	1229800, 1255600, 1281700, 1308100, 1334600, 
	1361400, 1388500, 1415800, 1443300, 1471100, 
	1499100, 1527300, 1555800, 1584350
}

RegisterNetEvent('esx:playerLoaded', function()
    Wait(2000)
    TriggerServerEvent('exp:server:sync')
end)

AddEventHandler('onResourceStart', function(name)
    if GetCurrentResourceName() == name then
        TriggerServerEvent('exp:server:sync')
    end
end)

function addExp(amount)
    SendNUIMessage({
        action = 'addExp',
        amount = amount
    })
end

function removeExp(amount)
    SendNUIMessage({
        action = 'removeExp',
        amount = amount
    })
end

function setExp(amount)
    SendNUIMessage({
        action = 'setExp',
        amount = amount
    })
end

function getExp()
    return myExp
end

function getLevel()
    local level = 0;
    while (level < #Exp) do
        level = level + 1

        if (myExp < Exp[level]) then
            break
        end

    end

    return level - 2;
end

exports('getLevel', getLevel)

exports('getExp', getExp)

function toggle(status)
    SendNUIMessage({
        action = 'toggle',
        status = status
    })
end

RegisterNetEvent('exp:client:action', function(action, amount)
    if action == 'setExp' then
        myExp = amount
        setExp(amount)
    elseif action == 'addExp' then
        myExp = myExp + amount
        addExp(amount)
    elseif action == 'removeExp' then
        myExp = myExp - amount
        removeExp(amount)
    end
end)

RegisterCommand('exp', function(source)
    if not spam then
        open = not open
        toggle(open)

        spam = true
        Wait(1000)
        spam = false
    end
end)

RegisterCommand('level', function(source)
    print(getLevel())
end)

RegisterKeyMapping('exp', 'show exp', 'keyboard', 'Z')