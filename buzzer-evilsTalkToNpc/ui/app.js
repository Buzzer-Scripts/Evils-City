var npcDialogs = [
    {
        name: "Jacob",
        dialog: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard...",
        choices: [
            {
                text: "Choice 1",
                nextDialog: {
                    name: "Jacob",
                    dialog: "You chose choice 1. Now what?",
                    choices: ["Choice 1.1", "Choice 1.2", "Choice 1.3", "Choice 1.4"]
                }
            },
            {
                text: "Choice 2",
                nextDialog: null
            },
            "Choice 3",
            "Choice 4"
        ]
    },

];


$(function() {

    function showNPC(npc, isSubmenu = false) {
        $('.npc__name').text(npc.name);
        $('.npc__header--content').text('');
        $('.npm__box--item').each(function(index) {
            var choice = npc.choices[index];
            $(this).text(choice.text || choice);
            $(this).data('nextDialog', choice.nextDialog);
        });
    
        var contentElement = $('.npc__header--content');
        var content = npc.dialog;
        contentElement.text('');
    
        var words = content.split(' ');
    
        var wordIndex = 0;
        var showNextWord = function() {
            if (wordIndex < words.length) {
                contentElement.append(words[wordIndex] + ' ');
                wordIndex++;
    
                setTimeout(showNextWord, 100);
            }
        };
        
        if(!isSubmenu){
            contentElement.addClass('animate__zoomIn');
            contentElement.on('animationend', function() {
                $(this).removeClass('animate__zoomIn');
                showNextWord();
            });
        }else{
            showNextWord();
        }
    }
    
    showNPC(npcDialogs[0]);
    
    $('.npm__box--item').click(function() {
        var choice = $(this).text();
        console.log("You chose: " + choice);
        
        var nextDialog = $(this).data('nextDialog');
        if (nextDialog) {
            $('.npc__header--content').off('animationend');
            showNPC(nextDialog, true);
        }
    });
            
});