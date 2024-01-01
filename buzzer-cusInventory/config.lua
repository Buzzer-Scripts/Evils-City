Config = {}

Config.Inventory = {
    ['player'] = {
        slot = 50,
        weight = 100
    },
    ['drop'] = {
        slot = 10,
        weight = 50
    },
}

Config.AmmoType = {
    ['ammo7'] = { --  tên item hộp đạn
        amount = 100,
        weapon = { -- danh sách vũ khí cho phép dùng đạn này
            'WEAPON_ASSAULTRIFLE',
            'WEAPON_CARBINERIFLE',
        }
    },
    ['ammo7nato'] = { --  tên item hộp đạn
        amount = 100,
        weapon = { -- danh sách vũ khí cho phép dùng đạn này
            'WEAPON_PHANTOM',
        }
    },
    ['pistol_ammo'] = { --  tên item hộp đạn
        amount = 100,
        weapon = { -- danh sách vũ khí cho phép dùng đạn này
            'WEAPON_PISTOL',
            'WEAPON_SMG',
        }
    },
    ['shotgun_ammo'] = { --  tên item hộp đạn
        amount = 100,
        weapon = { -- danh sách vũ khí cho phép dùng đạn này
            'WEAPON_BUCKY',
            'WEAPON_BULLDOGRIFLE',
        }
    },
}

Config.PoliceWeaponAccess = { -- chỉ police mới có thể cầm vũ khí này
    [0] = {
        --'WEAPON_PHANTOM',
    },
    [1] = {
        'WEAPON_PHANTOM',
    },
    [2] = {
        'WEAPON_PHANTOM',
    },
    [3] = {
        'WEAPON_PHANTOM',
    },
    [4] = {
        'WEAPON_PHANTOM',
    },
    [5] = {
        'WEAPON_PHANTOM',
    },
    [6] = {
        'WEAPON_PHANTOM',
    },
}