console.log("script.js loaded")

// badbeach on about
function badbeach() {
    console.log("badbeach ran");
    const badbeachtext = "BAD BEACH! BEACH BAD! BAD BEACH! BEACH BAD! BAD BAD BAD! <br>BAD BEACH! BEACH BAD! BAD BEACH! BEACH BAD! BAD BAD BAD!"
    document.getElementById("about1").innerHTML = badbeachtext;
    document.getElementById("about2").innerHTML = badbeachtext;
    document.getElementById("title").innerHTML = "About <em>the <b>BAD BAD BAD</b> Beach</em>";
    document.getElementById("hi").style.color = "red";
    document.getElementById("hi").style.background = "#2B0000";
    document.getElementById("hi2").style.background = "#2B0000";
    document.getElementById("badbeachbutton").style.display = "none";
    document.getElementById("footer").style.display = "none";
    setTimeout(() => {
        alert("BAD BEACH! BEACH BAD! BAD BEACH! BEACH BAD! BAD BAD BAD! BAD BEACH! BEACH BAD! BAD BEACH! BEACH BAD! BAD BAD BAD!");
    }, 1500);
    console.log("badbeach finished");
}

// image swap on index
let photo_num = 1
function imageswap() {
    console.log("imageswap ran");
    photo_num = photo_num + 1
    if (photo_num === 4) {
        photo_num = 1
    }
    const current_photo = document.getElementById("actualphoto")
    current_photo.src = "beach" + photo_num + ".jpg"
    console.log("imageswap finished");
}
// beach calc on index
function calcfunction() {
    console.log("calc ran")
    let input_amount = prompt("How many times have you went to the beach?");
    let amount = Number(input_amount);
    if (isNaN(amount)) {
        alert("That's not a number!");
        return;
    }
    let input_time = prompt("How much time did you spend on the beach per day? (In hours)");
    let time = Number(input_time);
    if (isNaN(time)) {
        alert("That's not a number!");
        return;
    }
    let ans = Number(amount * time);
    alert("And the answer is...");
    if(ans < 4) {
        alert("You have spent " + String(ans) + " hours on the beach! That's not too much...");
    }
    if(ans < 10) {
        if(ans > 4) {
            alert("You have spent " + String(ans) + " hours on the beach! That's pretty good!");
        }
    }
    if(ans > 10) {
        alert("You have spent " + String(ans) + " hours on the beach! That's a lot of beach time!");
    }
    console.log("calc finished")
}

// button handling
let bbb = document.getElementById("badbeachbutton")
if (bbb) {
    bbb.addEventListener("click", badbeach);
    console.log("badbeach button handler loaded");
}
let photo = document.getElementById("photo")
if (photo) {
    photo.addEventListener("click", imageswap);
    console.log("imageswap button handler loaded");
}
let calc = document.getElementById("calcbutton")
if (calc) {
    calc.addEventListener("click", calcfunction);
    console.log("calc button handler loaded");
}

console.log("script.js finished loading")