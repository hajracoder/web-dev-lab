let color = [
    "#FF5733",
    "#33FF57",
    "#3357FF",
    "#F333FF",
    "#33FFF5"
];
let num = 0;
function colorChanger() {
    let box
    box = document.getElementById("box")
    box.style.backgroundColor = color[num]

    num++
    if (num === color.length) {
        num = 0
    }
}

colorChanger()