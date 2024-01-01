fx_version 'adamant'
game 'gta5'

shared_script 'config.lua'

client_script 'client.lua'

server_script 'server.lua'

files {
    'ui/**'
}

ui_page 'ui/index.html'

lua54 'yes'

escrow_ignore {
    'config.lua',
}