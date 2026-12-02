/* ==========================================
   SECRETS OF ANCIENT EGYPT
   THREE-LEVEL EDUCATIONAL ADVENTURE
   IMPROVED EDUCATIONAL OBSTACLES
   UPDATED LIVES SYSTEM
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


// QUESTION IMAGE SETTINGS

questionImage.style.width = "160px";
questionImage.style.maxWidth = "100%";
questionImage.style.height = "120px";
questionImage.style.objectFit = "contain";
questionImage.style.display = "block";
questionImage.style.margin = "10px auto";
questionImage.style.borderRadius = "10px";
questionImage.style.backgroundColor = "#f4e5c4";
questionImage.style.padding = "8px";

questionImage.onerror = function() {
    questionImage.style.display = "none";
    questionImage.alt = "Historical photo could not be loaded.";
};

questionImage.onload = function() {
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

let answerAttempts = 0;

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
    ankh: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Ankh.svg",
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
                lesson: "Ra was a major deity associated with the sun. Ancient Egyptian religious beliefs included many gods and goddesses connected with nature and daily life.",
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


// EDUCATIONAL OBSTACLES

const obstacles = [

    // LEVEL 1: DESERT OF SECRETS

    [
        {
            x: 575,
            width: 45,
            height: 38,
            name: "Desert Sandstorm",
            symbol: "🌪️",
            lesson: "Ancient Egypt developed along the Nile River. Its yearly flooding left fertile soil, while the river also supplied water and served as a major route for travel and trade.",
            question: "Why was the Nile River important to people living in ancient Egypt?",
            options: [
                "It provided water and fertile soil",
                "It created mountains",
                "It produced gold",
                "It stopped all desert storms"
            ],
            answer: 0,
            fact: "The Nile provided water, transportation, and fertile soil that helped ancient Egyptian civilization grow."
        },
        {
            x: 1025,
            width: 50,
            height: 42,
            name: "Desert Passage",
            symbol: "🏜️",
            lesson: "Much of ancient Egypt was surrounded by desert. Communities and farms were concentrated near the Nile, where water was available.",
            question: "What type of climate did most of ancient Egypt have?",
            options: [
                "Tropical rainforest",
                "Desert climate",
                "Arctic climate",
                "Cold mountain climate"
            ],
            answer: 1,
            fact: "Most of ancient Egypt had a hot, dry desert climate with very little rainfall."
        },
        {
            x: 1475,
            width: 55,
            height: 40,
            name: "Ancient Stone Barrier",
            symbol: "🪨",
            lesson: "Egyptian pyramids were monumental royal tombs. They were built as part of larger burial complexes for kings and were connected to beliefs about the afterlife.",
            question: "What was the purpose of many ancient Egyptian pyramids?",
            options: [
                "They were royal tombs",
                "They were shopping centers",
                "They were schools",
                "They were military ships"
            ],
            answer: 0,
            fact: "Many pyramids were constructed as royal tombs for ancient Egyptian rulers."
        },
        {
            x: 1925,
            width: 45,
            height: 38,
            name: "Desert Guardian",
            symbol: "🐪",
            lesson: "Camels can travel through dry environments and carry people or goods. They became useful for transportation and trade across desert routes.",
            question: "What animal was commonly used to travel across desert regions?",
            options: [
                "Penguin",
                "Camel",
                "Polar bear",
                "Dolphin"
            ],
            answer: 1,
            fact: "Camels are well adapted to desert environments and were used for transportation and trade in the region."
        }
    ],

    // LEVEL 2: TEMPLE OF KNOWLEDGE

    [
        {
            x: 575,
            width: 45,
            height: 38,
            name: "Temple Guardian",
            symbol: "🏛️",
            lesson: "Hieroglyphics combined signs representing sounds, objects, and ideas. They appeared on temple walls, monuments, tombs, and other surfaces.",
            question: "What were hieroglyphics?",
            options: [
                "A writing system",
                "A type of clothing",
                "A farming tool",
                "A musical instrument"
            ],
            answer: 0,
            fact: "Hieroglyphics were an ancient Egyptian writing system that used pictures and symbols."
        },
        {
            x: 1025,
            width: 50,
            height: 42,
            name: "Sacred Temple Gate",
            symbol: "☥",
            lesson: "Ra was an important deity in ancient Egyptian religion and was associated with the sun. Egyptian religious beliefs included many gods and goddesses.",
            question: "Who was Ra in ancient Egyptian religion?",
            options: [
                "A famous architect",
                "The sun god",
                "A military commander",
                "A royal scribe"
            ],
            answer: 1,
            fact: "Ra was an important ancient Egyptian sun god."
        },
        {
            x: 1475,
            width: 55,
            height: 40,
            name: "Stone Puzzle",
            symbol: "📜",
            lesson: "The Rosetta Stone carries a decree written in three scripts: hieroglyphic, Demotic, and ancient Greek. Comparing the texts helped scholars decipher hieroglyphics.",
            question: "Why was the Rosetta Stone important?",
            options: [
                "It helped researchers understand hieroglyphics",
                "It was used to build pyramids",
                "It stored drinking water",
                "It was a royal crown"
            ],
            answer: 0,
            fact: "The Rosetta Stone contained the same decree in three scripts, helping scholars decipher Egyptian hieroglyphics."
        },
        {
            x: 1925,
            width: 45,
            height: 38,
            name: "Temple Passage",
            symbol: "📖",
            lesson: "Scribes were educated specialists who could read and write. They kept records, prepared documents, and helped administer the Egyptian state.",
            question: "What was the main responsibility of an ancient Egyptian scribe?",
            options: [
                "Build pyramids",
                "Write and record information",
                "Train horses",
                "Make weapons"
            ],
            answer: 1,
            fact: "Scribes were trained writers who recorded important information, documents, and government records."
        }
    ],

    // LEVEL 3: PHARAOH'S TOMB

    [
        {
            x: 575,
            width: 45,
            height: 38,
            name: "Tomb Guardian",
            symbol: "⚱️",
            lesson: "Many ancient Egyptians believed that preserving the body was important for existence after death. Mummification was a process used to prepare a body for burial.",
            question: "Why did ancient Egyptians practice mummification?",
            options: [
                "To prepare bodies for the afterlife",
                "To prepare people for battle",
                "To celebrate harvests",
                "To preserve food"
            ],
            answer: 0,
            fact: "Mummification preserved bodies because ancient Egyptians believed in life after death."
        },
        {
            x: 1025,
            width: 50,
            height: 42,
            name: "Royal Tomb Door",
            symbol: "👑",
            lesson: "The pharaoh was ancient Egypt's king and held central political and religious roles. Pharaohs commissioned monuments and oversaw the kingdom.",
            question: "What was the title of an ancient Egyptian ruler?",
            options: [
                "Senator",
                "Knight",
                "Pharaoh",
                "President"
            ],
            answer: 2,
            fact: "A pharaoh was the ruler of ancient Egypt and held both political and religious authority."
        },
        {
            x: 1475,
            width: 55,
            height: 40,
            name: "Ancient Tomb Trap",
            symbol: "🏺",
            lesson: "Burial goods found in Egyptian tombs could include food, jewelry, furniture, tools, and personal items. These objects reflected beliefs about what might be needed in the afterlife.",
            question: "What kinds of objects were sometimes placed inside Egyptian tombs?",
            options: [
                "Modern electronics",
                "Food, jewelry, and furniture",
                "Cars and engines",
                "Plastic toys"
            ],
            answer: 1,
            fact: "Some tombs contained food, jewelry, furniture, and other objects intended for use in the afterlife."
        },
        {
            x: 1925,
            width: 45,
            height: 38,
            name: "Final Royal Guardian",
            symbol: "🏺",
            lesson: "During the New Kingdom, many Egyptian rulers were buried in rock-cut tombs in the Valley of the Kings near ancient Thebes, now Luxor.",
            question: "What was the Valley of the Kings used for?",
            options: [
                "Growing crops",
                "Royal burials",
                "Building schools",
                "Trading ships"
            ],
            answer: 1,
            fact: "The Valley of the Kings was a burial site for many pharaohs and other royal individuals during the New Kingdom."
        }
    ]
];


// GET OBSTACLES FOR CURRENT LEVEL

function getCurrentObstacles() {
    return obstacles[currentLevel];
}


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
    answerAttempts = 0;

    levels.forEach(level => {
        level.artifacts.forEach(item => {
            item.collected = false;
        });
    });

    // RESET EDUCATIONAL OBSTACLES

    obstacles.forEach(levelObstacles => {
        levelObstacles.forEach(obstacle => {
            obstacle.completed = false;
        });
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
        "Your adventure begins! You have 3 lives. Find the five treasures in the desert.";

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

    // SUN

    ctx.fillStyle = "#ffe6a1";
    ctx.beginPath();
    ctx.arc(760, 75, 42, 0, Math.PI * 2);
    ctx.fill();

    // DISTANT MOUNTAINS

    ctx.fillStyle = "#c49a6c";
    ctx.beginPath();
    ctx.moveTo(0, 300);
    ctx.lineTo(180, 190);
    ctx.lineTo(360, 300);
    ctx.lineTo(550, 205);
    ctx.lineTo(760, 300);
    ctx.lineTo(900, 220);
    ctx.lineTo(900, groundY);
    ctx.lineTo(0, groundY);
    ctx.closePath();
    ctx.fill();

    // DESERT GROUND

    ctx.fillStyle = "#d9ad68";
    ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

    ctx.fillStyle = "#a7773f";
    ctx.fillRect(0, groundY + 8, canvas.width, 8);

    // PYRAMIDS

    drawPyramid(170 - cameraX * 0.4, groundY, 180, 170);
    drawPyramid(650 - cameraX * 0.4, groundY, 140, 155);
    drawPyramid(1100 - cameraX * 0.4, groundY, 200, 180);
    drawPyramid(1750 - cameraX * 0.4, groundY, 160, 165);

    // SAND DETAILS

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

    // CEILING

    ctx.fillStyle = "#57452f";
    ctx.fillRect(0, 0, canvas.width, 65);

    // WALL PANELS

    for (let i = 0; i < 7; i++) {

        const x = i * 180 - (cameraX * 0.25 % 180);

        ctx.fillStyle = "#a88b61";
        ctx.fillRect(x, 85, 135, 230);

        ctx.strokeStyle = "#6d5538";
        ctx.lineWidth = 4;
        ctx.strokeRect(x, 85, 135, 230);

        ctx.fillStyle = "#59452f";
        ctx.font = "30px serif";
        ctx.fillText("☥", x + 15, 145);
        ctx.fillText("◎", x + 70, 200);
        ctx.fillText("△", x + 35, 265);
    }

    // TEMPLE COLUMNS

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

    // TORCHES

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

    // STONE FLOOR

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

    // DARK CEILING

    ctx.fillStyle = "#100f18";
    ctx.fillRect(0, 0, canvas.width, 75);

    // TOMB WALL PANELS

    for (let i = 0; i < 7; i++) {

        const x = i * 180 - (cameraX * 0.25 % 180);

        ctx.fillStyle = "#42332c";
        ctx.fillRect(x, 90, 140, 225);

        ctx.strokeStyle = "#b18a43";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, 90, 140, 225);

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

    // TOMB PILLARS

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

    // GLOWING TORCHES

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

    // TOMB FLOOR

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

    ctx.save();

    // LEGS

    ctx.fillStyle = "#63452f";

    ctx.beginPath();
    ctx.roundRect(x + 8, y + 36, 8, 12, 3);
    ctx.roundRect(x + 19, y + 36, 8, 12, 3);
    ctx.fill();

    // SANDALS

    ctx.fillStyle = "#3d291d";

    ctx.beginPath();
    ctx.roundRect(x + 6, y + 44, 11, 4, 2);
    ctx.roundRect(x + 18, y + 44, 11, 4, 2);
    ctx.fill();

    // BODY

    ctx.fillStyle = "#ead9b2";

    ctx.beginPath();
    ctx.moveTo(x + 10, y + 17);
    ctx.quadraticCurveTo(x + 17, y + 14, x + 24, y + 17);
    ctx.lineTo(x + 29, y + 38);
    ctx.quadraticCurveTo(x + 17, y + 41, x + 5, y + 38);
    ctx.closePath();
    ctx.fill();

    // TUNIC SHADING

    ctx.strokeStyle = "#bca47b";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(x + 17, y + 19);
    ctx.lineTo(x + 17, y + 36);
    ctx.stroke();

    // ARMS

    ctx.fillStyle = "#bd8055";

    ctx.beginPath();
    ctx.roundRect(x + 3, y + 20, 6, 17, 3);
    ctx.roundRect(x + 25, y + 20, 6, 17, 3);
    ctx.fill();

    // HANDS

    ctx.fillStyle = "#c98b60";

    ctx.beginPath();
    ctx.arc(x + 6, y + 37, 3, 0, Math.PI * 2);
    ctx.arc(x + 28, y + 37, 3, 0, Math.PI * 2);
    ctx.fill();

    // BELT

    ctx.fillStyle = "#75502e";
    ctx.fillRect(x + 6, y + 31, 23, 5);

    ctx.fillStyle = "#d4a33e";
    ctx.fillRect(x + 16, y + 31, 4, 5);

    // NECK

    ctx.fillStyle = "#bd8055";
    ctx.fillRect(x + 13, y + 14, 8, 6);

    // FACE

    ctx.fillStyle = "#c98b60";

    ctx.beginPath();
    ctx.ellipse(x + 17, y + 9, 8, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // FACE SHADING

    ctx.fillStyle = "rgba(113, 60, 38, 0.12)";

    ctx.beginPath();
    ctx.ellipse(x + 22, y + 10, 3, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // EARS

    ctx.fillStyle = "#b87950";

    ctx.beginPath();
    ctx.arc(x + 9, y + 10, 2.2, 0, Math.PI * 2);
    ctx.arc(x + 25, y + 10, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // HAIR

    ctx.fillStyle = "#302018";

    ctx.beginPath();
    ctx.moveTo(x + 9, y + 8);
    ctx.quadraticCurveTo(x + 7, y - 2, x + 17, y - 1);
    ctx.quadraticCurveTo(x + 27, y - 2, x + 26, y + 8);
    ctx.lineTo(x + 23, y + 5);
    ctx.quadraticCurveTo(x + 17, y + 2, x + 11, y + 7);
    ctx.closePath();
    ctx.fill();

    // EYEBROWS

    ctx.strokeStyle = "#302018";
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(x + 12, y + 7);
    ctx.lineTo(x + 15, y + 6);
    ctx.moveTo(x + 19, y + 6);
    ctx.lineTo(x + 22, y + 7);
    ctx.stroke();

    // EYES

    ctx.fillStyle = "#fff8e9";

    ctx.beginPath();
    ctx.ellipse(x + 14, y + 10, 2, 1.7, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 21, y + 10, 2, 1.7, 0, 0, Math.PI * 2);
    ctx.fill();

    // PUPILS

    ctx.fillStyle = "#241a14";

    ctx.beginPath();
    ctx.arc(x + 14.5, y + 10, 1, 0, Math.PI * 2);
    ctx.arc(x + 21.5, y + 10, 1, 0, Math.PI * 2);
    ctx.fill();

    // NOSE

    ctx.strokeStyle = "#965e40";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(x + 17, y + 10);
    ctx.lineTo(x + 16, y + 14);
    ctx.lineTo(x + 18, y + 14);
    ctx.stroke();

    // MOUTH

    ctx.strokeStyle = "#75402f";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(x + 15, y + 16);
    ctx.quadraticCurveTo(x + 17, y + 17, x + 19, y + 16);
    ctx.stroke();

    ctx.restore();
}


// DRAW ARTIFACTS

function drawArtifacts() {

    getArtifacts().forEach(item => {

        if (item.collected) return;

        const x = item.x - cameraX;
        const y = 340;

        ctx.save();

        // GOLDEN GLOW

        ctx.shadowColor = "#ffd700";
        ctx.shadowBlur = 18;

        ctx.fillStyle = "#fff0b3";
        ctx.beginPath();
        ctx.arc(x, y, 23, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        // GOLDEN BORDER

        ctx.strokeStyle = "#b8860b";
        ctx.lineWidth = 3;
        ctx.stroke();

        // ARTIFACT SYMBOL

        if (item.name === "Ankh") {

            ctx.fillStyle = "#d4a017";
            ctx.font = "bold 43px Georgia";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("☥", x, y + 1);

        } else {

            ctx.fillStyle = "#70451b";
            ctx.font = "bold 25px Georgia";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(item.symbol, x, y);
        }

        ctx.restore();
    });
}


// DRAW EDUCATIONAL OBSTACLES

function drawObstacles() {

    getCurrentObstacles().forEach(obstacle => {

        if (obstacle.completed) return;

        const x = obstacle.x - cameraX;
        const y = groundY - obstacle.height;

        ctx.save();

        // STONE SHADOW

        ctx.fillStyle = "rgba(0, 0, 0, 0.2)";

        ctx.fillRect(
            x + 4,
            y + 5,
            obstacle.width,
            obstacle.height
        );

        // STONE BODY

        ctx.fillStyle = currentLevel === 0
            ? "#9b7048"
            : currentLevel === 1
                ? "#b49a70"
                : "#66513d";

        ctx.fillRect(
            x,
            y,
            obstacle.width,
            obstacle.height
        );

        // STONE HIGHLIGHT

        ctx.fillStyle = "#d4b17a";

        ctx.fillRect(
            x + 5,
            y + 5,
            obstacle.width - 10,
            6
        );

        // CHALLENGE SYMBOL

        ctx.font = "22px serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#fff1c9";

        ctx.fillText(
            obstacle.symbol,
            x + obstacle.width / 2,
            y + obstacle.height / 2 + 5
        );

        ctx.restore();
    });
}

// OPEN ARTIFACT DISCOVERY

function collectArtifact(item) {

    if (questionActive || item.collected) return;

    keys = {};

    activeArtifact = item;
    questionActive = true;
    answerAttempts = 0;

    player.velocityY = 0;

    questionArtifact.textContent = item.symbol;

    questionTitle.textContent =
        "ANCIENT DISCOVERY: " + item.name.toUpperCase();

    questionText.innerHTML = "";

    const artifactIntroduction = document.createElement("p");
    artifactIntroduction.textContent =
        "You discovered an ancient Egyptian treasure! Examine the artifact and answer the historical question to add it to your collection.";

    const artifactQuestionHeading = document.createElement("h3");
    artifactQuestionHeading.textContent = "HISTORICAL QUESTION";

    const artifactQuestion = document.createElement("p");
    artifactQuestion.textContent = item.question;
    artifactQuestion.style.fontWeight = "bold";

    questionText.appendChild(artifactIntroduction);
    questionText.appendChild(artifactQuestionHeading);
    questionText.appendChild(artifactQuestion);

    // ARTIFACT IMAGE

    questionImage.style.display = "block";
    questionImage.alt = "Historical image related to " + item.name;
    questionImage.src = item.image;

    // RESET FEEDBACK

    answerFeedback.textContent =
        "Choose the correct answer to unlock this treasure.";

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

    gameMessage.textContent =
        "You discovered an ancient " + item.name + "! Test your knowledge!";
}


// OPEN EDUCATIONAL OBSTACLE CHALLENGE

function openObstacleChallenge(obstacle) {

    if (questionActive || obstacle.completed) return;

    keys = {};

    activeArtifact = obstacle;
    questionActive = true;
    answerAttempts = 0;

    player.velocityY = 0;

    questionArtifact.textContent = obstacle.symbol;

    questionTitle.textContent =
        "ANCIENT HISTORY CHALLENGE";

    questionText.innerHTML = "";

    const obstacleIntroduction = document.createElement("p");
    obstacleIntroduction.textContent =
        "You encountered " + obstacle.name +
        "! Read the lesson, then answer the historical question to continue.";

    const lessonHeading = document.createElement("h3");
    lessonHeading.textContent = "WHAT YOU SHOULD KNOW";

    const lessonParagraph = document.createElement("p");
    lessonParagraph.textContent = obstacle.lesson;

    const obstacleQuestionHeading = document.createElement("h3");
    obstacleQuestionHeading.textContent = "HISTORY QUESTION";

    const obstacleQuestion = document.createElement("p");
    obstacleQuestion.textContent = obstacle.question;
    obstacleQuestion.style.fontWeight = "bold";

    questionText.appendChild(obstacleIntroduction);
    questionText.appendChild(lessonHeading);
    questionText.appendChild(lessonParagraph);
    questionText.appendChild(obstacleQuestionHeading);
    questionText.appendChild(obstacleQuestion);

    // OBSTACLE CHALLENGES DO NOT NEED AN ARTIFACT PHOTO

    questionImage.style.display = "none";

    answerFeedback.textContent =
        "Answer correctly to overcome this challenge and earn 100 points.";

    answerFeedback.className = "";

    answerOptions.innerHTML = "";
    continueButton.hidden = true;

    // CREATE ANSWER BUTTONS

    obstacle.options.forEach((option, index) => {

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

    gameMessage.textContent =
        "An educational challenge is blocking your path!";
}


// CHECK ANSWER AND REWARD PLAYER

function checkAnswer(selectedAnswer, selectedButton) {

    if (!activeArtifact || !gameRunning) return;

    const item = activeArtifact;

    if (item.collected || item.completed) return;

    const answerButtons =
        answerOptions.querySelectorAll("button");

    // CORRECT ANSWER

    if (selectedAnswer === item.answer) {

        answerButtons.forEach(button => {
            button.disabled = true;
        });

        selectedButton.classList.add("correct-answer");

        const isObstacle =
            obstacles[currentLevel].includes(item);

        // OBSTACLE COMPLETED

        if (isObstacle) {

            item.completed = true;

            score += 100;

            answerFeedback.innerHTML = "";

            const rewardTitle = document.createElement("h3");
            rewardTitle.textContent = "✦ CHALLENGE COMPLETED! ✦";

            const explanation = document.createElement("p");
            explanation.textContent = item.fact;

            const pointsMessage = document.createElement("p");
            pointsMessage.textContent = "+100 POINTS";

            const rewardMessage = document.createElement("p");
            rewardMessage.textContent =
                "You successfully overcame " + item.name + "!";

            answerFeedback.appendChild(rewardTitle);
            answerFeedback.appendChild(explanation);
            answerFeedback.appendChild(pointsMessage);
            answerFeedback.appendChild(rewardMessage);

            answerFeedback.className = "correct";

            // JOURNAL ENTRY

            journalEntries.push({
                name: item.name + " Challenge",
                level: levels[currentLevel].name,
                fact: item.fact
            });

            gameMessage.textContent =
                "Challenge completed! You can continue exploring.";

        }

        // ARTIFACT COLLECTED

        else {

            item.collected = true;

            inventory[item.name]++;

            collectedCount++;

            score += 100;

            answerFeedback.innerHTML = "";

            const rewardTitle = document.createElement("h3");
            rewardTitle.textContent = "✦ TREASURE UNLOCKED! ✦";

            const explanation = document.createElement("p");
            explanation.textContent = item.fact;

            const rewardMessage = document.createElement("p");
            rewardMessage.textContent =
                "You earned an " + item.name + " for your collection!";

            const pointsMessage = document.createElement("p");
            pointsMessage.textContent = "+100 POINTS";

            answerFeedback.appendChild(rewardTitle);
            answerFeedback.appendChild(explanation);
            answerFeedback.appendChild(rewardMessage);
            answerFeedback.appendChild(pointsMessage);

            answerFeedback.className = "correct";

            // JOURNAL ENTRY

            journalEntries.push({
                name: item.name,
                level: levels[currentLevel].name,
                fact: item.fact
            });

            // LEVEL COMPLETION MESSAGE

            if (getArtifacts().every(artifact => artifact.collected)) {

                const levelMessage = document.createElement("p");

                levelMessage.textContent =
                    "Congratulations! You discovered all five treasures in this level!";

                answerFeedback.appendChild(levelMessage);
            }
        }

        updateDisplay();

        continueButton.textContent = "Continue Adventure";
        continueButton.hidden = false;
    }

    // INCORRECT ANSWER: LOSE ONE LIFE

    else {

        answerAttempts++;

        lives--;

        updateDisplay();

        selectedButton.classList.add("incorrect-answer");
        selectedButton.disabled = true;

        // GAME OVER IF NO LIVES REMAIN

        if (lives <= 0) {

            endGame();
            return;
        }

        answerFeedback.innerHTML = "";
        answerFeedback.className = "incorrect";

        const message = document.createElement("p");

        message.textContent =
            "Incorrect answer! You lost one life. You have " +
            lives + " lives remaining.";

        answerFeedback.appendChild(message);

        // FIRST WRONG ANSWER

        if (answerAttempts === 1) {

            const hint = document.createElement("p");

            hint.textContent =
                "Think carefully about what you learned about Ancient Egypt. Try again!";

            answerFeedback.appendChild(hint);
        }

        // SECOND WRONG ANSWER

        else if (answerAttempts === 2) {

            const correctOption = item.options[item.answer];

            const hint = document.createElement("p");

            hint.textContent =
                "Here's a hint: The correct answer begins with the letter " +
                correctOption.charAt(0).toUpperCase() + ".";

            answerFeedback.appendChild(hint);
        }

        const livesMessage = document.createElement("p");

        livesMessage.textContent =
            "Be careful! If you lose all your lives, your adventure will end.";

        answerFeedback.appendChild(livesMessage);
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

    const levelComplete =
        getArtifacts().every(item => item.collected);

    if (levelComplete) {

        if (currentLevel < levels.length - 1) {

            currentLevel++;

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

    // ARTIFACT COLLISIONS

    getArtifacts().forEach(item => {

        if (item.collected || questionActive) return;

        const distance = Math.hypot(
            playerCenterX - item.x,
            playerCenterY - 340
        );

        if (distance < 35) {
            collectArtifact(item);
        }
    });

    if (questionActive) return;

    // EDUCATIONAL OBSTACLE COLLISIONS

    getCurrentObstacles().forEach(obstacle => {

        if (obstacle.completed || questionActive) return;

        const touching =

            player.x + player.width > obstacle.x &&

            player.x < obstacle.x + obstacle.width &&

            player.y + player.height >
                groundY - obstacle.height;

        if (touching) {

            keys = {};

            // STOP PLAYER AT THE OBSTACLE

            player.x = obstacle.x - player.width;

            player.y = groundY - player.height;

            player.velocityY = 0;
            player.jumping = false;

            // OPEN EDUCATIONAL QUESTION

            openObstacleChallenge(obstacle);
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

// END SCREEN WITH ROYAL CORONATION ANIMATION

function showEndPanel(title, message, isVictory = false) {

    endPanelOpen = true;

    const panel = document.createElement("section");

    panel.className = isVictory
        ? "end-panel royal-ceremony"
        : "end-panel";

    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");

    // ANIMATED CORONATION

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

        // CROWN

        const crown = document.createElement("div");
        crown.className = "ceremony-crown";

        crown.innerHTML = `
            <span class="crown-jewel"></span>
        `;

        // CELEBRATION

        const sparkles = document.createElement("div");
        sparkles.className = "ceremony-sparkles";
        sparkles.textContent = "✦ ✨ ⭐ ✨ ✦";

        const celebration = document.createElement("p");
        celebration.className = "coronation-text";
        celebration.textContent = "THE PHARAOH HONORS YOU!";

        stage.appendChild(king);
        stage.appendChild(explorer);
        stage.appendChild(crown);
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

    questionActive = false;
    activeArtifact = null;

    questionPanel.hidden = true;

    answerOptions.innerHTML = "";
    answerFeedback.textContent = "";

    questionImage.style.display = "none";

    showEndPanel(
        "Game Over!",
        "You ran out of lives during your journey through Ancient Egypt. Your adventure has ended. Return to the main menu and try again!"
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
