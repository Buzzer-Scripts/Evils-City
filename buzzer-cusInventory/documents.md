# danh sách export

# sử dụng các export này để gắn vào es_estended hoặc làm con mẹ gì thì tùy coder

add item ( SERVER SIDE )

```
exports['buzzer-cusInventory']:AddItem(source, item, amount)
```

remove item ( SERVER SIDE )

```
exports['buzzer-cusInventory']:RemoveItem(source, item, amount, slot, ishotbar)
```

remove item by slot ( SERVER SIDE )

```
exports['buzzer-cusInventory']:RemoveItemBySlot(source, slot, amount, ishotbar)
```

get item by slot ( SERVER SIDE )

```
exports['buzzer-cusInventory']:GetItemBySlot(source, slot, hotbar)
```

check hasitem ( CLIENT AND SERVER SIDE )

```
exports['buzzer-cusInventory']:HasItem(source, itemname, amount)
```

create use item ( SERVER SIDE )

```
exports['buzzer-cusInventory']:CreateUseableItem(itemName, function(source, itemData, ishotbar)

end)
```

get danh sách item của người chơi

```
exports['buzzer-cusInventory']:getInventory(source)
```

open stash ( CLIENT SIDE )

```
local other = {
    id = 'police',
    label = 'Kho C.Sát',
    slot = 10,
    weight = 50,
}

exports['buzzer-cusInventory']:openInv(other)
```