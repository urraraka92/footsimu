
let timer = null;
let minute = 0;
let running = false;

let score = [0, 0];
let stats = {
  shots: [0, 0],
  shotsOn: [0, 0],
  corners: [0, 0],
  yellow: [0, 0]
};

let teams = ["", ""];

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function comment(message, event = "⚽") {
  const box = document.getElementById("commentary");

  const welcome = box.querySelector(".welcome");
  if (welcome) welcome.remove();

  const item = document.createElement("div");
  item.className = "event";

  const time = document.createElement("strong");
  time.textContent = minute + "' ";

  item.append(time, document.createTextNode(event + " " + message));
  box.prepend(item);
}

function updateScore() {
  document.getElementById("score1").textContent = score[0];
  document.getElementById("score2").textContent = score[1];
  document.getElementById("minute").textContent = minute + "'";
}

function updateStats() {
  let possession = random(42, 58);

  document.getElementById("pos1").textContent = possession + "%";
  document.getElementById("pos2").textContent = (100 - possession) + "%";
  document.getElementById("posBar").style.width = possession + "%";

  ["shots", "shotsOn", "corners", "yellow"].forEach(key => {
    document.getElementById(key + "1").textContent = stats[key][0];
    document.getElementById(key + "2").textContent = stats[key][1];
  });
}

function simulateEvent() {
  let team = random(0, 1);
  let events = [
    "Belle action offensive !",
    "Tentative de tir !",
    "Le gardien réalise un bel arrêt !",
    "Le ballon passe juste à côté !",
    "Une belle occasion pour " + teams[team] + " !",
    "Le milieu récupère le ballon !"
  ];

  let chance = Math.random();

  if (chance < 0.12) {
    stats.shots[team]++;
    stats.shotsOn[team]++;

    if (Math.random() < 0.32) {
      score[team]++;
      comment("BUUUUT ! " + teams[team] + " marque !", "🥅");
    } else {
      comment("Tir cadré de " + teams[team] + ", arrêté par le gardien !", "🧤");
    }

  } else if (chance < 0.32) {
    stats.shots[team]++;
    comment("Tir non cadré de " + teams[team] + ".", "⚽");

  } else if (chance < 0.38) {
    stats.corners[team]++;
    comment("Corner pour " + teams[team] + ".", "🚩");

  } else if (chance < 0.42) {
    stats.yellow[team]++;
    comment("Carton jaune pour " + teams[team] + " !", "🟨");

  } else {
    comment(events[random(0, events.length - 1)], "📢");
  }

  updateScore();
  updateStats();
}

function startMatch() {
  if (running) return;

  teams[0] = document.getElementById("team1").value;
  teams[1] = document.getElementById("team2").value;

  if (teams[0] === teams[1]) {
    alert("Choisis deux équipes différentes !");
    return;
  }

  resetData();

  running = true;
  document.getElementById("team1").disabled = true;
  document.getElementById("team2").disabled = true;
  document.getElementById("startBtn").disabled = true;

  document.getElementById("name1").textContent = teams[0];
  document.getElementById("name2").textContent = teams[1];

  document.getElementById("status").textContent = "🔴 MATCH EN COURS";

  comment("Coup d'envoi ! Le match commence.", "🏁");

  // Une minute de jeu simulée toutes les 300 ms
  timer = setInterval(() => {
    minute++;

    if (minute === 46) {
      comment("C'est la mi-temps !", "⏸️");
    }

    if (minute <= 90 && minute !== 46) {
      if (Math.random() < 0.7) {
        simulateEvent();
      }
    }

    updateScore();
    updateStats();

    if (minute >= 90) {
      finishMatch();
    }

  }, 300);
}

function finishMatch() {
  clearInterval(timer);
  running = false;

  document.getElementById("status").textContent = "🏁 MATCH TERMINÉ";

  let winner = score[0] > score[1]
    ? teams[0]
    : score[1] > score[0]
    ? teams[1]
    : "Match nul";

  comment("Fin du match ! Résultat : " +
    score[0] + " - " + score[1] + ". " +
    (winner === "Match nul" ? "Match nul !" : "Victoire de " + winner + " !"),
    "🏆");

  document.getElementById("startBtn").disabled = false;
  document.getElementById("startBtn").textContent = "▶ REJOUER";
  document.getElementById("team1").disabled = false;
  document.getElementById("team2").disabled = false;
}

function resetData() {
  clearInterval(timer);

  minute = 0;
  score = [0, 0];

  stats = {
    shots: [0, 0],
    shotsOn: [0, 0],
    corners: [0, 0],
    yellow: [0, 0]
  };

  document.getElementById("commentary").innerHTML = "";
  document.getElementById("startBtn").textContent = "▶ MATCH EN COURS";

  updateScore();
  updateStats();
}

function resetMatch() {
  clearInterval(timer);

  running = false;

  resetData();

  document.getElementById("status").textContent = "EN ATTENTE";
  document.getElementById("name1").textContent = "Real Madrid";
  document.getElementById("name2").textContent = "FC Barcelone";

  document.getElementById("team1").disabled = false;
  document.getElementById("team2").disabled = false;
  document.getElementById("startBtn").disabled = false;
  document.getElementById("startBtn").textContent = "▶ LANCER LE MATCH";

  document.getElementById("commentary").innerHTML =
    '<p class="welcome">Les commentaires apparaîtront ici au lancement du match.</p>';
}
