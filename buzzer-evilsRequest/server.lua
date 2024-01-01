RegisterNetEvent('buzzer-evilsRequest:ShowMenuData', function(id, time, title, message, trigger, side, parameters, parametersNum)
	TriggerClientEvent('buzzer-evilsRequest:ShowMenu', id, source, time, title, message, trigger, side, parameters, parametersNum)
end)

RegisterNetEvent('buzzer-evilsRequest:ExecuteClient', function(id, trigger, parameters, parametersNum)
	if parametersNum == 0 or parameters == nil or parametersNum == nil then
		TriggerClientEvent(trigger, id)
	elseif parametersNum == 1 then
		TriggerClientEvent(trigger, id, parameters)
	elseif parametersNum == 2 then
		local param1, param2 = parameters:match("([^,]+),([^,]+)")
		TriggerClientEvent(trigger, id, param1, param2)
	elseif parametersNum == 3 then
		local param1, param2, param3 = parameters:match("([^,]+),([^,]+),([^,]+)")
		TriggerClientEvent(trigger, id, param1, param2, param3)
	elseif parametersNum == 4 then
		local param1, param2, param3, param4 = parameters:match("([^,]+),([^,]+),([^,]+),([^,]+)")
		TriggerClientEvent(trigger, id, param1, param2, param3, param4)
	elseif parametersNum == 5 then
		local param1, param2, param3, param4, param5 = parameters:match("([^,]+),([^,]+),([^,]+),([^,]+),([^,]+)")
		TriggerClientEvent(trigger, id, param1, param2, param3, param4, param5)
	end
end)

RegisterNetEvent('buzzer-evilsRequest:AcceptedMessage', function(id)
	TriggerClientEvent('esx:showNotification', id, GetPlayerName(source).." Đã Đồng Ý!")
end)

RegisterNetEvent('buzzer-evilsRequest:DeniedMessage', function(id)
	TriggerClientEvent('esx:showNotification', id, GetPlayerName(source).." Đã Từ Chối!")
end)

RegisterNetEvent('buzzer-evilsRequest:ExpiredMessage', function(id)
	TriggerClientEvent('esx:showNotification', id, GetPlayerName(source).." Không trả lời")
end)

RegisterNetEvent('buzzer-evilsRequest:BlockedMessage', function(id)
	TriggerClientEvent('esx:showNotification', id, GetPlayerName(source).." Đã chặn yêu cầu!")
end)

RegisterNetEvent('buzzer-evilsRequest:SomeoneTriedMessage', function(id)
	TriggerClientEvent('esx:showNotification', source, GetPlayerName(id).." Đã Thử Gửi Yêu Cầu! gõ lệnh '/requests' để mở khóa.")
end)