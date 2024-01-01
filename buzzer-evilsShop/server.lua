RegisterNetEvent('buzzer-evilsShop:server:BuyItem', function(moneyType, orderList, total)
    local src = source
    local xPlayer = ESX.GetPlayerFromId(src)
    if xPlayer then
        local wallet = xPlayer.getAccount(moneyType)     
        
        if wallet.money >= total then
            xPlayer.removeAccountMoney(moneyType, total)

            for k, v in pairs(orderList) do
                xPlayer.addInventoryItem(v.name, v.count)
            end

            TriggerClientEvent('esx:showNotification', src, 'Mua Hàng Thành Công', 'success')
        else
            TriggerClientEvent('esx:showNotification', src, 'Bạn không đủ tiền', 'error')
        end
    end
end)