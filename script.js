const translations = {
  en: {
    welcome: "Welcome back,",
    arjun: "Arjun!",
    teacherBtn: "Teacher Dashboard",
    math: "Mathematics",
    science: "Science",
    solarSystemTitle: "The Solar System",
    solarSystemDesc: "A space adventure!",
    startBtn: "Start Game",
    teacherDashboardTitle: "Teacher Dashboard",
    teacherDashboardDesc: "Track student progress and performance.",
    studentScores: "Student Scores",
    studentsEnrolled: "Students Enrolled",
    avgScore: "Average Score",
    topPerformer: "Top Performer",
    youWon: "You Won!",
    allCorrect: "You answered all questions correctly.",
    backToDash: "Back to Dashboard",
    yourProgress: "Your Progress",
    questionsCorrect: "questions correct",
    yourScore: "Your Score:",
    footerText: "© 2025 Stellar Academy. All Rights Reserved.",
    howToPlay: "How to Play",
    instructions:
      "Use the 'Thrust' button or Up arrow key to slow your descent. Use the left and right arrows to control direction. Land on the platform with a velocity of less than 1.5!",
    gotIt: "Got it!",
    planetLander: "Planet Lander",
    fuel: "Fuel:",
    velocity: "Velocity:",
    altitude: "Altitude:",
    thrust: "Thrust",
    winTitle: "Mission Accomplished!",
    winMessage: "You landed successfully! Great job mastering gravity!",
    failTitle: "Mission Failed!",
    failMessage:
      "The landing was too rough. Try to control your velocity next time.",
    playAgain: "Play Again",
  },
  hi: {
    welcome: "आपका स्वागत है,",
    arjun: "अर्जुन!",
    teacherBtn: "शिक्षक डैशबोर्ड",
    math: "गणित",
    science: "विज्ञान",
    solarSystemTitle: "सौर मंडल",
    solarSystemDesc: "एक अंतरिक्ष साहसिक कार्य!",
    startBtn: "खेल शुरू करें",
    teacherDashboardTitle: "शिक्षक डैशबोर्ड",
    teacherDashboardDesc: "छात्रों की प्रगति और प्रदर्शन को ट्रैक करें।",
    studentScores: "छात्रों के अंक",
    studentsEnrolled: "पंजीकृत छात्र",
    avgScore: "औसत अंक",
    topPerformer: "सर्वश्रेष्ठ प्रदर्शन करने वाला",
    youWon: "आप जीत गए!",
    allCorrect: "आपने सभी प्रश्नों का सही उत्तर दिया।",
    backToDash: "डैशबोर्ड पर वापस जाएं",
    yourProgress: "आपकी प्रगति",
    questionsCorrect: "सही प्रश्न",
    yourScore: "आपका स्कोर:",
    footerText: "© 2025 स्टेलर अकादमी। सर्वाधिकार सुरक्षित।",
    howToPlay: "कैसे खेलें",
    instructions:
      "अपनी गति कम करने के लिए 'प्रणोदन' बटन या ऊपर तीर कुंजी का उपयोग करें। दिशा को नियंत्रित करने के लिए बाएं और दाएं तीर कुंजियों का उपयोग करें। 1.5 से कम वेग के साथ प्लेटफॉर्म पर उतरें!",
    gotIt: "समझ गया!",
    planetLander: "ग्रह लैंडर",
    fuel: "ईंधन:",
    velocity: "वेग:",
    altitude: "ऊंचाई:",
    thrust: "प्रणोदन",
    winTitle: "मिशन पूरा हुआ!",
    winMessage:
      "आप सफलतापूर्वक उतरे! गुरुत्वाकर्षण में महारत हासिल करने के लिए बहुत अच्छा काम!",
    failTitle: "मिशन विफल!",
    failMessage:
      "उतरना बहुत कठिन था। अगली बार अपने वेग को नियंत्रित करने का प्रयास करें।",
    playAgain: "फिर से खेलें",
  },
};

let language = "en";

const studentDashboard = document.getElementById("student-dashboard");
const gameContainer = document.getElementById("game-container");
const teacherDashboard = document.getElementById("teacher-dashboard");
const solarSystemCard = document.getElementById("solar-system-card");
const startBtn = solarSystemCard.querySelector("button");
const teacherBtn = document.getElementById("teacher-btn");
const langToggleBtn = document.getElementById("lang-toggle");
const instructionsModal = document.getElementById("instructions-modal");
const instructionsModalCloseBtn = document.getElementById(
  "instructions-modal-close"
);
const gameoverModal = document.getElementById("gameover-modal");
const gameoverTitle = document.getElementById("gameover-title");
const gameoverMessage = document.getElementById("gameover-message");
const gameoverModalCloseBtn = document.getElementById("gameover-modal-close");

let scoresChart;

const mockStudentData = {
  labels: ["Arjun", "Priya", "Ravi", "Anjali", "Kunal"],
  scores: [90, 85, 95, 80, 75],
};

const updateLanguage = () => {
  const elements = document.querySelectorAll("[data-en]");
  elements.forEach((el) => {
    const enText = el.getAttribute("data-en");
    const hiText = el.getAttribute("data-hi");
    el.textContent = language === "en" ? enText : hiText;
  });
  langToggleBtn.textContent = language === "en" ? "हिन्दी" : "English";
};

const showSection = (section) => {
  studentDashboard.classList.add("hidden");
  gameContainer.classList.add("hidden");
  teacherDashboard.classList.add("hidden");
  section.classList.remove("hidden");
};

// Game Variables
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const fuelDisplay = document.getElementById("fuel-display");
const velocityDisplay = document.getElementById("velocity-display");
const altitudeDisplay = document.getElementById("altitude-display");
const thrustBtn = document.getElementById("thrust-btn");
const leftBtn = document.getElementById("left-btn");
const rightBtn = document.getElementById("right-btn");

let shipX, shipY, shipAngle;
let velX, velY;
let fuel;
const gravity = 0.05;
const thrustPower = 0.1;
const shipSize = 10;
const landingPadY = canvas.height - 30;
const landingPadX = canvas.width / 2;
const landingPadWidth = 60;
const safeVelocity = 1.5;
let isThrusting = false;
let isRotatingLeft = false;
let isRotatingRight = false;
let gameLoop;
let stars = [];

function initGame() {
  shipX = canvas.width / 2;
  shipY = 50;
  shipAngle = 0;
  velX = 0;
  velY = 0;
  fuel = 100;
  gameoverModal.classList.add("hidden");
  stars = [];
  for (let i = 0; i < 150; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5,
    });
  }
}

function drawStars() {
  ctx.fillStyle = "#ffffff";
  stars.forEach((star) => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawShip() {
  ctx.save();
  ctx.translate(shipX, shipY);
  ctx.rotate(shipAngle);
  ctx.strokeStyle = "#cbd5e1";
  ctx.fillStyle = "#475569";
  ctx.lineWidth = 1.5;

  // Main body
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cockpit
  ctx.fillStyle = "#a8c0d8";
  ctx.beginPath();
  ctx.arc(0, -10, 8, 0, Math.PI * 2);
  ctx.fill();

  // Wings
  ctx.fillStyle = "#475569";
  ctx.beginPath();
  ctx.moveTo(-15, 5);
  ctx.lineTo(-25, 10);
  ctx.lineTo(-15, 15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(15, 5);
  ctx.lineTo(25, 10);
  ctx.lineTo(15, 15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (isThrusting) {
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.moveTo(-10, 15);
    ctx.lineTo(10, 15);
    ctx.lineTo(0, 30);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawLandingPad() {
  ctx.fillStyle = "#22c55e";
  ctx.fillRect(
    landingPadX - landingPadWidth / 2,
    landingPadY,
    landingPadWidth,
    5
  );
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(landingPadX - landingPadWidth / 2 + 5, landingPadY + 5, 5, 10);
  ctx.fillRect(landingPadX + landingPadWidth / 2 - 10, landingPadY + 5, 5, 10);
}

function updateGame() {
  if (isThrusting && fuel > 0) {
    velX += Math.sin(shipAngle) * thrustPower;
    velY -= Math.cos(shipAngle) * thrustPower;
    fuel -= 0.5;
  }
  if (isRotatingLeft) {
    shipAngle -= 0.05;
  }
  if (isRotatingRight) {
    shipAngle += 0.05;
  }

  velY += gravity;
  shipX += velX;
  shipY += velY;

  const altitude = landingPadY - (shipY + 15);
  altitudeDisplay.textContent = `${Math.max(0, altitude).toFixed(1)} m`;
  fuelDisplay.textContent = `${Math.max(0, fuel).toFixed(0)}%`;
  velocityDisplay.textContent = `${Math.sqrt(velX * velX + velY * velY).toFixed(
    1
  )} m/s`;

  checkCollision();
}

function checkCollision() {
  const shipBottomY = shipY + 15;
  const shipTipX = shipX;

  if (shipBottomY >= landingPadY) {
    const isLandedOnPad =
      shipTipX >= landingPadX - landingPadWidth / 2 &&
      shipTipX <= landingPadX + landingPadWidth / 2;
    const landingVelocity = Math.sqrt(velX * velX + velY * velY);

    if (isLandedOnPad && landingVelocity < safeVelocity) {
      endGame(true);
    } else {
      endGame(false);
    }
  } else if (shipY < -50 || shipX < -50 || shipX > canvas.width + 50) {
    endGame(false);
  }
}

function endGame(success) {
  cancelAnimationFrame(gameLoop);
  thrustBtn.disabled = true;
  leftBtn.disabled = true;
  rightBtn.disabled = true;
  gameoverModal.classList.remove("hidden");

  if (success) {
    gameoverTitle.textContent = translations[language].winTitle;
    gameoverMessage.textContent = translations[language].winMessage;
  } else {
    gameoverTitle.textContent = translations[language].failTitle;
    gameoverMessage.textContent = translations[language].failMessage;
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawStars();
  drawLandingPad();
  drawShip();
  updateGame();
  gameLoop = requestAnimationFrame(animate);
}

startBtn.addEventListener("click", () => {
  showSection(gameContainer);
  initGame();
  animate();
  instructionsModal.classList.remove("hidden");
});

instructionsModalCloseBtn.addEventListener("click", () => {
  instructionsModal.classList.add("hidden");
  thrustBtn.disabled = false;
  leftBtn.disabled = false;
  rightBtn.disabled = false;
});

gameoverModalCloseBtn.addEventListener("click", () => {
  initGame();
  showSection(studentDashboard);
});

thrustBtn.addEventListener("mousedown", () => (isThrusting = true));
thrustBtn.addEventListener("mouseup", () => (isThrusting = false));
thrustBtn.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    isThrusting = true;
  },
  { passive: false }
);
thrustBtn.addEventListener("touchend", (e) => {
  e.preventDefault();
  isThrusting = false;
});

leftBtn.addEventListener("mousedown", () => (isRotatingLeft = true));
leftBtn.addEventListener("mouseup", () => (isRotatingLeft = false));
leftBtn.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    isRotatingLeft = true;
  },
  { passive: false }
);
leftBtn.addEventListener("touchend", (e) => {
  e.preventDefault();
  isRotatingLeft = false;
});

rightBtn.addEventListener("mousedown", () => (isRotatingRight = true));
rightBtn.addEventListener("mouseup", () => (isRotatingRight = false));
rightBtn.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    isRotatingRight = true;
  },
  { passive: false }
);
rightBtn.addEventListener("touchend", (e) => {
  e.preventDefault();
  isRotatingRight = false;
});

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") isThrusting = true;
  if (e.key === "ArrowLeft") isRotatingLeft = true;
  if (e.key === "ArrowRight") isRotatingRight = true;
});
document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowUp") isThrusting = false;
  if (e.key === "ArrowLeft") isRotatingLeft = false;
  if (e.key === "ArrowRight") isRotatingRight = false;
});

teacherBtn.addEventListener("click", () => {
  showSection(teacherDashboard);
  if (!scoresChart) {
    const ctxChart = document.getElementById("scoresChart").getContext("2d");
    scoresChart = new Chart(ctxChart, {
      type: "bar",
      data: {
        labels: mockStudentData.labels,
        datasets: [
          {
            label: language === "en" ? "Score" : "स्कोर",
            data: mockStudentData.scores,
            backgroundColor: "#3b82f6",
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) =>
                `${context.dataset.label}: ${context.parsed.y}`,
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            title: {
              display: true,
              text: language === "en" ? "Score" : "स्कोर",
              font: { family: "'Inter', sans-serif" },
              color: "#475569",
            },
            grid: { color: "#e2e8f0" },
            ticks: { color: "#475569" },
          },
          x: {
            grid: { display: false },
            ticks: { color: "#475569" },
          },
        },
      },
    });
  } else {
    scoresChart.data.datasets[0].label = language === "en" ? "Score" : "स्कोर";
    scoresChart.options.scales.y.title.text =
      language === "en" ? "Score" : "स्कोर";
    scoresChart.update();
  }
});

langToggleBtn.addEventListener("click", () => {
  language = language === "en" ? "hi" : "en";
  updateLanguage();
});

const subjectCards = document
  .getElementById("subject-cards")
  .querySelectorAll(".card-bg");
subjectCards.forEach((card) => {
  if (card.id !== "solar-system-card") {
    card.addEventListener("click", () => {
      const modal = document.getElementById("instructions-modal");
      modal.querySelector("h3").textContent = "Coming Soon!";
      modal.querySelector("p:nth-child(2)").textContent =
        "This module is under development.";
      modal.querySelector("p:nth-child(3)").classList.add("hidden");
      modal.querySelector("button").textContent = "OK";
      modal.classList.remove("hidden");
    });
  }
});

window.onload = () => {
  updateLanguage();
};
