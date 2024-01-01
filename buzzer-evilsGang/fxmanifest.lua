fx_version 'adamant'
game 'gta5'

shared_scripts {
    '@es_extended/imports.lua',
    'config.lua'
}

client_scripts {
    'client/client.lua'
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server/server.lua'
}

files {
    'ui/**',
    'ui/sounds/*.mp3',
}

ui_page 'ui/index.html'
