function badbeach() {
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
document.getElementById("badbeachbutton").addEventListener("click", badbeach);
