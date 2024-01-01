fx_version 'adamant'
game 'gta5'

shared_scripts {
    'config.lua',
    '@inventory/weapon.lua'
}

client_script 'client.lua'

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server.lua'
}

files {
    'ui/**'
}

ui_page 'ui/index.html'