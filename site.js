// Faz a caixinha se mover para os lados
let box = document.getElementById("box");
let position = 0;
let direction = 1;

function animar() {
    if (position > 100 || position < 0) {
        direction *= -1;
    }
    position += direction * 2;
    box.style.left = position + "px";
    requestAnimationFrame(animar);
}

animar();

