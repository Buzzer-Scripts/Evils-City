ESX = exports['es_extended']:getSharedObject()
local TestTime = 0

RegisterCommand('carshop', function(source)
    toggleUI(true)
end)

RegisterNetEvent('buzzer-carShop:client:OpenShop', function()
    toggleUI(true)
end)

function toggleUI(status)
    if status then
        ESX.TriggerServerCallback('buzzer-carShop:server:getVehicleList', function(data, myInfo) 
            if data then
                SendNUIMessage({
                    open = true,
                    myInfo = myInfo,
                    category = json.encode(Config.Category),
                    dataStore = data,
                })
            else
                ESX.ShowNotification('Không có xe nào trong cửa hàng', 'error')
            end
        end)
    else
        SendNUIMessage({
            open = false,
        })
    end

    SetNuiFocus(status, status)
end

RegisterNuiCallback('exit', function(data, cb)
    toggleUI(false)
end)

RegisterNuiCallback('testVehicle', function(data, cb)
    toggleUI(false)

    if data and data.vehicle then
        TriggerServerEvent('buzzer-carShop:server:testVehicle', data.vehicle)
    end
end)

RegisterNuiCallback('buyVehicle', function(data, cb)
    toggleUI(false)

    if data and data.vehicle then
        TriggerServerEvent('buzzer-carShop:server:buyVehicle', data.vehicle)
    end
end)

RegisterNetEvent('buzzer-carShop:client:saveVehicle', function(netid, data)
    local vehicle = NetworkGetEntityFromNetworkId(netid)

    while not DoesEntityExist(vehicle) do
        Wait(5)
    end

    local plate = GetVehicleNumberPlateText(vehicle)
    local mods = ESX.Game.GetVehicleProperties(vehicle)

    TriggerServerEvent('buzzer-carShop:server:saveVehicle', plate, mods)
end)

RegisterNetEvent('buzzer-carShop:client:addVehicle', function()
    local ped = PlayerPedId()
    local vehicle = GetVehiclePedIsIn(ped, false)

    if vehicle == 0 then 
        ESX.ShowNotification('Hãy ngồi lên xe muốn thêm vào shop')
        return
    end

    local category = {}

    for k,v in pairs(Config.Category) do
        if v.name ~= 'all' then
            table.insert(category, {
                label = v.label,
                value = v.name,
            })
        end
    end

    local input = lib.inputDialog('Thêm xe vào cửa hàng', {
        {type = 'input', label = 'Tên Model', required = true},
        {type = 'select', label = 'Chọn danh mục', required = true, options = category},
        {type = 'number', label = 'Giá bán', required = true, default = 1000},
        {type = 'number', label = 'Số Lượng Bán', required = true, default = 10},
        {type = 'input', label = 'Link ảnh', required = true},
    })
      
	local fInitialDriveMaxFlatVel = getField("fInitialDriveMaxFlatVel")
	local fInitialDriveForce = getField("fInitialDriveForce")
	local fInitialDragCoeff = getField("fInitialDragCoeff")
	local fTractionCurveMax = getField("fTractionCurveMax")
	local fTractionCurveMin = getField("fTractionCurveMin")
	local fSuspensionReboundDamp = getField("fSuspensionReboundDamp")
	local fBrakeForce = getField("fBrakeForce")
	local force = fInitialDriveForce
	if fInitialDriveForce > 0 and fInitialDriveForce < 1 then
		force = force * 1.1
	end

    local objectCar = {
        name = input[1],
        label = input[1],
        price = input[3],
        stock = input[4],
        maxstock = input[4],
        maxspeed = string.format("%.0f", GetVehicleMaxSpeed(vehicle) * 4.85),
        timeboost = math.floor((fInitialDriveMaxFlatVel * force) / 10),
        fuelmax =  100,
        category = input[2],
        imgurl = input[5]
    }

    TriggerServerEvent('buzzer-carShop:server:addVehicle', objectCar)
end)

RegisterNetEvent('buzzer-carShop:client:countTime', function(time)
    TestTime = time
end)

CreateThread(function()
    while true do
        TestTime = TestTime - 1

        if TestTime < 0 then
            TestTime = 0
        end

        Wait(1000)
    end
end)

CreateThread(function()
    while true do
        local sleep = 500
        if TestTime > 0 then
            sleep = 5
            Draw2DText(0.5, 0.88, 'Đang lái thử , còn lại '..TestTime..' giây', 0.4)
        end
        Wait(sleep)
    end
end)

function getField(field)
    local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)

	return GetVehicleHandlingFloat(vehicle, 'CHandlingData', field)
end

function Draw2DText(x, y, text, scale)
    SetTextFont(4)
    SetTextProportional(7)
    SetTextScale(scale, scale)
    SetTextColour(255, 255, 255, 255)
    SetTextDropShadow(0, 0, 0, 0,255)
    SetTextDropShadow()
    SetTextEdge(4, 0, 0, 0, 255)
    SetTextOutline()
    SetTextCentre(true)
    SetTextEntry("STRING")
    AddTextComponentString(text)
    DrawText(x, y)
end