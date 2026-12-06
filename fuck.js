let height = 0;
let width = 0;
let hn = 0;
let wn = 0;

// test gif 244 x 106

function box() {
    height = window.innerHeight;
    height *= 0.90;
    width = window.innerWidth;
    width *= 0.90;


    if (width < height) {
        document.getElementById("boxincenter").style.height = `${width}px`;
        document.getElementById("boxincenter").style.width = `${width}px`;
    } else {
        document.getElementById("boxincenter").style.height = `${height}px`;
        document.getElementById("boxincenter").style.width = `${height}px`;
    }
}

setInterval(box, 0);