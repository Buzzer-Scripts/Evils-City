Config = Config or {}

Config.CheckAmount = 3 -- đây là yêu cầu xác minh lại , để 2 sẽ cực kì nhạy , muốn chuẩn hơn thì đê 3 nhưng nó sẽ cậm hơn

Config.FlagTimeout = 5 -- sau khi mất kết nối , sẽ tự động đếm 10s /1 flag , hết flag sẽ hiện UI mất kết nối
Config.FlagTime = 10000 -- khuyến nghị 3-10s

Config.TimeChecking = 3000 -- cứ 3s sẽ xác minh lại 1 lần

Config.EventLoader = 'esx:playerLoaded' -- QBCore:Client:OnPlayerLoaded

Config.KickNotify = 'Bạn đã bị kick do không phản hồi'

Config.DiscordLogs = {
    enable = true,
    webhook = 'https://discord.com/api/webhooks/1163181942800400645/0x_7-7_MTrAoPS-WlW6TW16ZO0VW_36_rnffpLtn3Mz2C8WOTUR0S_s6mtkIV20vvfp4',
    title = 'Disable Network Anti'
}

function Logs(data) -- object in data = {id, name} , you can customs identifier buy data.id

end