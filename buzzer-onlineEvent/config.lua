Config = {}

Config.reward = {
    ["bread"] = {
        label = "Bánh mì",
        img = "https://static.vecteezy.com/system/resources/previews/010/178/998/original/cartoon-long-bread-file-free-png.png"
    },
    ["water"] = {
        label = "Nước suối",
        img = "https://www.vhv.rs/dpng/d/274-2743507_kawaii-bread-cartoon-png-download-cartoon-bread-transparent.png"
    },
}

Config.daily = {
    title = "Tháng này",

    reward = {
        [1] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [2] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [3] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [4] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [5] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [6] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [7] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [8] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [9] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [10] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [11] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [12] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [13] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [14] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [15] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [16] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [17] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [18] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [19] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [20] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [21] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [22] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [23] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [24] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [25] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [26] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [27] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [28] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [29] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [30] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        },
        [31] = {
            {
                name = "bread",
                type = "item",
                amount = "1",
            },
        }
    }
}

Config.timeReward = {
    reward = {
        {
            time = 10,
            name = "bread",
            type = "item",
            amount = "1",
        },
        {
            time = 30,
            name = "bread",
            type = "item",
            amount = "1",
        },
    }
}

-- Must using 24-hour clock
Config.hourlyActivity = {
    {
        name = "thanhtrung",
        label = "Thanh Trừng",
        startTime = "22:00",
        duration = 30,
        eventName = "buzz-purge:server:join",
        eventType = "server"
    },
    --[[ {
        name = "chiemdong",
        label = "Chiếm đóng",
        startTime = "14:00",
        duration = 60,
        eventName = "",
        eventType = "server"
    },
    {
        name = "daugia",
        label = "Đấu giá",
        startTime = "20:30",
        duration = 15,
        eventName = "",
        eventType = "server"
    }, ]]
}

Config.dailyActivity = {
    --- Should maximum is 4 rewards
    reward = {
        {
            name = "bread",
            type = "item",
            amount = "1",
        },
    },

    activities = {
        {
            name = "daoda",
            label = "Đào đá",
            needAmount = 150,
            types = {
                {
                    type = "sat",
                    typeName = "sắt",
                },
                {
                    type = "dong",
                    typeName = "đồng",
                },
            }
        },
        {
            name = "tieuphu",
            label = "Làm gỗ",
            needAmount = 200,
            types = {
                {
                    type = "gothuong",
                    typeName = "ván gỗ thường",
                },
            }
        },
        {
            name = "detvai",
            label = "Làm vải",
            needAmount = 200,
            types = {
                {
                    type = "vaicaocap",
                    typeName = "vải cao cấp",
                },
            }
        },
        {
            name = "daukhi",
            label = "Làm dầu",
            needAmount = 150,
            types = {
                {
                    type = "daudaloc",
                    typeName = "dầu",
                },
            }
        },
        {
            name = "lamga",
            label = "Làm gà",
            needAmount = 150,
            types = {
                {
                    type = "thitga",
                    typeName = "thịt gà",
                },
            }
        },
    }
}