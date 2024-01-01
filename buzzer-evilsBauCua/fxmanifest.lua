fx_version 'adamant'
game 'gta5'

shared_script 'config.lua'

client_script 'client.lua'

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server.lua'
}

lua54 'yes'

files {
    'ui/**'
}

ui_page 'ui/index.html'