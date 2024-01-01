# buzzer-progressBar
```
RegisterCommand('test2', function()
    TriggerEvent("progressbar:client:progress", {
        name = "unique_action_name",
        duration = 10000,
        label = "Action Label",
        useWhileDead = false,
        canCancel = true,
        controlDisables = {
            disableMovement = true,
            disableCarMovement = true,
            disableMouse = false,
            disableCombat = true,
        },
        animation = {
            animDict = "missheistdockssetup1clipboard@idle_a",
            anim = "idle_a",
        },
        prop = {
            model = "prop_paper_bag_small",
        }
    }, function(status)
        if not status then
            print('done')
        else
            print('cancel')
            ClearPedTasksImmediately(PlayerPedId())
        end
    end)
end)
```
