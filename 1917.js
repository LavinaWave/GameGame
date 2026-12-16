
const mole = document.querySelectorAll(".field img");
let timename = 16;
let score = 0;
let misses = 0;
let moletimer = null;
let Gametimer;
let flag = false;
let username = localStorage.getItem("username") || null;
const audio = new Audio("improved-bonk-sound.mp3");
const audio2 = new Audio("missed-punch.mp3");

const Menu = [
    {title: "Profile", section: "profile"},
    {title: "Game", section: "game"},
    {title: "High Scores", section: "high-score"}
]

function LetsShowOnlyoneOfThisThings(section) {
    if (section == "game" && !localStorage.getItem("username")) {
        section = "profile";
    }
    Menu.forEach(item => {
        document.getElementById(item.section).classList.add("hidden");
    });
    document.getElementById(section).classList.remove("hidden");

    if (section == "high-score") {
        ShowScores();
    }
}
function CreateMenu() {

    Menu.forEach(item => {
    const button = document.createElement("button");
    button.textContent = item.title;
    button.addEventListener("click", () => {
        LetsShowOnlyoneOfThisThings(item.section);

    });
    document.getElementById("nav").appendChild(button);
});
}

function SaveUsername() {
 
    username = document.getElementById("username").value;
    localStorage.setItem("username", username);
    document.getElementById("WriteName").textContent = "Player: " + username;
    LetsShowOnlyoneOfThisThings("game");
}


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
function SaveScore(score) {
    const scoreData = {
        username: username,
        score: score + "%",  
        date: new Date().toISOString()
    };
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    scores.push(scoreData);
    localStorage.setItem("scores", JSON.stringify(scores));
}
function ShowScores() {
    const scores = JSON.parse(localStorage.getItem("scores")) || [];
    scores.sort((a, b) => 
    {
        if (a.score === b.score) {
            return 0;
        }
        else if (a.score < b.score) {
            return 1;
        }
        else {
            return -1;
        }
    });
    const scoreList = document.getElementById("score-list");
    scoreList.textContent = "";
    scores.forEach(score => {
        const li = document.createElement("li");
        li.textContent = `${score.username}: ${score.score} (${new Date(score.date).toLocaleString()})`;
        scoreList.appendChild(li);
    });
}


mole.forEach(m => {
    m.addEventListener("click", function () {
        if (!flag)
        {
            return;
        }
        if (m.id === "moleup") {
            score++;
            audio.play();
            ChangeMole();
            restartmoletimer();
            document.getElementById("result").textContent = "Hit";
        }
        else if (m.id === "moledown") {
            misses++;
            audio2.play();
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
            SaveScore((score / (misses + score) * 100).toFixed(2));
            ShowScores();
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

 ShowScores();
    CreateMenu(); 
    document.getElementById("username-form").addEventListener("submit", SaveUsername);
    if (username) {
        document.getElementById("WriteName").textContent = "Player: " + username;
    }
    LetsShowOnlyoneOfThisThings("game");
    




