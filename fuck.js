let height = 0;
let width = 0;
let basesize = 0;

// test gif 244 x 106

function box() {
    height = window.innerHeight;
    width = window.innerWidth;
    
    if (width < height) {
        document.getElementById("boxincenter").style.height = `90vw`;
        document.getElementById("boxincenter").style.width = `90vw`;

        basesize = Math.round(((width / 2) / 3) / 5);
    } else {
        document.getElementById("boxincenter").style.height = `90vh`;
        document.getElementById("boxincenter").style.width = `90vh`;

        basesize = Math.round((((height / 2) / 3) / 5));
    }

    document.getElementById("test").style.fontSize = `${basesize}px`;

}

setInterval(box, 0);