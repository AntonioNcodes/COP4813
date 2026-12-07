/* ==========================================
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
let collectedCount = 0;
let currentLevel = 0;

let gameRunning = false;
let questionActive = false;
let journalOpen = false;
let endPanelOpen = false;
let guideOpen = false;
let guidePanel = null;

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
                description: "The Ankh is an ancient Egyptian symbol shaped like a cross with an oval loop at the top. It represented life and the idea of eternal life. Egyptian gods and goddesses were often shown holding an Ankh, connecting it with the gift and protection of life.",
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
                description: "Papyrus is a tall plant that grew along the Nile River. Ancient Egyptians processed its stalks into sheets that could be used for writing, drawing, and keeping records. Papyrus became an important material for sharing knowledge and preserving information.",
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
                description: "The scarab is a dung beetle that became an important symbol in ancient Egyptian religion. Egyptians connected the beetle's rolling of dung balls with the movement of the sun. The scarab came to represent rebirth, renewal, and the cycle of life.",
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
                description: "The Nile River was the center of ancient Egyptian civilization. Its annual flooding left rich soil along its banks, helping farmers grow crops. The river also provided water and served as a major route for travel and trade.",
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
                description: "The pyramids of ancient Egypt were monumental structures built mainly as royal tombs. They were designed to protect the pharaoh's burial place and were connected to Egyptian beliefs about death and the afterlife.",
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
                description: "Hieroglyphics were a writing system used in ancient Egypt. The system combined picture-like signs that could represent sounds, words, or ideas. Egyptians used hieroglyphics on temple walls, monuments, tombs, and important objects.",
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
                description: "Ra was an important ancient Egyptian sun god. The sun's daily journey across the sky was connected with ideas about creation, order, and renewal. Ra was one of the most important deities in Egyptian religion.",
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
                description: "The Rosetta Stone is a stone inscription containing the same decree written in three scripts: hieroglyphic, Demotic, and ancient Greek. Because scholars could read ancient Greek, the stone helped them understand and decipher Egyptian hieroglyphics.",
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
                description: "A scribe was a trained person who could read and write. Scribes recorded information such as taxes, trade, laws, letters, and religious texts. Their skills made them important workers in Egyptian government and society.",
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
                description: "Anubis was an ancient Egyptian god associated with mummification and the protection of the dead. He was commonly shown with a jackal's head. Egyptians connected Anubis with preparing and protecting people for the afterlife.",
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
                description: "Mummification was a process used to preserve a person's body after death. Many ancient Egyptians believed preserving the body was important for the person's journey into the afterlife. The process involved drying and wrapping the body.",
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
                description: "A pharaoh was the ruler of ancient Egypt. Pharaohs held political power and were also connected to religious beliefs and ceremonies. They led the kingdom and commissioned major buildings, monuments, and tombs.",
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
                description: "Tutankhamun was a pharaoh who ruled Egypt as a boy. His tomb was discovered in 1922 and became famous because many objects from the burial were found inside. The discovery helped people learn about royal burial practices and ancient Egyptian life.",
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
                description: "Some ancient Egyptian tombs contained objects such as food, jewelry, furniture, clothing, and tools. These items were placed with the dead because people believed they could be useful in the afterlife.",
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
                description: "The Valley of the Kings is a burial area near ancient Thebes, where many New Kingdom pharaohs and powerful nobles were buried. Its tombs were cut into the rocky hills and decorated with images and texts connected to the afterlife.",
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
    {
        x: 575, width: 45, height: 38, passed: false,
        challenge: {
            isGate: true, name: "Knowledge Gate", symbol: "𓂀",
            question: "Why was the Nile River so important to Ancient Egypt?",
            options: ["It provided water and fertile soil", "It was covered in ice", "It connected Egypt to the Pacific Ocean", "It was used only for decoration"],
            answer: 0,
            description: "The Nile River shaped life in ancient Egypt. Its water supported farming and settlements, while the fertile soil left by the floods helped crops grow. People also used the river to travel and transport goods.",
            fact: "The Nile provided water, transportation, and fertile soil that supported farming and settlements.",
            image: images.nile
        }
    },
    {
        x: 1025, width: 50, height: 42, passed: false,
        challenge: {
            isGate: true, name: "Knowledge Gate", symbol: "𓂀",
            question: "What was the purpose of Egyptian hieroglyphics?",
            options: ["A writing system", "A type of weapon", "A farming tool", "A musical instrument"],
            answer: 0,
            description: "Hieroglyphics were a formal writing system used by ancient Egyptians. The signs could represent sounds, words, or ideas and appeared on monuments, temple walls, tombs, and other important records.",
            fact: "Hieroglyphics were a writing system that used pictures and symbols to record language and information.",
            image: images.hieroglyphics
        }
    },
    {
        x: 1475, width: 55, height: 40, passed: false,
        challenge: {
            isGate: true, name: "Knowledge Gate", symbol: "𓂀",
            question: "Why did ancient Egyptians practice mummification?",
            options: ["They believed in an afterlife", "They wanted to build boats", "They were preparing food", "They wanted to make clothing"],
            answer: 0,
            description: "Ancient Egyptians practiced mummification to preserve bodies after death. The practice was connected to religious beliefs about the afterlife and the importance of keeping the body prepared for the next world.",
            fact: "Mummification preserved the body because ancient Egyptians believed it was important for the afterlife.",
            image: images.tutankhamun
        }
    },
    {
        x: 1925, width: 45, height: 38, passed: false,
        challenge: {
            isGate: true, name: "Knowledge Gate", symbol: "𓂀",
            question: "What was the title of an ancient Egyptian ruler?",
            options: ["Pharaoh", "Senator", "Knight", "Governor"],
            answer: 0,
            description: "The pharaoh was the ruler of ancient Egypt. A pharaoh held political and religious responsibilities and was seen as a central figure in maintaining order throughout the kingdom.",
            fact: "A pharaoh was the ruler of ancient Egypt and held political and religious authority.",
            image: images.tutankhamun
        }
    }
];


// START GAME

startButton.addEventListener("click", startGame);

function startGame() {

    score = 0;
    collectedCount = 0;
    currentLevel = 0;

    inventory = {
        Ankh: 0,
        Papyrus: 0,
        Scarab: 0
    };

    journalEntries = [];

    obstacles.forEach(obstacle => {
        obstacle.passed = false;
        obstacle.challenge.collected = false;
    });

    player.x = 70;
    player.y = groundY - player.height;
    player.velocityY = 0;
    player.jumping = false;

    cameraX = 0;
    keys = {};

    questionActive = false;
    journalOpen = false;
    endPanelOpen = false;
    guideOpen = false;
    activeArtifact = null;

    if (guidePanel) {
        guidePanel.remove();
        guidePanel = null;
    }

    levels.forEach(level => {
        level.artifacts.forEach(item => {
            item.collected = false;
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
        "Your adventure begins! Find the five treasures in the desert.";

    cancelAnimationFrame(animationId);

    showGuideMessage(
        "Welcome, Explorer!",
        "Welcome to Ancient Egypt! I will guide you on this journey. Three mysterious locations await you: the Desert of Secrets, the Temple of Knowledge, and the Pharaoh's Tomb. Look for the glowing question marks above the stone blocks. Touch a marked block to discover an ancient history lesson and answer its knowledge question. Find all five treasures in each level to continue. Are you ready?",
        "Begin Adventure",
        gameLoop
    );
}


// LEVEL DISPLAY

function updateLevelDisplay() {

    const level = levels[currentLevel];

    levelName.textContent = level.name;
    levelDescription.textContent = level.description;
    levelNumber.textContent = currentLevel + 1;
}


// ANCIENT EGYPTIAN GUIDE

function showGuideMessage(title, message, buttonText, callback) {

    guideOpen = true;
    keys = {};

    if (guidePanel) {
        guidePanel.remove();
    }

    const panel = document.createElement("section");
    panel.className = "guide-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");

    const avatar = document.createElement("div");
    avatar.className = "guide-avatar";
    avatar.textContent = "𓀀";

    const guideLabel = document.createElement("p");
    guideLabel.className = "guide-label";
    guideLabel.textContent = "YOUR EGYPTIAN GUIDE";

    const heading = document.createElement("h2");
    heading.textContent = title;

    const dialogue = document.createElement("p");
    dialogue.className = "guide-dialogue";
    dialogue.textContent = message;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "guide-button";
    button.textContent = buttonText;
       button.addEventListener("click", function() {

        panel.remove();
        guidePanel = null;
        guideOpen = false;

        if (typeof callback === "function") {
            callback();
        }
    });

    panel.appendChild(avatar);
    panel.appendChild(guideLabel);
    panel.appendChild(heading);
    panel.appendChild(dialogue);
    panel.appendChild(button);

    gameScreen.appendChild(panel);
    guidePanel = panel;

    button.focus();
}


// KEYBOARD CONTROLS

window.addEventListener("keydown", function(event) {

    if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(event.key)) {
        event.preventDefault();
    }

    if (
        !gameRunning ||
        questionActive ||
        journalOpen ||
        endPanelOpen ||
        guideOpen
    ) {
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

    // WALL-MOUNTED TORCHES: each torch is physically attached to a pillar
    for (let i = 0; i < 4; i++) {
        const pillarX = i * 230 - (cameraX * 0.35 % 230);
        const torchX = pillarX + 62;

        // Stone bracket visibly connects the torch to the pillar
        ctx.fillStyle = "#65482c";
        ctx.fillRect(pillarX + 52, 218, 13, 8);
        ctx.fillStyle = "#c19a61";
        ctx.fillRect(pillarX + 54, 216, 9, 4);

        // Wooden torch handle
        ctx.fillStyle = "#593d25";
        ctx.fillRect(torchX, 198, 10, 48);
        ctx.fillStyle = "#9a6738";
        ctx.fillRect(torchX + 2, 201, 3, 41);

        // Warm glow behind the flame
        const glow = ctx.createRadialGradient(
            torchX + 5, 190, 2,
            torchX + 5, 190, 38
        );
        glow.addColorStop(0, "rgba(255, 190, 65, 0.42)");
        glow.addColorStop(1, "rgba(255, 160, 35, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(torchX + 5, 190, 38, 0, Math.PI * 2);
        ctx.fill();

        // Flame
        ctx.fillStyle = "#ff9f24";
        ctx.beginPath();
        ctx.ellipse(torchX + 5, 190, 10, 17, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff0a6";
        ctx.beginPath();
        ctx.ellipse(torchX + 5, 193, 4, 9, 0, 0, Math.PI * 2);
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

        if (obstacle.passed) return;

        const x = obstacle.x - cameraX;
        const blockY = groundY - obstacle.height;

        // Brown stone Knowledge Gate
        ctx.fillStyle = "#79543a";
        ctx.fillRect(
            x,
            blockY,
            obstacle.width,
            obstacle.height
        );

        // Lighter stone detail
        ctx.fillStyle = "#b58a5c";
        ctx.fillRect(
            x + 5,
            blockY + 5,
            obstacle.width - 10,
            7
        );

        // Bouncing question mark above the gate
        const bounce = Math.sin(Date.now() / 220 + obstacle.x) * 5;
        const markerX = x + obstacle.width / 2;
        const markerY = blockY - 24 + bounce;

        ctx.save();

        // Golden glow
        ctx.shadowColor = "#ffe36b";
        ctx.shadowBlur = 18;

        // Golden marker background
        ctx.fillStyle = "#f5c75e";
        ctx.beginPath();
        ctx.arc(markerX, markerY, 14, 0, Math.PI * 2);
        ctx.fill();

        // Dark marker outline
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#70451b";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Question mark
        ctx.fillStyle = "#493019";
        ctx.font = "bold 21px Georgia";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("?", markerX, markerY + 1);

        ctx.restore();
    });
}


// OPEN QUESTION

function collectArtifact(item) {

    if (questionActive || item.collected) return;

    keys = {};

    activeArtifact = item;
    questionActive = true;

    player.velocityY = 0;

    questionArtifact.textContent = item.symbol;
    questionTitle.textContent = item.isGate
        ? "Ancient Knowledge Gate"
        : "Ancient " + item.name + " Discovery";

    // Teach the player about the discovery BEFORE asking the question.
    // The explanation and question are built separately so the order is clear.
    questionText.textContent = "";

    const historyHeading = document.createElement("strong");
    historyHeading.textContent = "ABOUT THIS DISCOVERY";

    const historyDescription = document.createElement("span");
    historyDescription.textContent = item.description || item.fact;

    const questionHeading = document.createElement("strong");
    questionHeading.textContent = "KNOWLEDGE QUESTION";

    const questionPrompt = document.createElement("span");
    questionPrompt.textContent = item.question;

    questionText.appendChild(historyHeading);
    questionText.appendChild(document.createElement("br"));
    questionText.appendChild(historyDescription);
    questionText.appendChild(document.createElement("br"));
    questionText.appendChild(document.createElement("br"));
    questionText.appendChild(questionHeading);
    questionText.appendChild(document.createElement("br"));
    questionText.appendChild(questionPrompt);

    questionImage.style.display = "block";
    questionImage.alt = "Historical image related to " + item.name;
    questionImage.src = item.image;

    answerFeedback.textContent = "";
    answerFeedback.className = "";

    answerOptions.innerHTML = "";
    continueButton.hidden = true;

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

    gameMessage.textContent = item.isGate
        ? "Answer the history question to open the stone gate!"
        : "Answer the question to collect your treasure!";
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

        if (item.isGate) {

            score += 50;

            answerFeedback.textContent =
                "Correct! The stone gate opens. " + item.fact + " You earned 50 points!";

            answerFeedback.className = "correct";

            gameMessage.textContent = "Knowledge gate unlocked! Keep exploring.";

            journalEntries.push({
                name: "Knowledge Gate",
                level: levels[currentLevel].name,
                fact: item.fact
            });

        } else {

            inventory[item.name]++;
            collectedCount++;
            score += 100;

            answerFeedback.textContent =
                "Correct! " + item.fact + " You earned 100 points!";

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

        continueButton.textContent = "Continue Adventure";
        continueButton.hidden = false;

    } else {

        selectedButton.classList.add("incorrect-answer");

        answerFeedback.textContent =
            "Not quite! Try again. Hint: " + item.fact;

        answerFeedback.className = "incorrect";
    }
}


// CONTINUE BUTTON

continueButton.addEventListener("click", function() {

    let showNextLevelGuide = false;

    const completedGate = activeArtifact && activeArtifact.isGate
        ? activeArtifact
        : null;

    questionPanel.hidden = true;

    questionActive = false;

    if (completedGate && completedGate.obstacle) {
        completedGate.obstacle.passed = true;
    }

    activeArtifact = null;

    answerOptions.innerHTML = "";
    answerFeedback.textContent = "";

    questionImage.style.display = "block";

    keys = {};

    const levelComplete = getArtifacts().every(item => item.collected);

    if (levelComplete) {

        if (currentLevel < levels.length - 1) {

            currentLevel++;

            player.x = 70;
            player.y = groundY - player.height;
            player.velocityY = 0;
            player.jumping = false;

            cameraX = 0;

            obstacles.forEach(obstacle => {
                obstacle.passed = false;
                obstacle.challenge.collected = false;
            });

            updateLevelDisplay();

            showNextLevelGuide = true;

            gameMessage.textContent =
                "Level complete! Meet your guide before exploring the next area.";

        } else {

            winGame();
            return;
        }

    } else {

        gameMessage.textContent =
            "Keep exploring and collect the remaining treasures!";
    }

    if (showNextLevelGuide) {

        const levelIntroductions = [
            "",
            "You have reached the Temple of Knowledge! This ancient place holds secrets about Egyptian writing, religion, and daily life. Look for the glowing question marks above the stone gates. Each one opens a history challenge. Keep collecting the five treasures to continue your journey.",
            "You have reached the Pharaoh's Tomb, the final location of your adventure! Here you will learn about pharaohs, mummification, and ancient Egyptian beliefs about the afterlife. Look for the glowing question marks, answer the history challenges, and collect the final five treasures."
        ];

        showGuideMessage(
            "Welcome to " + levels[currentLevel].name + "!",
            levelIntroductions[currentLevel],
            currentLevel === 1 ? "Enter the Temple" : "Enter the Tomb",
            gameLoop
        );

    } else {

        gameLoop();
    }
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

    for (const obstacle of obstacles) {

        if (obstacle.passed) continue;

        const touching =
            player.x + player.width > obstacle.x &&
            player.x < obstacle.x + obstacle.width;

        if (touching) {

            keys = {};

            // Stop the explorer in front of the gate until the question is answered.
            player.x = Math.max(0, obstacle.x - player.width - 2);
            player.y = groundY - player.height;
            player.velocityY = 0;
            player.jumping = false;

            obstacle.challenge.obstacle = obstacle;
            collectArtifact(obstacle.challenge);
            break;
        }
    }
}


// JOURNAL

journalButton.addEventListener("click", openJournal);

function openJournal() {

    if (!gameRunning || questionActive || journalOpen || guideOpen) return;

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
                <div class="pharaoh-eyes"></div>
                <div class="pharaoh-beard"></div>
            </div>
            <div class="pharaoh-body"></div>
            <div class="pharaoh-arm"></div>
        `;

        // EXPLORER

        const explorer = document.createElement("div");
        explorer.className = "ceremony-explorer";

        explorer.innerHTML = `
            <div class="explorer-head">
                <div class="explorer-eyes"></div>
            </div>
            <div class="explorer-body"></div>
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

        // Place the crown inside the explorer so its final position is
        // anchored to the explorer's head instead of the stage or shoulder.
        explorer.appendChild(crown);

        stage.appendChild(king);
        stage.appendChild(explorer);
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
        endPanelOpen ||
        guideOpen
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
        !endPanelOpen &&
        !guideOpen
    ) {
        animationId = requestAnimationFrame(gameLoop);
    }
}
