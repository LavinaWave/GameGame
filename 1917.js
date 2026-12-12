
const mole = document.querySelectorAll(".field img");
let timename = 16;
let score = 0;
let misses = 0;
let moletimer = null;
let Gametimer;
let flag = false;

document.getElementById("username-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    document.getElementById("WriteName").textContent = "Player: " + username;
    document.getElementById("profile").style.display = "none";
    document.getElementById("game").style.display = "block";
});

function ChangeMole() {
    mole.forEach(m => {
        m.src = "forgamemole.png";
        m.id = "moledown";
    });
    const mola = mole[Math.floor(Math.random() * mole.length)];
    mola.src = "foorgamedog.png";
    mola.id = "moleup";
}
function YouMissed(){
    misses++;
    document.getElementById("result").textContent = "Miss";
    ChangeMole();
}
function restartmoletimer() {
    clearInterval(moletimer);
    moletimer = setInterval(YouMissed, 500);
}


mole.forEach(m => {
    m.addEventListener("click", function () {
        if (!flag)
        {
            return;
        }
        if (m.id === "moleup") {
            score++;
            ChangeMole();
            restartmoletimer();
            document.getElementById("result").textContent = "Hit";
        }
        else if (m.id === "moledown") {
            misses++;
            document.getElementById("result").textContent = "Miss";
        }
    });
});

document.getElementById("start-button").addEventListener("click", function () {
    document.getElementById("start-button").disabled = true;
    document.getElementById("start-button").style.display = "none";
    document.getElementById("result").textContent = "\u00A0";
    flag = true;
    ChangeMole();
    restartmoletimer();


    Gametimer = setInterval(() => {


        timename--;
        document.getElementById("seconds").textContent = timename + " seconds left";

        if (timename <= 0) {
            clearInterval(Gametimer);
            clearInterval(moletimer);
            Gametimer = 0;
            moletimer = 0;
            timename = 16;
            flag = false;
            document.getElementById("start-button").style.display = "";
            document.getElementById("start-button").disabled = false;
            document.getElementById("seconds").textContent = "";
            document.getElementById("result").textContent = "GAME OVER! " + score + " Hits and " + misses + " Misses. Score: " + (score / (misses + score) * 100).toFixed(2) + "%";
            score = 0;
            misses = 0;

            mole.forEach(m => {
                m.src = "forgamemole.png";
                m.id = "moledown";
            });
        }
    }, 1000);


    console.log("Game started!");
    // You can add your game initialization code here
});




