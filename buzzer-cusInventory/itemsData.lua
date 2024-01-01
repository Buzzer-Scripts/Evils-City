Shared = {}

-- vũ khí và phụ kiện limit luôn luôn để 1

Shared.Items = {
    ['bread'] = {
        ['name'] = 'bread',
        ['label'] = 'Bánh Mì',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 10,
        ['canUse'] = true,
        ['shouldClose'] = true, -- tự đóng sau mỗi lần sử dụng
        ['description'] = 'Bánh mì VN',
        ['quality'] = 100, -- only number
        ['metadata'] = {}
    },
    ['water'] = {
        ['name'] = 'water',
        ['label'] = 'Nước Lọc',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 10,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Khat Nuoc Qua',
        ['quality'] = 100, -- only number
        ['metadata'] = {}
    },
    ['dragon_fly_kiml'] = {
        ['name'] = 'dragon_fly_kiml',
        ['label'] = 'Kim Long',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Kim Long',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['phoenix_fly_kiml'] = {
        ['name'] = 'phoenix_fly_kiml',
        ['label'] = 'Phoenix',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Phoenix',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hoanganh_vongxoay'] = {
        ['name'] = 'hoanganh_vongxoay',
        ['label'] = 'Vong Xoay',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Vong Xoay',
        ['quality'] = 100, -- only number
        ['metadata'] = {}
    },
    ['Magic'] = {
        ['name'] = 'Magic',
        ['label'] = 'Magic',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Magic',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['DRAGONMASK'] = {
        ['name'] = 'DRAGONMASK',
        ['label'] = 'DRAGONMASK',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'DRAGONMASK',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['ammo7nato'] = {
        ['name'] = 'ammo7nato',
        ['label'] = 'Đạn 7.62 NATO',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 20,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'ammo',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['ammo7'] = {
        ['name'] = 'ammo7',
        ['label'] = 'Đạn 7.62 Soviet',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 20,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'ammo',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['pistol_ammo'] = {
        ['name'] = 'pistol_ammo',
        ['label'] = 'Đạn 5.56 Pistol',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 20,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'ammo',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['shotgun_ammo'] = {
        ['name'] = 'shotgun_ammo',
        ['label'] = 'Hộp Đạn Shotgun',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 20,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'shotgun_ammo',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    --------- Weapons list ---------
    
    ['WEAPON_ASSAULTRIFLE'] = {
        ['name'] = 'WEAPON_ASSAULTRIFLE',
        ['label'] = 'ASSAULTRIFLE',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_CARBINERIFLE'] = {
        ['name'] = 'WEAPON_CARBINERIFLE',
        ['label'] = 'CARBINERIFLE',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_PISTOL'] = {
        ['name'] = 'WEAPON_PISTOL',
        ['label'] = 'Pistol',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_SMG'] = {
        ['name'] = 'WEAPON_SMG',
        ['label'] = 'SMG',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_BUCKY'] = {
        ['name'] = 'WEAPON_BUCKY',
        ['label'] = 'BUCKY',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_BULLDOGRIFLE'] = {
        ['name'] = 'WEAPON_BULLDOGRIFLE',
        ['label'] = 'BULLDOG',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_PHANTOM'] = {
        ['name'] = 'WEAPON_PHANTOM',
        ['label'] = 'PHANTOM',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_PHONGLON'] = {
        ['name'] = 'WEAPON_PHONGLON',
        ['label'] = 'PHONG LON',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_KNIFE'] = {
        ['name'] = 'WEAPON_KNIFE',
        ['label'] = 'Knife',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_HAMMER'] = {
        ['name'] = 'WEAPON_HAMMER',
        ['label'] = 'Hammer',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['WEAPON_HATCHET'] = {
        ['name'] = 'WEAPON_HATCHET',
        ['label'] = 'Hatchet',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ------- Components list -----------

    ['clip_extended'] = {
        ['name'] = 'clip_extended',
        ['label'] = 'Băng đạn mở rộng',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true -- bật cái này mới hiện trong bảo phụ kiện
        }
    },
    ['luxary_finish'] = {
        ['name'] = 'luxary_finish',
        ['label'] = 'Skin Mẫu AK47',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['AntiqueCat'] = {
        ['name'] = 'AntiqueCat',
        ['label'] = 'AntiqueCat',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'AntiqueCat',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['beary_bag'] = {
        ['name'] = 'beary_bag',
        ['label'] = 'beary_bag',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'beary_bag',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['Candyblackpack'] = {
        ['name'] = 'Candyblackpack',
        ['label'] = 'Candyblackpack',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Candyblackpack',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['chickyoakker'] = {
        ['name'] = 'chickyoakker',
        ['label'] = 'chickyoakker',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'chickyoakker',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['cutebunnymech'] = {
        ['name'] = 'cutebunnymech',
        ['label'] = 'cutebunnymech',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'cutebunnymech',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['dijimon_bag'] = {
        ['name'] = 'dijimon_bag',
        ['label'] = 'dijimon_bag',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'dijimon_bag',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['Doggies9'] = {
        ['name'] = 'Doggies9',
        ['label'] = 'Doggies9',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Doggies9',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_gaarapho'] = {
        ['name'] = 'hnganh_gaarapho',
        ['label'] = 'Gacha',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Gacha',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_katana'] = {
        ['name'] = 'hnganh_katana',
        ['label'] = 'Katana',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Gacha',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['DOGNINJA'] = {
        ['name'] = 'DOGNINJA',
        ['label'] = 'DOGNINJA',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'DOGNINJA',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['DRAGONMASK'] = {
        ['name'] = 'DRAGONMASK',
        ['label'] = 'DRAGONMASK',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'DRAGONMASK',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['ghostcat'] = {
        ['name'] = 'ghostcat',
        ['label'] = 'ghostcat',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'ghostcat',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_magicring'] = {
        ['name'] = 'hnganh_magicring',
        ['label'] = 'hnganh_magicring',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_magicring',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hoanganh_vongxoay'] = {
        ['name'] = 'hoanganh_vongxoay',
        ['label'] = 'hoanganh_vongxoay',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hoanganh_vongxoay',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['HUNTERACC'] = {
        ['name'] = 'HUNTERACC',
        ['label'] = 'HUNTERACC',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'HUNTERACC',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['HUNTERACCSKILL'] = {
        ['name'] = 'HUNTERACCSKILL',
        ['label'] = 'HUNTERACCSKILL',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'HUNTERACCSKILL',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['HUNTERBACKPACK'] = {
        ['name'] = 'HUNTERBACKPACK',
        ['label'] = 'HUNTERBACKPACK',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'HUNTERBACKPACK',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['mamuang_acc_cute05'] = {
        ['name'] = 'mamuang_acc_cute05',
        ['label'] = 'mamuang_acc_cute05',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'mamuang_acc_cute05',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['meow_littleduck'] = {
        ['name'] = 'meow_littleduck',
        ['label'] = 'meow_littleduck',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'meow_littleduck',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['milkpika'] = {
        ['name'] = 'milkpika',
        ['label'] = 'milkpika',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'milkpika',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['mk_animalrabbit'] = {
        ['name'] = 'mk_animalrabbit',
        ['label'] = 'mk_animalrabbit',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'mk_animalrabbit',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['pugdog'] = {
        ['name'] = 'pugdog',
        ['label'] = 'pugdog',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'pugdog',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['SAMURAI'] = {
        ['name'] = 'SAMURAI',
        ['label'] = 'SAMURAI',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'SAMURAI',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['sm_fashion_dog'] = {
        ['name'] = 'sm_fashion_dog',
        ['label'] = 'sm_fashion_dog',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'sm_fashion_dog',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['sm_fashion_duck'] = {
        ['name'] = 'sm_fashion_duck',
        ['label'] = 'sm_fashion_duck',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'sm_fashion_duck',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['sm_fashion_pig'] = {
        ['name'] = 'sm_fashion_pig',
        ['label'] = 'sm_fashion_pig',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'sm_fashion_pig',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['wk_banana2'] = {
        ['name'] = 'wk_banana2',
        ['label'] = 'wk_banana2',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'wk_banana2',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag1'] = {
        ['name'] = 'hnganh_bag1',
        ['label'] = 'hnganh_bag1',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'wk_banana2',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag6'] = {
        ['name'] = 'hnganh_bag6',
        ['label'] = 'hnganh_bag6',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_bag6',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag7'] = {
        ['name'] = 'hnganh_bag7',
        ['label'] = 'hnganh_bag7',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_bag7',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag11'] = {
        ['name'] = 'hnganh_bag11',
        ['label'] = 'hnganh_bag11',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_bag11',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag19'] = {
        ['name'] = 'hnganh_bag19',
        ['label'] = 'hnganh_bag19',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_bag19',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag21'] = {
        ['name'] = 'hnganh_bag21',
        ['label'] = 'hnganh_bag21',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_bag21',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag28'] = {
        ['name'] = 'hnganh_bag28',
        ['label'] = 'hnganh_bag28',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_bag28',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag29'] = {
        ['name'] = 'hnganh_bag29',
        ['label'] = 'hnganh_bag29',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_bag29',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag33'] = {
        ['name'] = 'hnganh_bag33',
        ['label'] = 'hnganh_bag33',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_bag33',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['hnganh_bag34'] = {
        ['name'] = 'hnganh_bag34',
        ['label'] = 'hnganh_bag34',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'hnganh_bag34',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['chonky_6'] = {
        ['name'] = 'chonky_6',
        ['label'] = 'chonky_6',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1,
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'chonky_6',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },

    -----------VANDAL
    ['WEAPON_VANDAL'] = {
        ['name'] = 'WEAPON_VANDAL',
        ['label'] = 'VANDAL',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['skin_vandal_ion'] = {
        ['name'] = 'skin_vandal_ion',
        ['label'] = 'Skin Vandal ion',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_vandal_oni'] = {
        ['name'] = 'skin_vandal_oni',
        ['label'] = 'Skin Vandal oni',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_vandal_tree'] = {
        ['name'] = 'skin_vandal_tree',
        ['label'] = 'Skin Vandal tree',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_vandal_hlw'] = {
        ['name'] = 'skin_vandal_hlw',
        ['label'] = 'Skin Vandal HLW',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_vandal_pt'] = {
        ['name'] = 'skin_vandal_pt',
        ['label'] = 'Skin Vandal PT',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ---------
    ['skin_ak_1'] = {
        ['name'] = 'skin_ak_1',
        ['label'] = 'Skin AK 1',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_ak_2'] = {
        ['name'] = 'skin_ak_2',
        ['label'] = 'Skin AK 2',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_ak_rongxanh'] = {
        ['name'] = 'skin_ak_rongxanh',
        ['label'] = 'AK DRAGON BLUE',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_ak_elder'] = {
        ['name'] = 'skin_ak_elder',
        ['label'] = 'AK Elder',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ---------
    ['skin_m4_s1'] = {
        ['name'] = 'skin_m4_s1',
        ['label'] = 'Skin M4 1',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_m4_s2'] = {
        ['name'] = 'skin_m4_s2',
        ['label'] = 'Skin M4 2',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_m4_s3'] = {
        ['name'] = 'skin_m4_s3',
        ['label'] = 'Skin M4 4',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_m4_s4'] = {
        ['name'] = 'skin_m4_s4',
        ['label'] = 'Skin M4 4',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_m4_s5'] = {
        ['name'] = 'skin_m4_s5',
        ['label'] = 'Skin M4 5',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_pistol_gc'] = {
        ['name'] = 'skin_pistol_gc',
        ['label'] = 'GC PISTOL',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_pistol_glass'] = {
        ['name'] = 'skin_pistol_glass',
        ['label'] = 'GLASS PISTOL',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_smg_vip'] = {
        ['name'] = 'skin_smg_vip',
        ['label'] = 'SMG VIP',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_smg_sliver'] = {
        ['name'] = 'skin_smg_sliver',
        ['label'] = 'SMG SLIVER',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_bucky_logitech'] = {
        ['name'] = 'skin_bucky_logitech',
        ['label'] = 'BUCKY LOGITECH',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_bucky_spike'] = {
        ['name'] = 'skin_bucky_spike',
        ['label'] = 'BUCKY SPIKE',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_bulldog_artes'] = {
        ['name'] = 'skin_bulldog_artes',
        ['label'] = 'BULLDOG ARTES',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_bulldog_gc'] = {
        ['name'] = 'skin_bulldog_gc',
        ['label'] = 'BULLDOG GC',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_bulldog_glass'] = {
        ['name'] = 'skin_bulldog_glass',
        ['label'] = 'BULLDOG GLASS',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_phantomblasx'] = {
        ['name'] = 'skin_phantomblasx',
        ['label'] = 'PHANTOM BLASTX',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_phantomsea'] = {
        ['name'] = 'skin_phantomsea',
        ['label'] = 'PHANTOM SEA',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_knife_1'] = {
        ['name'] = 'skin_knife_1',
        ['label'] = 'Skin Kinfe',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_hammer_1'] = {
        ['name'] = 'skin_hammer_1',
        ['label'] = 'Skin Hammer',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_phonglon_s1'] = {
        ['name'] = 'skin_phonglon_s1',
        ['label'] = 'Skin Phong Lon 1',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_phonglon_s2'] = {
        ['name'] = 'skin_phonglon_s2',
        ['label'] = 'Skin Phong Lon 2',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_phonglon_s3'] = {
        ['name'] = 'skin_phonglon_s3',
        ['label'] = 'Skin Phong Lon 3',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_hatchet_1'] = {
        ['name'] = 'skin_hatchet_1',
        ['label'] = 'Skin hatchet 1',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['skin_hatchet_2'] = {
        ['name'] = 'skin_hatchet_2',
        ['label'] = 'Skin hatchet 2',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 1, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'Đồ chơi dân chủ',
        ['quality'] = 100, -- only number 
        ['metadata'] = {
            component = true,
            skin = true -- skin thi bo them cai nay
        }
    },
    ['giapcanhsat'] = {
        ['name'] = 'giapcanhsat',
        ['label'] = 'Giáp cảnh sát',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 20, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'áo giáp',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['giap1'] = {
        ['name'] = 'giap1',
        ['label'] = 'Giáp cấp 1',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 20, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'áo giáp',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
    ['giap2'] = {
        ['name'] = 'giap2',
        ['label'] = 'Giáp cấp 2',
        ['weight'] = 1, -- 1 KG
        ['limit'] = 20, -- vũ khí và phụ kiện limit luôn luôn để 1
        ['canUse'] = true,
        ['shouldClose'] = true,
        ['description'] = 'áo giáp',
        ['quality'] = 100, -- only number 
        ['metadata'] = {}
    },
}
