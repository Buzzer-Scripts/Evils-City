# buzzer-evilsNotify

```lua
if type(textype) == "number" then
    textype = 'info'
end
if type(text) == "table" then
    local ttext = text.text or 'Placeholder'
    local ttype = textype or 'info'
    local length = length or 3000

    exports["buzzer-evilsNotify"]:Alert(ttext, ttype, length)
else
    local ttype = textype or 'info'
    local ttext = text or 'Placeholder'
    local length = length or 5000

    print(ttext, ttype, length)
    exports["buzzer-evilsNotify"]:Alert(ttext, ttype, length)
end
```
