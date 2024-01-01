fx_version 'adamant'
game 'gta5'

files {
    'ui/**'
}

ui_page 'ui/index.html'

client_script 'client.lua'

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server.lua'
}