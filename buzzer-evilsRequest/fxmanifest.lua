fx_version 'adamant'
game 'gta5'

shared_scripts {
    '@es_extended/imports.lua',
}

client_script 'client.lua'

server_script 'server.lua'

files {
    'ui/**'
}

ui_page 'ui/index.html'

export 'requestMenu'