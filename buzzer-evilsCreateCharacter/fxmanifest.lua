fx_version 'adamant'
game 'gta5'
lua54 'yes'
name 'SkinCreator'
description 'SkinCreator'
ui_page "ui/index.html"

files {
    "ui/*",
    "ui/imgs/**",
}

shared_scripts {
    '@es_extended/imports.lua',
}

client_scripts {
    'client/*',
}

server_scripts {
    '@mysql-async/lib/MySQL.lua',
    'server/*',
}

dependencies {
	'es_extended',
	'skinchanger',
	'esx_skin'
}