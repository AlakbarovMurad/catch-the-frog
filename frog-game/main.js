const qur = document.querySelector('img');
const scc = document.querySelector('h1');
const tmm = document.querySelector('h2');
const a = document.querySelector('a');
const box = document.querySelector('.box');
const bt = document.querySelector('button');
const retry = document.querySelector('p');

let score = 0;
let count = 0;

function move() {
    const x = Math.floor(Math.random() * (window.innerWidth - qur.offsetWidth));
    const y = Math.floor(Math.random() * (window.innerHeight - qur.offsetHeight));
    qur.style.position = "fixed";
    qur.style.left = x + "px";
    qur.style.top = y + "px";
}

function start() {
    score = 0;
    count = 20;
    scc.textContent = `Score: ${score}`;
    tmm.textContent = `Time: ${count}`;
    bt.style.display = "none";
    box.style.display = "none";

    const interval = setInterval(() => {
        count--;
        tmm.textContent = `Time: ${count}`;
        if (count === 0) {
            clearInterval(interval);
            a.innerHTML = `Sənin xalın: <br> ${score}`;
            box.style.display = "block";
        }
    }, 1000);
}

qur.addEventListener('click', () => {
    if (count === 0) return; // oyun getmirsə, xal yazılmır
    score += 20;
    scc.textContent = `Score: ${score}`;
    move();
});

bt.addEventListener('click', start);
retry.addEventListener('click', start);