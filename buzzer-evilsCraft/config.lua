Config = {}

Config.ImgSrc = "inventory/html/build/assets/items/"

Config.Recipes = {
  [1] = {
    name = 'bread',
    lvl = 0,           -- Vật phẩm này sẽ có thể chế tạo từ cấp độ nào
    money = 100,
    category = 'food', -- Mục danh mục sẽ được đưa vào
    successrate = 100, -- 90% rằng thủ công sẽ thành công! Nếu không, bạn sẽ mất các thành phần của mình
    exp = 5,           --Điểm kinh nghiệm sau mỗi lần chế tạo
    time = 10,         -- Thời gian tính bằng giây để chế tạo vật phẩm này / theo s
    desc = "Thơm ngon đặc ruột",
    recipes = {        -- Các thành phần cần thiết để tạo ra vật phẩm này
      ["pumpkin"] = 50,
      ["steel"] = 10,
    }
  }
}

Config.Location = {
  vector3(101.12, 6616.56, 32.44),
}
