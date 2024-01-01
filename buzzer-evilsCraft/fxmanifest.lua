fx_version 'cerulean'
game 'gta5'

author 'Q4D + Hwan'
description 'Crafting'
version '1.0.0'

client_scripts {
	  "@pmc-callbacks/import.lua",
    'client/*.lua',
}

server_scripts {
	  "@pmc-callbacks/import.lua",
    'server/*.lua',
}

shared_scripts {
	"@es_extended/imports.lua",
    'config.lua'
}

ui_page 'ui/index.html'

files {
	'ui/imgs/*',
	'ui/*.css',
	'ui/*.png',
	'ui/*.js',
	'ui/index.html',
}

lua54 'yes'