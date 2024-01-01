Citizen.CreateThread(function()
	ESX.RegisterServerCallback("buzzer-evilsCreateCharacter:phauthuatthammy", function(source, cb)
		local xPlayer = ESX.GetPlayerFromId(source)
		if xPlayer then 

			if xPlayer.outfit.getWeight() > 0 then 
				xPlayer.showNotification("~o~Vui lòng tháo hết quần áo trước", "Phẫu thuật thẩm mỹ", 5000)
				return cb(false)
			end
			
			if xPlayer.getMoney() < 500 then 
				xPlayer.showNotification("~o~Bạn cần có 500$", "Phẫu thuật thẩm mỹ", 5000)
				return cb(false)
			end

			xPlayer.removeMoney(500)
			cb(true)
		end
	end)
end)

function getIdentity(source, callback)
	local source = source
	local xPlayer = ESX.GetPlayerFromId(source)

	MySQL.Async.fetchAll('SELECT * FROM `users` WHERE `identifier` = @identifier', {
		['@identifier'] = xPlayer.identifier
	}, function(result)
		if result[1].firstname ~= nil then
			local data = {
				identifier	= result[1].identifier,
				lastName	= result[1].lastName,
				firstname	= result[1].firstname,
				age			= result[1].age,
                sex			= result[1].sex,
			}
			callback(data)
		else
			local data = {
				identifier	= '',
				lastName	= '',
				lastName	= '',
				age		    = '',
                sex         = ''
			}

			callback(data)
		end
	end)
end

function setIdentity(identifier, data)
	return MySQL.Sync.execute('UPDATE `users` SET `firstname` = @firstname, `lastname` = @lastname, `sex` = @sex, `age` = @age WHERE identifier = @identifier', {
		['@identifier'] = identifier,
		['@firstname']	= data.firstname,
		['@lastname']	= data.lastname,
		['@age']	    = data.age,
        ['@sex']	    = data.sex,
	})
end



RegisterServerEvent('buzzer-evilsCreateCharacter:setIdentity')
AddEventHandler('buzzer-evilsCreateCharacter:setIdentity', function(lastName, firstName, age, sex)
	local source = source
	local xPlayer = ESX.GetPlayerFromId(source)

    local data = {
        lastname = lastName,
        firstname = firstName,
        age = age,
        sex = sex
    }

	if setIdentity(xPlayer.getIdentifier(), data) then
        xPlayer.set('lastName', data.lastName)
        xPlayer.set('firstName', data.firstName)
        xPlayer.set('age', data.age)
        xPlayer.set('sex', data.sex)
    else
        xPlayer.showNotification("Lỗi lưu thông tin tài khoản vui lòng liên hệ Admin để được hỗ trợ")
    end
end)

