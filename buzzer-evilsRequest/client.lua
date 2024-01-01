local responded = false
local blockrequests = false
local source, time, title, message, trigger, ClientOrServer, parameters, parametersNum
-- Request
RegisterNetEvent('buzzer-evilsRequest:ShowMenu')
AddEventHandler('buzzer-evilsRequest:ShowMenu', function(sourceS, timeS, titleS, messageS, triggerS, ClientOrServerS, parametersS, parametersNumS)
	source, time, title, message, trigger, ClientOrServer, parameters, parametersNum = sourceS, timeS, titleS, messageS, triggerS, ClientOrServerS, parametersS, parametersNumS
	if not blockrequests then
		SetNuiFocus(true, true)
		SendNUIMessage({
			action = 'open',
			title = title,
			message = message,
		})
		responded = false

		local time2 = time - 1

		Citizen.SetTimeout(time, function()
			time2 = time + 1
		end)
		
		while time > time2 do
			if responded then
				break
			end
			Wait(1)
		end

		if not responded then
			TriggerServerEvent("buzzer-evilsRequest:ExpiredMessage", source)

			ESX.ShowNotification('Đã hết thời gian')
			SetNuiFocus(false, false)
			SendNUIMessage({
				action = 'close',
			})
		end
	else
		TriggerServerEvent("buzzer-evilsRequest:BlockedMessage", source)
		TriggerServerEvent("buzzer-evilsRequest:SomeoneTriedMessage", source)
	end
end)

RegisterNUICallback("action", function(data)
	if data.action == "AcceptEvent" then
		responded = true
		TriggerServerEvent("buzzer-evilsRequest:AcceptedMessage", source)
		ESX.ShowNotification('Đã Chấp Nhận Yêu Cầu')
		SetNuiFocus(false, false)
		if ClientOrServer:lower() == "server" then
			if parametersNum == 0 or parameters == nil or parametersNum == nil then
				TriggerServerEvent(trigger)
			elseif parametersNum == 1 then
				TriggerServerEvent(trigger, parameters)
			elseif parametersNum == 2 then
				local param1, param2 = parameters:match("([^,]+),([^,]+)")
				TriggerServerEvent(trigger, param1, param2)
			elseif parametersNum == 3 then
				local param1, param2, param3 = parameters:match("([^,]+),([^,]+),([^,]+)")
				TriggerServerEvent(trigger, param1, param2, param3)
			elseif parametersNum == 4 then
				local param1, param2, param3, param4 = parameters:match("([^,]+),([^,]+),([^,]+),([^,]+)")
				TriggerServerEvent(trigger, param1, param2, param3, param4)
			elseif parametersNum == 5 then
				local param1, param2, param3, param4, param5 = parameters:match("([^,]+),([^,]+),([^,]+),([^,]+),([^,]+)")
				TriggerServerEvent(trigger, param1, param2, param3, param4, param5)
			end
		else
			TriggerServerEvent("buzzer-evilsRequest:ExecuteClient",source, trigger, parameters, parametersNum)
		end
	elseif data.action == "CancelEvent" or data.action == "closeEsc" then
		responded = true
		TriggerServerEvent("buzzer-evilsRequest:DeniedMessage", source)
		ESX.ShowNotification('Đã từ chối yêu cầu')
		SetNuiFocus(false, false)
	end
end)

-- Triggers
function requestMenu(id, time, title, message, trigger, side, parameters, parametersNum)
	TriggerServerEvent('buzzer-evilsRequest:ShowMenuData', id, time, title, message, trigger, side, parameters, parametersNum)
	ESX.ShowNotification('Đã gửi yêu cầu')
end

RegisterNetEvent('buzzer-evilsRequest:RequestMenu')
AddEventHandler('buzzer-evilsRequest:RequestMenu', function(id, time, title, message, trigger, side, parameters, parametersNum)
	requestMenu(id, time, title, message, trigger, side, parameters, parametersNum)
end)