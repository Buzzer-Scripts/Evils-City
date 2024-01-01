RegisterServerCallback('buzzer-evilCraft:server:craft', function (item)
    local xPlayer = ESX.GetPlayerFromId(source)
    for k, v in pairs(item.recipes) do
        local hasItem = xPlayer.hasItem(k)
        if hasItem.count < v then
          xPlayer.showNotification("Bạn không có đủ nguyên liệu, tiến trình chế tạo đã bị hủy")
          return false
        end
    end
    if xPlayer.getAccount('bank').money < item.money then
        xPlayer.showNotification("Bạn không đủ tiền")
        return false
    end
    xPlayer.removeAccountMoney('bank', item.money, "Chế tạo đồ")
    for k, v in ipairs(item.recipes) do
        xPlayer.removeInventoryItem(k, v)
    end
    xPlayer.addInventoryItem(item.name, 1)
    return item
end)