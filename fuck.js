let height = 0;
let width = 0;
let hn = 0;
let wn = 0;

// test gif 244 x 106

function box() {
    height = window.innerHeight;
    width = window.innerWidth;
    
    if (width < height) {
        document.getElementById("boxincenter").style.height = `90vw`;
        document.getElementById("boxincenter").style.width = `90vw`;

        
    } else {
        document.getElementById("boxincenter").style.height = `90vh`;
        document.getElementById("boxincenter").style.width = `90vh`;
    }
}

setInterval(box, 0);