console.log("script.js loaded")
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
}
let photo_num = 1
function imageswap() {
    console.log("imageswap ran");
    photo_num = photo_num + 1
    if (photo_num === 4) {
        photo_num = 1
    }
    const current_photo = document.getElementById("actualphoto")
    current_photo.src = "beach" + photo_num + ".jpg"
}
let bbb = document.getElementById("badbeachbutton")
if (bbb) {
    bbb.addEventListener("click", badbeach);
}
let photo = document.getElementById("photo")
if (photo) {
    photo.addEventListener("click", imageswap);
}
console.log("script.js finished loading")