
document.addEventListener('DOMContentLoaded', function () {
    $("#mainbody").load("pages/home.html");
    $("#navlist").load("pages/elements/nav.html", function () {
        $(".dropdown-trigger").dropdown();
    });
    $("#footertext").load("pages/elements/footertext.html");
});


$(document).ready(function () {
    // Handles # in urls
    function loadPage() {
        var hash = window.location.hash
        if (hash == '#commenting') {
            open_Commenting();
        } else if (hash == '#rules') {
            open_Rules();
        } else if (hash == '#rewards') {
            open_Rewards();
        } else if (hash == '#posting') {
            open_Posting();
        } else if (hash == '#generator') {
            open_Generator();
        } else if (hash == '#tumblrsection') {
            open_Posting();
            $('html, body').animate({
                scrollTop: $("#tumblrsection").offset().top
            }, 2000);
        } else if (hash == '#redditsection') {
            open_Posting();
            $('html, body').animate({
                scrollTop: $("#redditsection").offset().top
            }, 2000);
        } else if (hash == '#blueskysection') {
            open_Posting();
            $('html, body').animate({
                scrollTop: $("#blueskysection").offset().top
            }, 2000);
        } else if (hash == '#ao3section') {
            open_Posting();
            $('html, body').animate({
                scrollTop: $("#ao3section").offset().top
            }, 2000);
        } else if (hash == '#about') {
            open_About();
        } else if (hash == '#tutorials') {
            open_Tutorials();
        } else if (hash == '#faq') {
            open_FAQ();
        } else if (hash == '#ai') {
            open_AIStance();
        } else if (hash == '#quiz') {
            open_Quiz();
        } else if (hash == '#mini') {
            open_Mini();
        } else {
            open_Home();
        }
    }

    // Listen for hash changes (User clicks link or hits back button)
    $(window).on('hashchange', loadPage);

    // Trigger the function immediately on page load
    loadPage();

    // $('.carousel').carousel();
});


function open_Tutorials() {
    $("#mainbody").load("pages/tutorials.html", function () {
        var elems = document.querySelectorAll('#mainbody .collapsible'); // Scoped selector
        var instances = M.Collapsible.init(elems, {
            accordion: false
        });
    });
}

function open_Home() {
    $("#mainbody").load("pages/home.html");
}

function open_Generator() {
    $("#mainbody").load("pages/generator.html", function () {
        $('#background_bingo').formSelect();
        let prompt_categories = {
            // art
            "prompt1": {
                "label": "Art Content", 
                "info" : "This prompt type gives you something to include in your art, such as colors, characters, or parts of the fic to focus on.  &lt;br />  Choose this prompt type if you need a little inspiration or an extra challenge when planning your art. &lt;br /> &lt;br /> Examples: Create art for any fic using only two colors; Create art focused on the final scene in any fic",
                "cat" : "art"
            }, 
            "prompt2": {
                "label": "Art Type", 
                "info" : "Choose this prompt category if you're interested in trying out new materials, mediums, or techniques!  &lt;br />  Art type prompts will encourage you to expand your horizons and diversify the art you make throughout the event. &lt;br />  (Check out our art type spotlights for tutorials, guides, resources, and ways to make these different kinds of art on a budget or with materials you already have at home!) &lt;br />  &lt;br /> Examples: Create a playlist for any fic; Create art using colored pencils for any fic; Create a mini zine for any fic",
                "cat" : "art"
            }, 
            "prompt3": {
                "label": "Fic Stats", 
                "info" : "This prompt type will guide you to a fic using its statistics: hits, comments, bookmarks, kudos, etc. &lt;br /> This is the ideal prompt type if you're looking for hidden gems or want to give some love to overlooked writers in your fandom. &lt;br /> &lt;br /> Examples: Leave a comment on a fic with fewer than 500 hits; Leave a comment on a fic with no comments",
                "cat" : "art"
            }, 
            "prompt4": {
                "label": "Personal Experience", 
                "info" : "This prompt type will help you find fics based on your experience as a fic reader.  &lt;br />  This category is a good choice if you want to focus on tropes and genres you love, revisit old favorites, or expand your fic-reading horizons a little! &lt;br />  &lt;br /> Examples: Create art for a fic you've recommended to others; Create art for a fic with a song you like as a title",
                "cat" : "art"
            }, 
            "prompt5": {
                "label": "Fic Category", 
                "info" : "These prompts will guide you to a fic based on characteristics unrelated to statistics, such as completion status, style, or format. &lt;br />  Choose this prompt type if you'd like to explore a variety of fic types and styles during the event. &lt;br />  &lt;br /> Examples: Create art for a WIP; Create art for a drabble",
                "cat" : "art"
            }, 
            "prompt6": {
                "label": "Fic Tags", 
                "info" : "This category of prompts will direct you to fics based on the tags and tropes they contain. &lt;br />  Choose this type to explore classic tags, tropes, and genres while finding fics to make art for. &lt;br />  &lt;br /> Examples: Create art for a fix-it fic; Create art for a fic set in a coffee shop AU",
                "cat" : "art"
            }, 
            "prompt7": {
                "label": "Wildcard", 
                "info" : "Want something kinda weird and unexpected on your card? &lt;br />  Pick this category to add iconic tags, uncommon tropes, harder-to-find fics, and more to your bingo card. &lt;br />  &lt;br /> Examples: Create art for a fic that features ghosts; Create art for a fic that uses a 'no beta we die like x' tag",
                "cat" : "art"
            }, 
            // comment 
            "prompt8": {
                "label": "Fic Stats", 
                "info" : "This prompt type will guide you to a fic using its statistics: hits, comments, bookmarks, kudos, etc. &lt;br /> This is the ideal prompt type if you're looking for hidden gems or want to give some love to overlooked writers in your fandom. &lt;br /> &lt;br /> Examples: Make art for a fic with fewer than 100 kudos; Make art for a fic with no bookmarks",
                "cat" : "comment"
            }, 
            "prompt9": {
                "label": "Personal Experience", 
                "info" : "This prompt type will help you find fics based on your experience as a fic reader.  &lt;br /> This category is a good choice if you want to focus on tropes and genres you love, revisit old favorites, or expand your fic-reading horizons a little!  &lt;br />  &lt;br /> Examples: Leave a comment on a fic you've recommended to others; Leave a comment on a fic with a song you like as a title",
                "cat" : "comment"
            }, 
            "prompt10": {
                "label": "Comment Content", 
                "info" : "This prompt type gives you something to include in your comment, an aspect of the fic to focus on, or a new comment format to try.  &lt;br />  The ideal prompt type if you struggle to come up with something to say in a comment, even when you really liked the fic, or if you're tired of leaving the same sort of comment on every fic.  &lt;br />  &lt;br /> Examples: Leave a comment that includes your favorite quote from the fic; Leave a live-reaction comment on any fic",
                "cat" : "comment"
            }, 
            "prompt11": {
                "label": "Fic Category", 
                "info" : "These prompts will guide you to a fic based on characteristics unrelated to statistics, such as completion status, style, or format. &lt;br />  Choose this prompt type if you'd like to explore a variety of fic types and styles during the event. &lt;br />  &lt;br /> Examples: Leave a comment on a WIP; Leave a comment on a drabble",
                "cat" : "comment"
            }, 
            "prompt12": {
                "label": "Fic Tags", 
                "info" : "This category of prompts will direct you to fics based on the tags and tropes they contain.  &lt;br /> Choose this type to explore classic tags, tropes, and genres while finding fics to leave comments on. &lt;br />  &lt;br /> Examples: Leave a comment on a fix-it fic; Leave a comment on a fic set in a coffee shop AU",
                "cat" : "comment"
            }, 
            "prompt13": {
                "label": "Wildcard", 
                "info" : "Want something kinda weird and unexpected on your card?  &lt;br /> Pick this category to add iconic tags, uncommon tropes, harder-to-find fics, and more to your bingo card. &lt;br />  &lt;br /> Examples: Leave a comment on a fic that features ghosts; Leave a comment on a fic that uses a 'no beta we die like x' tag",
                "cat" : "comment"
            }
        };
        for (let i = 1; i < 14; i++) {
            let promptId = "prompt"+ i; 
            console.log(promptId);
            let html_row = `
                    <div class="col s4">
                        <span class="tooltipped" data-position="top" data-tooltip="${prompt_categories[promptId]["info"]}">${prompt_categories[promptId]["label"]}</span>
                        <div class="input-field inline">
                        <div class="switch">
                            <label>
                            Off
                            <input type="checkbox"  id="${promptId}">
                            <span class="lever"></span>
                            On
                            </label>
                        </div>
                        </div>
                    </div>
               
            `;
            if (prompt_categories[promptId]["cat"] == "comment") {
                const target = document.getElementById("bingogenerator_comment");
                target.insertAdjacentHTML("beforeend", html_row);
            } else {
                const target = document.getElementById("bingogenerator_art");
                target.insertAdjacentHTML("beforeend", html_row);
            }
        }

        
        $('.tooltipped').tooltip();
    });
}

function open_Quiz() {
    $("#mainbody").load("pages/quiz.html");
}

function open_Rewards() {
    $("#mainbody").load("pages/rewards.html", function () {
        $('.carousel').carousel();
    });
}


function open_Mini() {
    $("#mainbody").load("pages/minievent.html");
}

function open_FAQ() {
    $("#mainbody").load("pages/faq.html", function () {
        var elems = document.querySelectorAll('#mainbody .collapsible'); // Scoped selector

        var instances = M.Collapsible.init(elems, {
            accordion: false
        });

        // 1. Select all elements with the class 'icon'
        const icons = document.querySelectorAll('.faqicon');

        // 2. Loop through each icon
        icons.forEach(icon => {
            // 3. Generate a random Hue (0 - 360 degrees)
            const randomHue = Math.floor(Math.random() * 360);

            // 4. Set the color using HSL
            // 70% Saturation, 50% Lightness creates vibrant, readable colors
            icon.style.color = `hsl(${randomHue}, 70%, 50%)`;
            console.log(icon.style.color);
        });

    });
}

// ABOUT PAGES
function open_About() {
    $("#mainbody").load("pages/about.html");
}

function open_AIStance() {
    $("#mainbody").load("pages/subpages_about/ai_stance.html");
}

function open_Rules() {
    $("#mainbody").load("pages/subpages_about/rules.html");
}

function open_Commenting() {
    $("#mainbody").load("pages/subpages_about/commenting_guide.html");
}

function open_Posting() {
    $("#mainbody").load("pages/subpages_about/posting_guide.html");
}

function open_Challenges() {
    $("#mainbody").load("pages/challenges.html");
}
