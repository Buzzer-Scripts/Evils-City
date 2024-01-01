Config = Config or {}

Config.KM = 0 -- cộng thêm theo %

Config.Coin = 'money'

Config.Bank = {
    momo = {
        active = false,
        auto = false,
        image = './imgs/momoQR.png',
        header1 = 'Công ty Cổ phần Dịch vụ',
        header2 = 'Di động Trực tuyến <span>(Momo)</span>',
        accountNumber = '12345678',
        accountName = 'MOMO DEP TRAI'
    },
    zalopay = {
        active = false,
        auto = false,
        image = './imgs/zaloQR.png',
        header1 = 'Công ty Cổ phần',
        header2 = '<span>(ZION)</span>',
        accountNumber = '12345678',
        accountName = 'MOMO DEP TRAI'
    },
    paypal = {
        active = false,
        auto = false,
        image = './imgs/paypalQR.png',
        header1 = 'Công ty Thương Mại',
        header2 = 'Điện tử <span>(PayPal)</span>',
        accountNumber = '12345678',
        accountName = 'MOMO DEP TRAI'
    },
    mbbank = {
        active = true,
        auto = true,
        image = './imgs/mbbankQR.png',
        header1 = 'Ngân hàng Thương mại',
        header2 = 'Cổ phần Quân đội <span>(MB Bank)</span>',
        accountNumber = '1828888888',
        accountName = 'HUYNH DOAN GIA THUAN'
    }
}