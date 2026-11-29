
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
    // $('.tooltipped').tooltip();
    $("#mainbody").load("pages/generator.html", function () {
        let dictionary = {
            "prompt1": {
                "key": "aaa",
                "label": "This is an inline input field"
            }
        };
        for (let i = 0; i < 3; i++) {
            console.log('ssdfasfd');
            let html_row = `<div class="row">
                <div class="col s12">
                    ${dictionary["prompt1"]["label"]}
                    <div class="input-field inline">
                    <input type="range" class="bingoSlider" id="${dictionary["prompt1"]["key"]}" min="0" max="24" value="4" />
                    <!-- <input id="email" type="email" class="validate"> -->
                    <label for="email" data-error="wrong" data-success="right">label</label>
                    </div>
                </div>
                </div>
            `;
            const target = document.getElementById("bingogenerator");
            target.insertAdjacentHTML("beforeend", html_row);
        }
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
