fx_version 'adamant'
game 'gta5'
lua54 'yes'
description 'Online Event'

version '1.0.0'

shared_scripts {
    '@es_extended/imports.lua',
    'config.lua',
}

client_scripts {
    'client/client.lua',
    'client/functions.lua'
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server/server.lua'
}

ui_page {
    'ui/index.html',
}

files {  
    'ui/**',
}