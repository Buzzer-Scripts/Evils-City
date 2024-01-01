fx_version 'adamant'
game 'gta5'

shared_scripts {
    '@es_extended/imports.lua',
    'itemsData.lua',
    'weaponData.lua',
    'config.lua'
}

client_script 'client.lua'

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server.lua',
    'usableItems.lua'
}

ui_page 'ui/index.html'

files {
    'ui/**'
}