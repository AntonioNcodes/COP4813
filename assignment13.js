/*
 ==========================================
   SECRETS OF ANCIENT EGYPT
   COP4813 - ASSIGNMENT 13
   Three-Level Educational Adventure
========================================== */

// HTML ELEMENTS

const titleScreen = document.getElementById("title-screen");
const gameScreen = document.getElementById("game-screen");

const startButton = document.getElementById("start-button");
const journalButton = document.getElementById("journal-button");

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");
const artifactsDisplay = document.getElementById("artifacts");
const gameMessage = document.getElementById("game-message");

const ankhDisplay = document.getElementById("ankh-count");
const papyrusDisplay = document.getElementById("papyrus-count");
const scarabDisplay = document.getElementById("scarab-count");
const treasuresDisplay = document.getElementById("treasures-collected");

const levelName = document.getElementById("level-name");
const levelDescription = document.getElementById("level-description");
const levelNumber = document.getElementById("level-number");

const questionPanel = document.getElementById("question-panel");
const questionArtifact = document.getElementById("question-artifact");
const questionTitle = document.getElementById("question-title");
const questionImage = document.getElementById("question-image");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const answerFeedback = document.getElementById("answer-feedback");
const continueButton = document.getElementById("continue-button");


// SMALLER QUESTION PHOTOS

questionImage.style.width = "130px";
questionImage.style.maxWidth = "100%";
questionImage.style.height = "95px";
questionImage.style.objectFit = "contain";
questionImage.style.display = "block";
questionImage.style.margin = "10px auto";
questionImage.style.borderRadius = "10px";

questionImage.onerror = function () {
    questionImage.style.display = "none";
    questionImage.alt = "Historical photo could not be loaded.";
};

questionImage.onload = function () {
    questionImage.style.display = "block";
};


// GAME SETTINGS

const worldWidth = 2600;
const groundY = 385;
const gravity = 0.65;

let score = 0;
let lives = 3;
let collectedCount = 0;
let currentLevel = 0;

let gameRunning = false;
let questionActive = false;
let journalOpen = false;
let endPanelOpen = false;

let animationId = null;
let cameraX = 0;
let keys = {};

let activeArtifact = null;
let currentEndPanel = null;

let journalEntries = [];


// INVENTORY

let inventory = {
    Ankh: 0,
    Papyrus: 0,
    Scarab: 0
};


// PLAYER

const player = {
    x: 70,
    y: groundY - 48,
    width: 34,
    height: 48,
    speed: 4,
    velocityY: 0,
    jumping: false
};


// IMAGE LINKS

const images = {
    ankh: "https://commons.wikimedia.org/wiki/Special:FilePath/Ankh.svg",
    papyrus: "https://commons.wikimedia.org/wiki/Special:FilePath/Papyrus_plant.jpg",
    scarab: "https://commons.wikimedia.org/wiki/Special:FilePath/Scarab_beetle.jpg",
    nile: "https://commons.wikimedia.org/wiki/Special:FilePath/Nile_River.jpg",
    pyramids: "https://commons.wikimedia.org/wiki/Special:FilePath/Great_Pyramid_of_Giza.jpg",
    hieroglyphics: "https://commons.wikimedia.org/wiki/Special:FilePath/Egyptian_Hieroglyphs.jpg",
    rosetta: "https://commons.wikimedia.org/wiki/Special:FilePath/Rosetta_Stone%2C_British_Museum.jpg",
    tutankhamun: "https://commons.wikimedia.org/wiki/Special:FilePath/Golden_mask_of_Tutankhamun.jpg",
    valley: "https://commons.wikimedia.org/wiki/Special:FilePath/Valley_of_the_Kings.jpg"
};


// LEVELS AND HISTORICAL QUESTIONS

const levels = [

    {
        name: "Desert of Secrets",
        description: "Explore the Egyptian desert and discover ancient treasures.",
        background: "#e7bd78",

        artifacts: [
            {
                x: 350,
                name: "Ankh",
                symbol: "☥",
                question: "What did the Ankh symbolize in Ancient Egypt?",
                options: ["Life", "War", "Farming", "Wealth"],
                answer: 0,
                fact: "The Ankh was an ancient Egyptian symbol associated with life and immortality.",
                image: images.ankh
            },
            {
                x: 800,
                name: "Papyrus",
                symbol: "📜",
                question: "What plant was used to make papyrus?",
                options: ["Palm tree", "Papyrus plant", "Olive tree", "Cedar tree"],
                answer: 1,
                fact: "Ancient Egyptians made a writing material called papyrus from a plant that grew along the Nile River.",
                image: images.papyrus
            },
            {
                x: 1250,
                name: "Scarab",
                symbol: "🪲",
                question: "What was the scarab beetle associated with?",
                options: ["Ocean travel", "War", "Rebirth and renewal", "Farming"],
                answer: 2,
                fact: "The scarab beetle was an important symbol associated with rebirth and renewal.",
                image: images.scarab
            },
            {
                x: 1700,
                name: "Papyrus",
                symbol: "📜",
                question: "Which river was essential to ancient Egyptian civilization?",
                options: ["Amazon", "Nile", "Mississippi", "Danube"],
                answer: 1,
                fact: "The Nile River provided water, transportation, and fertile soil for farming.",
                image: images.nile
            },
            {
                x: 2150,
                name: "Ankh",
                symbol: "☥",
                question: "What were the large pyramids mainly built as?",
                options: ["Markets", "Schools", "Tombs", "Farms"],
                answer: 2,
                fact: "Many Egyptian pyramids were built as royal tombs for pharaohs.",
                image: images.pyramids
            }
        ]
    },

    {
        name: "Temple of Knowledge",
        description: "Enter an ancient temple and learn about Egyptian culture and writing.",
        background: "#c69a60",

        artifacts: [
            {
                x: 350,
                name: "Papyrus",
                symbol: "📜",
                question: "What were hieroglyphics?",
                options: ["A type of food", "A writing system", "A musical instrument", "A building"],
                answer: 1,
                fact: "Hieroglyphics were a writing system that used pictures and symbols.",
                image: images.hieroglyphics
            },
            {
                x: 800,
                name: "Ankh",
                symbol: "☥",
                question: "Who was the ancient Egyptian sun god?",
                options: ["Ra", "Osiris", "Anubis", "Horus"],
                answer: 0,
                fact: "Ra was an important ancient Egyptian sun god.",
                image: images.hieroglyphics
            },
            {
                x: 1250,
                name: "Scarab",
                symbol: "🪲",
                question: "What was the main purpose of the Rosetta Stone?",
                options: ["Build pyramids", "Translate hieroglyphics", "Store food", "Measure land"],
                answer: 1,
                fact: "The Rosetta Stone helped researchers understand Egyptian hieroglyphics.",
                image: images.rosetta
            },
            {
                x: 1700,
                name: "Papyrus",
                symbol: "📜",
                question: "What was the main role of a scribe?",
                options: ["Write and record information", "Build boats", "Grow crops", "Train soldiers"],
                answer: 0,
                fact: "Scribes were trained writers who recorded information and important documents.",
                image: images.hieroglyphics
            },
            {
                x: 2150,
                name: "Ankh",
                symbol: "☥",
                question: "Which animal was closely associated with the god Anubis?",
                options: ["Lion", "Jackal", "Eagle", "Horse"],
                answer: 1,
                fact: "Anubis was commonly depicted with the head of a jackal and was associated with mummification.",
                image: images.hieroglyphics
            }
        ]
    },

    {
        name: "Pharaoh's Tomb",
        description: "Explore the royal tomb and uncover the final secrets of Ancient Egypt.",
        background: "#8e765b",

        artifacts: [
            {
                x: 350,
                name: "Scarab",
                symbol: "🪲",
                question: "What was the purpose of mummification?",
                options: ["Prepare the body for the afterlife", "Prepare for battle", "Celebrate a festival", "Build a home"],
                answer: 0,
                fact: "Mummification preserved bodies because ancient Egyptians believed in an afterlife.",
                image: images.tutankhamun
            },
            {
                x: 800,
                name: "Ankh",
                symbol: "☥",
                question: "What was the title of an ancient Egyptian ruler?",
                options: ["Senator", "Emperor", "Pharaoh", "Knight"],
                answer: 2,
                fact: "The pharaoh was the ruler of ancient Egypt.",
                image: images.tutankhamun
            },
            {
                x: 1250,
                name: "Papyrus",
                symbol: "📜",
                question: "Who was Tutankhamun?",
                options: ["A famous pharaoh", "A Roman general", "A Greek philosopher", "A builder"],
                answer: 0,
                fact: "Tutankhamun was a young Egyptian pharaoh whose tomb was discovered in 1922.",
                image: images.tutankhamun
            },
            {
                x: 1700,
                name: "Scarab",
                symbol: "🪲",
                question: "What was placed inside some ancient Egyptian tombs?",
                options: ["Modern computers", "Food and valuable objects", "Cars", "Electric lights"],
                answer: 1,
                fact: "Some tombs contained food, jewelry, furniture, and other objects for the afterlife.",
                image: images.tutankhamun
            },
            {
                x: 2150,
                name: "Ankh",
                symbol: "☥",
                question: "What was the Valley of the Kings used for?",
                options: ["Growing crops", "Royal burials", "Trading boats", "Building schools"],
                answer: 1,
                fact: "The Valley of the Kings was a burial site for many New Kingdom pharaohs.",
                image: images.valley
            }
        ]
    }
];


// CURRENT LEVEL ARTIFACTS

function getArtifacts() {
    return levels[currentLevel].artifacts;
}


// OBSTACLES

const obstacles = [
    { x: 575, width: 45, height: 38, solved: false },
    { x: 1025, width: 50, height: 42, solved: false },
    { x: 1475, width: 55, height: 40, solved: false },
    { x: 1925, width: 45, height: 38, solved: false }
];

// EDUCATIONAL CHALLENGES THAT UNLOCK THE STONE GATES
// Each level has four short history questions.

const obstacleChallenges = [
    // LEVEL 1: DESERT OF SECRETS
    [
        {
            name: "Nile River Gate",
            symbol: "🌊",
            question: "Why was the Nile River important to ancient Egyptians?",
            options: ["It provided water and fertile soil", "It kept the desert cold", "It connected Egypt to the ocean", "It created mountains"],
            answer: 0,
            fact: "The Nile provided water, transportation, and fertile soil that helped farming communities grow.",
            image: images.nile
        },
        {
            name: "Pyramid Gate",
            symbol: "🔺",
            question: "What was the main purpose of many Egyptian pyramids?",
            options: ["They were marketplaces", "They were royal tombs", "They were farms", "They were schools"],
            answer: 1,
            fact: "Many pyramids were built as royal tombs and were connected to Egyptian beliefs about the afterlife.",
            image: images.pyramids
        },
        {
            name: "Writing Gate",
            symbol: "📜",
            question: "What was papyrus used for in ancient Egypt?",
            options: ["Making weapons", "Building stone walls", "Making a writing material", "Making glass"],
            answer: 2,
            fact: "Papyrus was made from a plant that grew near the Nile and was used as a writing material.",
            image: images.papyrus
        },
        {
            name: "Life Symbol Gate",
            symbol: "☥",
            question: "Which symbol was associated with life in ancient Egypt?",
            options: ["The Ankh", "The pyramid", "The crown", "The boat"],
            answer: 0,
            fact: "The Ankh is an ancient Egyptian symbol associated with life and immortality.",
            image: images.ankh
        }
    ],

    // LEVEL 2: TEMPLE OF KNOWLEDGE
    [
        {
            name: "Hieroglyphics Gate",
            symbol: "𓂀",
            question: "What were hieroglyphics?",
            options: ["A type of building", "A system of writing using signs and symbols", "A farming tool", "A musical instrument"],
            answer: 1,
            fact: "Hieroglyphics were a writing system that used picture signs and other symbols.",
            image: images.hieroglyphics
        },
        {
            name: "Sun God Gate",
            symbol: "☀",
            question: "Which ancient Egyptian god was associated with the sun?",
            options: ["Anubis", "Osiris", "Ra", "Thoth"],
            answer: 2,
            fact: "Ra was an important sun god in ancient Egyptian religion.",
            image: images.hieroglyphics
        },
        {
            name: "Rosetta Stone Gate",
            symbol: "🪨",
            question: "Why was the Rosetta Stone important?",
            options: ["It helped scholars understand hieroglyphics", "It was used to build pyramids", "It was a royal throne", "It was a farming calendar"],
            answer: 0,
            fact: "The Rosetta Stone contained the same message in different scripts and helped scholars decipher hieroglyphics.",
            image: images.rosetta
        },
        {
            name: "Scribe Gate",
            symbol: "✍",
            question: "What did scribes do in ancient Egypt?",
            options: ["Only guarded temples", "Recorded information and documents", "Built every pyramid", "Led the army"],
            answer: 1,
            fact: "Scribes were trained writers who recorded information, accounts, and important documents.",
            image: images.hieroglyphics
        }
    ],

    // LEVEL 3: PHARAOH'S TOMB
    [
        {
            name: "Afterlife Gate",
            symbol: "⚱",
            question: "Why did ancient Egyptians practice mummification?",
            options: ["To prepare the body for the afterlife", "To prepare people for battle", "To celebrate the harvest", "To prevent people from traveling"],
            answer: 0,
            fact: "Mummification preserved the body because many ancient Egyptians believed in life after death.",
            image: images.tutankhamun
        },
        {
            name: "Pharaoh Gate",
            symbol: "👑",
            question: "Who was the pharaoh in ancient Egypt?",
            options: ["A farmer", "A merchant", "The ruler", "A soldier"],
            answer: 2,
            fact: "A pharaoh was the ruler of ancient Egypt and held religious and political authority.",
            image: images.tutankhamun
        },
        {
            name: "Tutankhamun Gate",
            symbol: "𓁹",
            question: "Why is Tutankhamun especially well known today?",
            options: ["He invented papyrus", "His tomb was discovered with many treasures", "He built the Nile River", "He founded Rome"],
            answer: 1,
            fact: "Tutankhamun was a young pharaoh whose tomb was discovered in 1922 with many valuable objects.",
            image: images.tutankhamun
        },
        {
            name: "Royal Burial Gate",
            symbol: "🏺",
            question: "What was the Valley of the Kings used for?",
            options: ["Growing crops", "Trading boats", "Royal burials", "Training horses"],
            answer: 2,
            fact: "The Valley of the Kings was a burial place for many pharaohs during Egypt's New Kingdom.",
            image: images.valley
        }
    ]
];

// START GAME

startButton.addEventListener("click", startGame);

function startGame() {

    score = 0;
    lives = 3;
    collectedCount = 0;
    currentLevel = 0;

    inventory = {
        Ankh: 0,
        Papyrus: 0,
        Scarab: 0
    };

    journalEntries = [];

    player.x = 70;
    player.y = groundY - player.height;
    player.velocityY = 0;
    player.jumping = false;

    cameraX = 0;
    keys = {};

    questionActive = false;
    journalOpen = false;
    endPanelOpen = false;
    activeArtifact = null;

    levels.forEach(level => {
        level.artifacts.forEach(item => {
            item.collected = false;
        });
    });

    obstacles.forEach(obstacle => {
        obstacle.solved = false;
    });

    questionPanel.hidden = true;
    continueButton.hidden = true;

    if (currentEndPanel) {
        currentEndPanel.remove();
        currentEndPanel = null;
    }

    titleScreen.hidden = true;
    gameScreen.hidden = false;

    gameRunning = true;

    updateLevelDisplay();
    updateDisplay();

    gameMessage.textContent =
        "Your adventure begins! Find five treasures and answer the knowledge gates to explore each level.";

    cancelAnimationFrame(animationId);
    gameLoop();
}


// LEVEL DISPLAY

function updateLevelDisplay() {

    const level = levels[currentLevel];

    levelName.textContent = level.name;
    levelDescription.textContent = level.description;
    levelNumber.textContent = currentLevel + 1;
}


// KEYBOARD CONTROLS

window.addEventListener("keydown", function(event) {

    if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(event.key)) {
        event.preventDefault();
    }

    if (!gameRunning || questionActive || journalOpen || endPanelOpen) {
        return;
    }

    keys[event.key.toLowerCase()] = true;
});

window.addEventListener("keyup", function(event) {
    keys[event.key.toLowerCase()] = false;
});


// PLAYER MOVEMENT

function movePlayer() {

    if (keys["arrowright"] || keys["d"]) {
        player.x += player.speed;
    }

    if (keys["arrowleft"] || keys["a"]) {
        player.x -= player.speed;
    }

    if (
        (keys[" "] || keys["arrowup"] || keys["w"]) &&
        !player.jumping
    ) {
        player.velocityY = -12;
        player.jumping = true;
    }

    player.velocityY += gravity;
    player.y += player.velocityY;

    if (player.y + player.height >= groundY) {
        player.y = groundY - player.height;
        player.velocityY = 0;
        player.jumping = false;
    }

    player.x = Math.max(0, Math.min(player.x, worldWidth - player.width));

    cameraX = Math.max(
        0,
        Math.min(player.x - canvas.width / 2, worldWidth - canvas.width)
    );
}


// BACKGROUND

function drawBackground() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (currentLevel === 0) {
        drawDesert();
    } else if (currentLevel === 1) {
        drawTemple();
    } else if (currentLevel === 2) {
        drawTomb();
    }
}


// LEVEL 1: DESERT OF SECRETS

function drawDesert() {
    const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
    sky.addColorStop(0, "#65a9d1");
    sky.addColorStop(1, "#f5d69b");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Sun
    ctx.fillStyle = "#ffe6a1";
    ctx.beginPath();
    ctx.arc(760, 75, 42, 0, Math.PI * 2);
    ctx.fill();

    // Distant mountains
    ctx.fillStyle = "#c49a6c";
    ctx.beginPath();
    ctx.moveTo(0, 300);
    ctx.lineTo(180, 190);
    ctx.lineTo(360, 300);
    ctx.lineTo(550, 205);
    ctx.lineTo(760, 300);
    ctx.lineTo(900, 220);
    ctx.lineTo(900, 385);
    ctx.lineTo(0, 385);
    ctx.closePath();
    ctx.fill();

    // Pyramids
    drawPyramid(170 - cameraX * 0.4, 300, 180, 170);
    drawPyramid(650 - cameraX * 0.4, 300, 140, 155);
    drawPyramid(1100 - cameraX * 0.4, 300, 200, 180);
    drawPyramid(1750 - cameraX * 0.4, 300, 160, 165);

    // Desert ground
    ctx.fillStyle = "#d9ad68";
    ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

    ctx.fillStyle = "#a7773f";
    ctx.fillRect(0, groundY + 8, canvas.width, 8);

    // Sand details
    ctx.fillStyle = "#edc987";

    for (let i = 0; i < 12; i++) {
        const x = (i * 95 - cameraX * 0.7) % canvas.width;
        ctx.fillRect((x + canvas.width) % canvas.width, 420, 35, 3);
    }
}


// DRAW PYRAMIDS

function drawPyramid(x, y, width, height) {
    ctx.fillStyle = "#d7a34f";

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + width / 2, y - height);
    ctx.lineTo(x + width, y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#a97438";

    ctx.beginPath();
    ctx.moveTo(x + width / 2, y - height);
    ctx.lineTo(x + width, y);
    ctx.lineTo(x + width / 2, y);
    ctx.closePath();
    ctx.fill();
}


// LEVEL 2: TEMPLE OF KNOWLEDGE

function drawTemple() {
    const wall = ctx.createLinearGradient(0, 0, 0, canvas.height);
    wall.addColorStop(0, "#8d775b");
    wall.addColorStop(1, "#c1a477");

    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ceiling
    ctx.fillStyle = "#57452f";
    ctx.fillRect(0, 0, canvas.width, 65);

    // Wall panels
    for (let i = 0; i < 7; i++) {
        const x = i * 180 - (cameraX * 0.25 % 180);

        ctx.fillStyle = "#a88b61";
        ctx.fillRect(x, 85, 135, 230);

        ctx.strokeStyle = "#6d5538";
        ctx.lineWidth = 4;
        ctx.strokeRect(x, 85, 135, 230);

        // Decorative hieroglyph-style symbols
        ctx.fillStyle = "#59452f";
        ctx.font = "30px serif";
        ctx.fillText("☥", x + 15, 145);
        ctx.fillText("◎", x + 70, 200);
        ctx.fillText("△", x + 35, 265);
    }

    // Temple columns
    for (let i = 0; i < 5; i++) {
        const x = i * 230 - (cameraX * 0.35 % 230);

        ctx.fillStyle = "#e0c18b";
        ctx.fillRect(x + 15, 75, 42, 310);

        ctx.fillStyle = "#80613e";
        ctx.fillRect(x + 5, 75, 62, 20);
        ctx.fillRect(x + 5, 365, 62, 20);

        ctx.fillStyle = "#b18e5d";
        ctx.fillRect(x + 25, 95, 8, 265);
    }

    // Torches
    for (let i = 0; i < 4; i++) {
        const x = 120 + i * 260 - (cameraX * 0.35 % 260);

        ctx.fillStyle = "#593d25";
        ctx.fillRect(x, 205, 12, 45);

        ctx.fillStyle = "#ffb52e";
        ctx.beginPath();
        ctx.arc(x + 6, 195, 13, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff0a6";
        ctx.beginPath();
        ctx.arc(x + 6, 195, 6, 0, Math.PI * 2);
        ctx.fill();
    }

    // Stone floor
    ctx.fillStyle = "#756044";
    ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

    ctx.strokeStyle = "#b49a70";
    ctx.lineWidth = 2;

    for (let i = 0; i < 10; i++) {
        const x = i * 110 - (cameraX % 110);
        ctx.strokeRect(x, groundY + 10, 110, 55);
    }
}


// LEVEL 3: PHARAOH'S TOMB

function drawTomb() {
    const darkness = ctx.createLinearGradient(0, 0, 0, canvas.height);
    darkness.addColorStop(0, "#171521");
    darkness.addColorStop(1, "#55402f");

    ctx.fillStyle = darkness;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dark ceiling
    ctx.fillStyle = "#100f18";
    ctx.fillRect(0, 0, canvas.width, 75);

    // Tomb wall panels
    for (let i = 0; i < 7; i++) {
        const x = i * 180 - (cameraX * 0.25 % 180);

        ctx.fillStyle = "#42332c";
        ctx.fillRect(x, 90, 140, 225);

        ctx.strokeStyle = "#b18a43";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, 90, 140, 225);

        // Golden decorations
        ctx.fillStyle = "#e0b94f";
        ctx.font = "30px serif";
        ctx.fillText("☥", x + 15, 150);
        ctx.fillText("◇", x + 75, 210);
        ctx.fillText("◎", x + 40, 275);

        ctx.strokeStyle = "#c69b45";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 15, 165);
        ctx.lineTo(x + 120, 165);
        ctx.moveTo(x + 15, 235);
        ctx.lineTo(x + 120, 235);
        ctx.stroke();
    }

    // Tomb pillars
    for (let i = 0; i < 5; i++) {
        const x = i * 240 - (cameraX * 0.35 % 240);

        ctx.fillStyle = "#5b4937";
        ctx.fillRect(x + 15, 70, 45, 315);

        ctx.fillStyle = "#b18a43";
        ctx.fillRect(x + 5, 70, 65, 18);
        ctx.fillRect(x + 5, 365, 65, 20);

        ctx.fillStyle = "#806342";
        ctx.fillRect(x + 30, 90, 8, 270);
    }

    // Glowing torches
    for (let i = 0; i < 4; i++) {
        const x = 130 + i * 260 - (cameraX * 0.35 % 260);

        ctx.fillStyle = "#35251d";
        ctx.fillRect(x, 210, 14, 45);

        ctx.fillStyle = "#e87920";
        ctx.beginPath();
        ctx.arc(x + 7, 200, 17, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffd45c";
        ctx.beginPath();
        ctx.arc(x + 7, 200, 8, 0, Math.PI * 2);
        ctx.fill();
    }

    // Tomb floor
    ctx.fillStyle = "#382d29";
    ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

    ctx.strokeStyle = "#8b704d";
    ctx.lineWidth = 2;

    for (let i = 0; i < 10; i++) {
        const x = i * 110 - (cameraX % 110);
        ctx.strokeRect(x, groundY + 10, 110, 55);
    }
}

// DRAW PLAYER

function drawPlayer() {

    const x = player.x - cameraX;
    const y = player.y;

    // Head
    ctx.fillStyle = "#b87943";
    ctx.fillRect(x + 9, y, 18, 18);

    // Hair
    ctx.fillStyle = "#29211c";
    ctx.fillRect(x + 8, y, 19, 5);

    // White eyes
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x + 15, y + 10, 2.5, 0, Math.PI * 2);
    ctx.arc(x + 23, y + 10, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Pupils
    ctx.fillStyle = "#241a14";
    ctx.beginPath();
    ctx.arc(x + 16, y + 10, 1.3, 0, Math.PI * 2);
    ctx.arc(x + 24, y + 10, 1.3, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = "#f5e6bd";
    ctx.fillRect(x + 7, y + 18, 22, 20);

    ctx.fillStyle = "#c28b32";
    ctx.fillRect(x + 7, y + 30, 22, 5);

    ctx.fillStyle = "#523a29";
    ctx.fillRect(x + 8, y + 38, 7, 10);
    ctx.fillRect(x + 21, y + 38, 7, 10);
}


// DRAW ARTIFACTS

function drawArtifacts() {

    getArtifacts().forEach(item => {

        if (item.collected) return;

        const x = item.x - cameraX;

        ctx.fillStyle = "#ffd447";
        ctx.beginPath();
        ctx.arc(x, 340, 17, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#99651d";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#70451b";
        ctx.font = "bold 19px Georgia";
        ctx.textAlign = "center";
        ctx.fillText(item.symbol, x, 347);
    });
}


// DRAW OBSTACLES

function drawObstacles() {

    obstacles.forEach(obstacle => {

        if (obstacle.solved) return;

        const x = obstacle.x - cameraX;

        ctx.fillStyle = "#79543a";
        ctx.fillRect(
            x,
            groundY - obstacle.height,
            obstacle.width,
            obstacle.height
        );

        ctx.fillStyle = "#b58a5c";
        ctx.fillRect(
            x + 5,
            groundY - obstacle.height + 5,
            obstacle.width - 10,
            7
        );

        // The question mark shows that this barrier is a knowledge challenge.
        ctx.fillStyle = "#fff0c2";
        ctx.font = "bold 22px Georgia";
        ctx.textAlign = "center";
        ctx.fillText("?", x + obstacle.width / 2, groundY - 12);
    });
}


// OPEN ARTIFACT QUESTION

function collectArtifact(item) {

    if (questionActive || item.collected) return;

    keys = {};

    activeArtifact = item;
    questionActive = true;

    player.velocityY = 0;

    questionArtifact.textContent = item.symbol;

    questionTitle.textContent = item.isObstacleChallenge
        ? "Knowledge Gate: " + item.name
        : "Ancient " + item.name + " Discovery";

    // SHOW A SHORT HISTORICAL LESSON BEFORE THE QUESTION.

    questionText.innerHTML = `
        <h3>${item.isObstacleChallenge ? "LEARN TO UNLOCK THE GATE" : "DISCOVERY CLUE"}</h3>

        <p>${item.fact}</p>

        <h3>${item.isObstacleChallenge ? "GATE CHALLENGE" : "HISTORICAL QUESTION"}</h3>

        <p>${item.question}</p>
    `;

    // SHOW HISTORICAL IMAGE

    questionImage.style.display = "block";
    questionImage.alt = "Historical image related to " + item.name;
    questionImage.src = item.image;

    answerFeedback.textContent = "";
    answerFeedback.className = "";

    answerOptions.innerHTML = "";
    continueButton.hidden = true;

    // CREATE ANSWER BUTTONS

    item.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.textContent =
            String.fromCharCode(65 + index) + ". " + option;

        button.addEventListener("click", function() {
            checkAnswer(index, button);
        });

        answerOptions.appendChild(button);
    });

    questionPanel.hidden = false;

    gameMessage.textContent = item.isObstacleChallenge
        ? "Study the clue and answer correctly to open the stone gate!"
        : "Study the discovery clue and answer correctly to add the treasure to your collection!";
}


// CHECK ANSWER

function checkAnswer(selectedAnswer, selectedButton) {

    if (!activeArtifact || activeArtifact.collected) return;

    const item = activeArtifact;
    const answerButtons = answerOptions.querySelectorAll("button");

    if (selectedAnswer === item.answer) {

        answerButtons.forEach(button => {
            button.disabled = true;
        });

        selectedButton.classList.add("correct-answer");
        item.collected = true;

        if (item.isObstacleChallenge) {

            // A correct answer opens the barrier without taking away a life.
            item.obstacle.solved = true;
            score += 50;

            answerFeedback.textContent =
                "Correct! The stone gate opens. " + item.fact + " You earned 50 points!";

            answerFeedback.className = "correct";

            gameMessage.textContent =
                "Knowledge gate unlocked! Keep exploring the level.";

            journalEntries.push({
                name: item.name,
                level: levels[currentLevel].name,
                fact: item.fact
            });

        } else {

            // Add the discovered artifact to the matching inventory category.
            if (Object.prototype.hasOwnProperty.call(inventory, item.name)) {
                inventory[item.name]++;
            }

            collectedCount++;
            score += 100;

            answerFeedback.textContent =
                "Excellent discovery! " + item.fact + " You earned 100 points and added " + item.name + " to your collection!";

            answerFeedback.className = "correct";

            gameMessage.textContent =
                item.name + " collected! Great work!";

            journalEntries.push({
                name: item.name,
                level: levels[currentLevel].name,
                fact: item.fact
            });

            if (getArtifacts().every(artifact => artifact.collected)) {
                answerFeedback.textContent +=
                    " You found all five treasures in this level!";
            }
        }

        updateDisplay();

        continueButton.textContent = item.isObstacleChallenge
            ? "Continue Through the Gate"
            : "Continue Adventure";
        continueButton.hidden = false;

    } else {

        selectedButton.classList.add("incorrect-answer");

        answerFeedback.textContent = item.isObstacleChallenge
            ? "Not quite! The gate is still closed. Review the clue above and try another answer."
            : "Not quite! Take another look at the discovery clue above, then try again.";

        answerFeedback.className = "incorrect";
    }
}


// CONTINUE BUTTON

continueButton.addEventListener("click", function() {

    questionPanel.hidden = true;

    questionActive = false;
    activeArtifact = null;

    answerOptions.innerHTML = "";
    answerFeedback.textContent = "";

    questionImage.style.display = "block";

    keys = {};

    const levelComplete = getArtifacts().every(item => item.collected);

    if (levelComplete) {

        if (currentLevel < levels.length - 1) {

            currentLevel++;

            // Each new level has its own four knowledge gates.
            obstacles.forEach(obstacle => {
                obstacle.solved = false;
            });

            player.x = 70;
            player.y = groundY - player.height;
            player.velocityY = 0;
            player.jumping = false;

            cameraX = 0;

            updateLevelDisplay();

            gameMessage.textContent =
                "Level complete! Welcome to " + levels[currentLevel].name + "!";

        } else {

            winGame();
            return;
        }

    } else {

        gameMessage.textContent =
            "Keep exploring and collect the remaining treasures!";
    }

    gameLoop();
});


// COLLISIONS

function checkCollisions() {

    if (questionActive) return;

    const playerCenterX = player.x + player.width / 2;
    const playerCenterY = player.y + player.height / 2;

    getArtifacts().forEach(item => {

        if (item.collected) return;

        const distance = Math.hypot(
            playerCenterX - item.x,
            playerCenterY - 340
        );

        if (distance < 35) {
            collectArtifact(item);
        }
    });

    if (questionActive) return;

    obstacles.forEach((obstacle, index) => {

        if (obstacle.solved || questionActive) return;

        const touching =
            player.x + player.width > obstacle.x &&
            player.x < obstacle.x + obstacle.width;

        if (touching) {

            keys = {};

            // Stop just before the barrier while the player answers its question.
            player.x = Math.max(0, obstacle.x - player.width - 2);
            player.y = groundY - player.height;
            player.velocityY = 0;
            player.jumping = false;

            const challenge = {
                ...obstacleChallenges[currentLevel][index],
                isObstacleChallenge: true,
                obstacle: obstacle,
                collected: false
            };

            collectArtifact(challenge);
        }
    });
}

// JOURNAL

journalButton.addEventListener("click", openJournal);

function openJournal() {

    if (!gameRunning || questionActive || journalOpen) return;

    keys = {};
    journalOpen = true;

    const panel = document.createElement("section");

    panel.className = "journal-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");

    const heading = document.createElement("h2");
    heading.textContent = "Ancient Egyptian History Journal";

    panel.appendChild(heading);

    if (journalEntries.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "Your journal is empty. Collect treasures to discover historical facts!";

        panel.appendChild(message);

    } else {

        journalEntries.forEach(entry => {

            const entryBox = document.createElement("div");
            entryBox.className = "journal-entry";

            const title = document.createElement("h3");
            title.textContent = entry.name + " - " + entry.level;

            const fact = document.createElement("p");
            fact.textContent = entry.fact;

            entryBox.appendChild(title);
            entryBox.appendChild(fact);

            panel.appendChild(entryBox);
        });
    }

    const closeButton = document.createElement("button");

    closeButton.textContent = "Return to Adventure";

    closeButton.addEventListener("click", function() {

        panel.remove();
        journalOpen = false;

        gameLoop();
    });

    panel.appendChild(closeButton);
    gameScreen.appendChild(panel);

    closeButton.focus();
}


// UPDATE DISPLAY

function updateDisplay() {

    scoreDisplay.textContent = score;
    livesDisplay.textContent = lives;
    artifactsDisplay.textContent = collectedCount;

    ankhDisplay.textContent = inventory.Ankh;
    papyrusDisplay.textContent = inventory.Papyrus;
    scarabDisplay.textContent = inventory.Scarab;

    treasuresDisplay.textContent = collectedCount;
}


// END SCREEN WITH ORIGINAL ROYAL CORONATION ANIMATION

function showEndPanel(title, message, isVictory = false) {

    endPanelOpen = true;

    const panel = document.createElement("section");

    panel.className = isVictory
        ? "end-panel royal-ceremony"
        : "end-panel";

    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");

    // ORIGINAL ANIMATED CORONATION

    if (isVictory) {

        const stage = document.createElement("div");
        stage.className = "coronation-stage";

        const roomTitle = document.createElement("p");
        roomTitle.className = "throne-room-title";
        roomTitle.textContent = "THE ROYAL THRONE ROOM";

        stage.appendChild(roomTitle);

        // PHARAOH

        const king = document.createElement("div");
        king.className = "ceremony-pharaoh";

        king.innerHTML = `
            <div class="pharaoh-crown"></div>
            <div class="pharaoh-head">
                <div class="pharaoh-headdress"></div>
                <div class="pharaoh-eyebrows"></div>
                <div class="pharaoh-eyes"></div>
                <div class="pharaoh-nose"></div>
                <div class="pharaoh-mouth"></div>
                <div class="pharaoh-beard"></div>
            </div>
            <div class="pharaoh-neck"></div>
            <div class="pharaoh-body"></div>
            <div class="pharaoh-arm"></div>
        `;

        // EXPLORER

        const explorer = document.createElement("div");
        explorer.className = "ceremony-explorer";

        explorer.innerHTML = `
            <div class="explorer-head">
                <div class="explorer-hair"></div>
                <div class="explorer-eyebrows"></div>
                <div class="explorer-eyes"></div>
                <div class="explorer-nose"></div>
                <div class="explorer-mouth"></div>
            </div>
            <div class="explorer-neck"></div>
            <div class="explorer-body"></div>
            <div class="explorer-belt"></div>
            <div class="explorer-legs"></div>
        `;

        // MOVING CROWN

        const crown = document.createElement("div");
        crown.className = "ceremony-crown";
        crown.textContent = "♛";

        // CELEBRATION

        const sparkles = document.createElement("div");
        sparkles.className = "ceremony-sparkles";
        sparkles.textContent = "✦ ✨ ⭐ ✨ ✦";

        const celebration = document.createElement("p");
        celebration.className = "coronation-text";
        celebration.textContent = "THE PHARAOH HONORS YOU!";

        stage.appendChild(king);
        stage.appendChild(explorer);
        explorer.appendChild(crown);
        stage.appendChild(sparkles);
        stage.appendChild(celebration);

        panel.appendChild(stage);
    }

    // ENDING INFORMATION

    const details = document.createElement("div");

    details.className = isVictory
        ? "victory-details"
        : "";

    const heading = document.createElement("h2");
    heading.textContent = title;

    const description = document.createElement("p");
    description.textContent = message;

    const scoreText = document.createElement("p");
    scoreText.textContent = "Final Score: " + score;

    const treasureText = document.createElement("p");
    treasureText.textContent =
        "Treasures Collected: " + collectedCount + " / 15";

    details.appendChild(heading);
    details.appendChild(description);
    details.appendChild(scoreText);
    details.appendChild(treasureText);

    // RETURN BUTTON

    const returnButton = document.createElement("button");
    returnButton.textContent = "Return to Main Menu";

    returnButton.addEventListener("click", function() {

        panel.remove();
        currentEndPanel = null;

        endPanelOpen = false;
        gameRunning = false;

        gameScreen.hidden = true;
        titleScreen.hidden = false;
    });

    details.appendChild(returnButton);
    panel.appendChild(details);

    gameScreen.appendChild(panel);

    currentEndPanel = panel;

    returnButton.focus();
}


// GAME OVER

function endGame() {

    if (!gameRunning) return;

    gameRunning = false;

    cancelAnimationFrame(animationId);

    keys = {};
    questionPanel.hidden = true;

    showEndPanel(
        "Adventure Over!",
        "Your journey through Ancient Egypt has ended. Try again to discover all the treasures!"
    );
}


// WIN GAME

function winGame() {

    gameRunning = false;

    cancelAnimationFrame(animationId);

    score += 200;

    updateDisplay();

    showEndPanel(
        "Secrets of Ancient Egypt Uncovered!",
        "Congratulations! You completed all three levels, collected 15 treasures, and discovered fascinating facts about Ancient Egypt. You earned 200 bonus points!",
        true
    );
}


// MAIN GAME LOOP

function gameLoop() {

    if (
        !gameRunning ||
        questionActive ||
        journalOpen ||
        endPanelOpen
    ) {
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    movePlayer();

    drawBackground();
    drawObstacles();
    drawArtifacts();
    drawPlayer();

    checkCollisions();

    if (
        gameRunning &&
        !questionActive &&
        !journalOpen &&
        !endPanelOpen
    ) {
        animationId = requestAnimationFrame(gameLoop);
    }
}
