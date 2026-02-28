const subtitle1Text = "Transforming Data into Intelligent Decisions";
const subtitle2Text = "AI doesn’t think like humans. It thinks with humans";

const subtitle1 = document.getElementById("subtitle1");
const subtitle2 = document.getElementById("subtitle2");

function typeWriter(element, text, speed, callback) {
    let i = 0;
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else if (callback) {
            callback();
        }
    }
    typing();
}

document.addEventListener("DOMContentLoaded", function () {

    // First subtitle types
    typeWriter(subtitle1, subtitle1Text, 50, function () {

        // After first finishes, second starts
        typeWriter(subtitle2, subtitle2Text, 50);

    });

});
