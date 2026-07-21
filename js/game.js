
let rigaScelta1 = -1;
let colScelta1 = -1;
let simboloScelta1 = "";

let rigaScelta2 = -1;
let colScelta2 = -1;
let simboloScelta2 = "";

let coppieTrovate = 0;
let bloccoClick = false;

let simboloMatrix = [
    ["", "", "", ""],
    ["", "", "", ""],
    ["", "", "", ""]
];

window.onload = function() {
    inizializzaGioco();
};

function inizializzaGioco() {
    coppieTrovate = 0;
    rigaScelta1 = -1;
    colScelta1 = -1;
    simboloScelta1 = "";
    rigaScelta2 = -1;
    colScelta2 = -1;
    simboloScelta2 = "";
    bloccoClick = false;

    document.getElementById("btn-reset").style.display = "none";
    document.getElementById("messaggio-turno").innerHTML = "Trova le coppie!";

    let lista = ["A", "A", "B", "B", "C", "C", "D", "D", "E", "E", "F", "F"];

    for (let i = 0; i < lista.length; i++) {
        let j = Math.floor(Math.random() * lista.length);
        let temp = lista[i];
        lista[i] = lista[j];
        lista[j] = temp;
    }

    let k = 0;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 4; j++) {
            simboloMatrix[i][j] = lista[k];
            k++;

            let btn = document.getElementById("cell-" + i + "-" + j);
            if (btn) {
                btn.innerHTML = "?";
                btn.disabled = false;
                btn.className = "btn btn-secondary w-100 py-4 fs-2";
            }
        }
    }
}

function selezionaCarta(r, c) {
    if (bloccoClick) return;

    let btn = document.getElementById("cell-" + r + "-" + c);

    if (rigaScelta1 === -1) {
        rigaScelta1 = r;
        colScelta1 = c;
        simboloScelta1 = simboloMatrix[r][c];

        btn.innerHTML = simboloScelta1;
        btn.className = "btn btn-light w-100 py-4 fs-2";
    } 
    else if (!(rigaScelta1 === r && colScelta1 === c)) {
        rigaScelta2 = r;
        colScelta2 = c;
        simboloScelta2 = simboloMatrix[r][c];

        btn.innerHTML = simboloScelta2;
        btn.className = "btn btn-light w-100 py-4 fs-2";

        bloccoClick = true;
        checkCoppia();
    }
}

function checkCoppia() {
    let btn1 = document.getElementById("cell-" + rigaScelta1 + "-" + colScelta1);
    let btn2 = document.getElementById("cell-" + rigaScelta2 + "-" + colScelta2);

    if (simboloScelta1 === simboloScelta2) {
        btn1.className = "btn btn-success w-100 py-4 fs-2";
        btn2.className = "btn btn-success w-100 py-4 fs-2";

        btn1.disabled = true;
        btn2.disabled = true;

        coppieTrovate++;
        pulisciScelte();

        if (coppieTrovate === 6) {
            document.getElementById("messaggio-turno").innerHTML = "Hai Vinto! Complimenti!";
            document.getElementById("btn-reset").style.display = "inline-block";
        }
    } else {
        setTimeout(function() {
            btn1.innerHTML = "?";
            btn2.innerHTML = "?";

            btn1.className = "btn btn-secondary w-100 py-4 fs-2";
            btn2.className = "btn btn-secondary w-100 py-4 fs-2";

            pulisciScelte();
        }, 1000);
    }
}

function pulisciScelte() {
    rigaScelta1 = -1;
    colScelta1 = -1;
    simboloScelta1 = "";
    rigaScelta2 = -1;
    colScelta2 = -1;
    simboloScelta2 = "";
    bloccoClick = false;
}