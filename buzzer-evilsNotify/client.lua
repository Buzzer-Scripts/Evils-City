function Alert(message, type, time)
	SendNUIMessage({
		action = 'open',
		title = title,
		type = type,
		message = message,
		time = time,
	})
end

RegisterNetEvent('buzzer-evilsNotify:Alert', function(message, type, time)
	Alert(message, type, time)
end)

-- Example Commands - Delete them

RegisterCommand('success', function()
	exports['buzzer-evilsNotify']:Alert("~r~You have sent~w~ 420€ to Tommy!", 'success', 10000)
end)

RegisterCommand('info', function()
	exports['buzzer-evilsNotify']:Alert("The Casino has opened!", 'info', 5000)
end)

RegisterCommand('error', function()
	exports['buzzer-evilsNotify']:Alert("Please try again later!", 'error', 5000)
end)

RegisterCommand('warning', function()
	exports['buzzer-evilsNotify']:Alert("You are getting nervous!", 'warning', 5000)
end)

RegisterCommand('longtext', function()
	exports['buzzer-evilsNotify']:Alert("Lorem ipsum dolor sit amet, consectetur adipiscing elit e pluribus unum.", 'info', 5000)
end)