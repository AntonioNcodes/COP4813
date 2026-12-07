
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


// LEVELS AND 15 DIFFERENT ARTIFACT QUESTIONS

const levels = [

    // LEVEL 1: DESERT OF SECRETS

    {
        name: "Desert of Secrets",
        description: "Explore the Egyptian desert and discover ancient treasures.",
        background: "#e7bd78",

        artifacts: [
            {
                x: 350,
                name: "Ankh",
                symbol: "☥",
                question: "Why did Egyptian gods sometimes hold an Ankh?",
                options: [
                    "To represent the gift of life",
                    "To represent war",
                    "To represent farming",
                    "To represent wealth"
                ],
                answer: 0,
                description: "The Ankh is an ancient Egyptian symbol shaped like a cross with an oval loop at the top. It represented life and eternal life. Egyptian gods and goddesses were often shown holding an Ankh, connecting it with the gift and protection of life.",
                fact: "The Ankh represented life and was often shown in the hands of Egyptian gods.",
                image: images.ankh
            },
            {
                x: 800,
                name: "Papyrus",
                symbol: "📜",
                question: "What did ancient Egyptians make from the papyrus plant?",
                options: [
                    "A material used for writing",
                    "Glass windows",
                    "Metal tools",
                    "Stone bricks"
                ],
                answer: 0,
                description: "Papyrus was a tall plant that grew along the Nile River. Ancient Egyptians cut its stalks into strips, pressed them together, and dried them to create sheets. These sheets became an important writing material used for documents, drawings, and records.",
                fact: "The papyrus plant was processed into sheets used for writing and keeping records.",
                image: images.papyrus
            },
            {
                x: 1250,
                name: "Scarab",
                symbol: "🪲",
                question: "What did the scarab beetle symbolize in ancient Egyptian beliefs?",
                options: [
                    "Ocean travel",
                    "War",
                    "Rebirth and renewal",
                    "Winter"
                ],
                answer: 2,
                description: "The scarab was a dung beetle that became an important symbol in Egyptian religion. Egyptians connected the beetle rolling dung into a ball with the movement of the sun. The scarab came to represent rebirth, renewal, and the cycle of life.",
                fact: "The scarab beetle symbolized rebirth and renewal.",
                image: images.scarab
            },
            {
                x: 1700,
                name: "Papyrus",
                symbol: "📜",
                question: "How did the annual flooding of the Nile help Egyptian farmers?",
                options: [
                    "It deposited fertile soil on farmland",
                    "It froze the farmland",
                    "It removed all the crops",
                    "It created mountains"
                ],
                answer: 0,
                description: "The Nile River was central to ancient Egyptian civilization. Its annual flooding spread nutrient-rich soil across nearby farmland. This fertile soil helped farmers grow crops and support communities throughout the region.",
                fact: "The Nile's annual flooding deposited fertile soil that helped Egyptian farmers grow crops.",
                image: images.nile
            },
            {
                x: 2150,
                name: "Ankh",
                symbol: "☥",
                question: "Which pharaoh commissioned the Great Pyramid of Giza?",
                options: [
                    "Tutankhamun",
                    "Khufu",
                    "Ramses II",
                    "Akhenaten"
                ],
                answer: 1,
                description: "The Great Pyramid of Giza was built during the Old Kingdom as a royal tomb for Pharaoh Khufu. It became the largest of the three famous pyramids at Giza and remains one of ancient Egypt's most recognizable monuments.",
                fact: "Pharaoh Khufu commissioned the Great Pyramid of Giza as his royal tomb.",
                image: images.pyramids
            }
        ]
    },


    // LEVEL 2: TEMPLE OF KNOWLEDGE

    {
        name: "Temple of Knowledge",
        description: "Enter an ancient temple and learn about Egyptian culture and writing.",
        background: "#c69a60",

        artifacts: [
            {
                x: 350,
                name: "Papyrus",
                symbol: "📜",
                question: "What could an Egyptian hieroglyphic sign represent?",
                options: [
                    "Only a number",
                    "A sound, word, or idea",
                    "Only a person's name",
                    "Only a type of building"
                ],
                answer: 1,
                description: "Hieroglyphics were a writing system used in ancient Egypt. The signs could represent sounds, complete words, or ideas. Egyptians carved them into temple walls and monuments and used them in religious and royal settings.",
                fact: "Hieroglyphic signs could represent sounds, words, or ideas.",
                image: images.hieroglyphics
            },
            {
                x: 800,
                name: "Ankh",
                symbol: "☥",
                question: "What natural event was connected to the daily journey of the sun god Ra?",
                options: [
                    "The changing of the seasons",
                    "The movement of the sun across the sky",
                    "The flooding of the Nile",
                    "The phases of the moon"
                ],
                answer: 1,
                description: "Ra was an important ancient Egyptian sun god. Egyptians connected the sun's daily journey across the sky with creation, order, and renewal. Ra was one of the most important deities in Egyptian religion.",
                fact: "Ra was the sun god whose daily journey was connected with the movement of the sun across the sky.",
                image: images.hieroglyphics
            },
            {
                x: 1250,
                name: "Scarab",
                symbol: "🪲",
                question: "Which three writing systems appear on the Rosetta Stone?",
                options: [
                    "Latin, Arabic, and English",
                    "Greek, Latin, and Hebrew",
                    "Hieroglyphic, Demotic, and ancient Greek",
                    "Coptic, English, and Latin"
                ],
                answer: 2,
                description: "The Rosetta Stone contains the same decree written in three scripts: hieroglyphic, Demotic, and ancient Greek. Because scholars could understand ancient Greek, the stone helped them decipher Egyptian hieroglyphics.",
                fact: "The Rosetta Stone contains hieroglyphic, Demotic, and ancient Greek writing.",
                image: images.rosetta
            },
            {
                x: 1700,
                name: "Papyrus",
                symbol: "📜",
                question: "What information did Egyptian scribes commonly record?",
                options: [
                    "Taxes, trade, laws, and official records",
                    "Only songs",
                    "Only recipes",
                    "Modern maps"
                ],
                answer: 0,
                description: "Scribes were trained people who could read and write. They recorded information such as taxes, trade, laws, letters, and religious texts. Their skills made them important workers in Egyptian government and society.",
                fact: "Scribes recorded taxes, trade, laws, letters, and other important information.",
                image: images.hieroglyphics
            },
            {
                x: 2150,
                name: "Ankh",
                symbol: "☥",
                question: "What was one important purpose of ancient Egyptian temples?",
                options: [
                    "They were places for religious worship and ceremonies",
                    "They were used as modern hospitals",
                    "They were built as sports stadiums",
                    "They were used only as marketplaces"
                ],
                answer: 0,
                description: "Ancient Egyptian temples were religious centers dedicated to gods and goddesses. Priests performed rituals and ceremonies there, and temples often contained decorated halls, statues, and sacred spaces.",
                fact: "Egyptian temples were religious centers used for worship and ceremonies.",
                image: images.hieroglyphics
            }
        ]
    },


    // LEVEL 3: PHARAOH'S TOMB

    {
        name: "Pharaoh's Tomb",
        description: "Explore the royal tomb and uncover the final secrets of Ancient Egypt.",
        background: "#8e765b",

        artifacts: [
            {
                x: 350,
                name: "Scarab",
                symbol: "🪲",
                question: "What substance was commonly used to dry the body during mummification?",
                options: [
                    "Sandstone",
                    "Natron salt",
                    "Olive oil",
                    "Honey"
                ],
                answer: 1,
                description: "Mummification was a process used to preserve a person's body after death. One important step involved covering the body with natron, a naturally occurring salt mixture that helped remove moisture. The body was then wrapped in linen.",
                fact: "Natron salt was used to dry the body during the mummification process.",
                image: images.tutankhamun
            },
            {
                x: 800,
                name: "Ankh",
                symbol: "☥",
                question: "What did the pharaoh's crook and flail symbolize?",
                options: [
                    "The authority of the pharaoh",
                    "The Nile's flooding season",
                    "The beginning of farming",
                    "The work of scribes"
                ],
                answer: 0,
                description: "The crook and flail were important royal symbols carried by many Egyptian pharaohs. The crook was shaped like a shepherd's staff, while the flail resembled a tool used to strike. Together, they represented the ruler's authority and responsibilities.",
                fact: "The crook and flail were royal symbols representing the authority of the pharaoh.",
                image: images.tutankhamun
            },
            {
                x: 1250,
                name: "Papyrus",
                symbol: "📜",
                question: "Who discovered Tutankhamun's tomb in 1922?",
                options: [
                    "Howard Carter",
                    "Julius Caesar",
                    "Alexander the Great",
                    "Herodotus"
                ],
                answer: 0,
                description: "Tutankhamun was a pharaoh who ruled Egypt as a boy. His tomb was discovered in 1922 by British archaeologist Howard Carter. The discovery became famous because many objects from the royal burial were found inside.",
                fact: "Howard Carter discovered Tutankhamun's tomb in 1922.",
                image: images.tutankhamun
            },
            {
                x: 1700,
                name: "Scarab",
                symbol: "🪲",
                question: "What were shabti figures believed to do for the deceased?",
                options: [
                    "Protect the Nile from flooding",
                    "Perform work for the deceased in the afterlife",
                    "Build the pyramids",
                    "Teach children to read"
                ],
                answer: 1,
                description: "Shabti figures were small statues placed in some ancient Egyptian tombs. Egyptians believed these figures could perform tasks for the deceased in the afterlife. Some tombs contained many shabtis to serve the person buried there.",
                fact: "Shabti figures were believed to perform work for the deceased in the afterlife.",
                image: images.tutankhamun
            },
            {
                x: 2150,
                name: "Ankh",
                symbol: "☥",
                question: "In which modern-day country is the Valley of the Kings located?",
                options: [
                    "Greece",
                    "Sudan",
                    "Egypt",
                    "Turkey"
                ],
                answer: 2,
                description: "The Valley of the Kings is located near Luxor in modern-day Egypt. It was used as a burial area for many New Kingdom pharaohs and powerful nobles. Its tombs were cut into rocky hills and decorated with scenes and texts connected to the afterlife.",
                fact: "The Valley of the Kings is located in Egypt near the ancient city of Thebes.",
                image: images.valley
            }
        ]
    }
];


// FOUR UNIQUE KNOWLEDGE GATES

const obstacles = [
    {
        x: 575,
        width: 45,
        height: 38,
        level: 0,
        passed: false,
        challenge: {
            isGate: true,
            name: "Knowledge Gate",
            symbol: "𓂀",
            question: "Approximately how many days were in the ancient Egyptian civil calendar?",
            options: [
                "100 days",
                "200 days",
                "365 days",
                "500 days"
            ],
            answer: 2,
            description: "Ancient Egyptians developed a civil calendar with 12 months of 30 days each, followed by five additional days. This created a 365-day calendar that helped organize farming, festivals, and daily activities.",
            fact: "The ancient Egyptian civil calendar had 365 days.",
            image: images.nile
        }
    },
    {
        x: 1025,
        width: 50,
        height: 42,
        level: 0,
        passed: false,
        challenge: {
            isGate: true,
            name: "Knowledge Gate",
            symbol: "𓂀",
            question: "Which valuable resource was an important part of ancient Egyptian trade?",
            options: [
                "Gold",
                "Coal",
                "Petroleum",
                "Rubber"
            ],
            answer: 0,
            description: "Ancient Egypt traded with neighboring regions and distant lands. Gold was an especially valuable resource, and Egypt obtained it from areas to the south, including Nubia. Gold was used in jewelry, royal objects, and decoration.",
            fact: "Gold was an important resource in ancient Egyptian trade and craftsmanship.",
            image: images.pyramids
        }
    },
    {
        x: 1475,
        width: 55,
        height: 40,
        level: 1,
        passed: false,
        challenge: {
            isGate: true,
            name: "Knowledge Gate",
            symbol: "𓂀",
            question: "What were ancient Egyptian obelisks commonly built to honor?",
            options: [
                "The gods and important rulers",
                "Farm animals",
                "Foreign merchants",
                "Fishing boats"
            ],
            answer: 0,
            description: "Obelisks were tall, four-sided stone monuments with pointed tops. Ancient Egyptians often placed them near temples. They were connected with the sun god and could honor gods, pharaohs, and important royal achievements.",
            fact: "Obelisks were monuments associated with the gods, the sun, and important rulers.",
            image: images.hieroglyphics
        }
    },
    {
        x: 1925,
        width: 45,
        height: 38,
        level: 2,
        passed: false,
        challenge: {
            isGate: true,
            name: "Knowledge Gate",
            symbol: "𓂀",
            question: "How did ancient Egyptians use mathematics and measurement?",
            options: [
                "To survey farmland and plan construction",
                "To create electric machines",
                "To predict modern weather",
                "To build automobiles"
            ],
            answer: 0,
            description: "Mathematics helped ancient Egyptians solve practical problems. They used measurement to survey farmland after Nile floods, calculate areas, manage supplies, and plan large construction projects.",
            fact: "Egyptians used mathematics and measurement for surveying land and planning construction.",
            image: images.pyramids
        }
    }
];


// CURRENT LEVEL ARTIFACTS

function getArtifacts() {
    return levels[currentLevel].artifacts;
}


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

    ctx.fillStyle = "#ffe6a1";
    ctx.beginPath();
    ctx.arc(760, 75, 42, 0, Math.PI * 2);
    ctx.fill();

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

    // PYRAMIDS RESTING DIRECTLY ON THE DESERT FLOOR

    drawPyramid(170 - cameraX * 0.4, groundY, 180, 180);
    drawPyramid(650 - cameraX * 0.4, groundY, 140, 160);
    drawPyramid(1100 - cameraX * 0.4, groundY, 200, 190);
    drawPyramid(1750 - cameraX * 0.4, groundY, 160, 170);

    ctx.fillStyle = "#d9ad68";
    ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

    ctx.fillStyle = "#a7773f";
    ctx.fillRect(0, groundY + 8, canvas.width, 8);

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

    ctx.fillStyle = "#57452f";
    ctx.fillRect(0, 0, canvas.width, 65);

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

    // WALL-MOUNTED TORCHES

    for (let i = 0; i < 4; i++) {

        const pillarX = i * 230 - (cameraX * 0.35 % 230);
        const torchX = pillarX + 62;

        ctx.fillStyle = "#65482c";
        ctx.fillRect(pillarX + 52, 218, 13, 8);

        ctx.fillStyle = "#c19a61";
        ctx.fillRect(pillarX + 54, 216, 9, 4);

        ctx.fillStyle = "#593d25";
        ctx.fillRect(torchX, 198, 10, 48);

        ctx.fillStyle = "#9a6738";
        ctx.fillRect(torchX + 2, 201, 3, 41);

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

        ctx.fillStyle = "#ff9f24";
        ctx.beginPath();
        ctx.ellipse(torchX + 5, 190, 10, 17, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff0a6";
        ctx.beginPath();
        ctx.ellipse(torchX + 5, 193, 4, 9, 0, 0, Math.PI * 2);
        ctx.fill();
    }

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

    ctx.fillStyle = "#100f18";
    ctx.fillRect(0, 0, canvas.width, 75);

    // DECORATED TOMB WALLS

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

    // STONE PILLARS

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


    // WALL-MOUNTED TORCHES ON TOMB PILLARS

    for (let i = 0; i < 5; i++) {

        const pillarX = i * 240 - (cameraX * 0.35 % 240);
        const torchX = pillarX + 62;

        // Stone bracket connecting torch to pillar

        ctx.fillStyle = "#6b5235";
        ctx.fillRect(pillarX + 52, 218, 15, 9);

        ctx.fillStyle = "#b18a43";
        ctx.fillRect(pillarX + 54, 216, 11, 4);

        // Wooden torch handle

        ctx.fillStyle = "#35251d";
        ctx.fillRect(torchX, 198, 10, 48);

        ctx.fillStyle = "#806342";
        ctx.fillRect(torchX + 2, 201, 3, 41);

        // Warm torchlight glow

        const glow = ctx.createRadialGradient(
            torchX + 5, 190, 2,
            torchX + 5, 190, 42
        );

        glow.addColorStop(0, "rgba(255, 150, 45, 0.45)");
        glow.addColorStop(1, "rgba(255, 120, 25, 0)");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(torchX + 5, 190, 42, 0, Math.PI * 2);
        ctx.fill();

        // Outer flame

        ctx.fillStyle = "#e87920";
        ctx.beginPath();
        ctx.ellipse(torchX + 5, 190, 10, 17, 0, 0, Math.PI * 2);
        ctx.fill();

        // Inner flame

        ctx.fillStyle = "#ffd45c";
        ctx.beginPath();
        ctx.ellipse(torchX + 5, 193, 4, 9, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // TOMB FLOOR

    ctx.fillStyle = "#382d29";
    ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

} // END OF drawTomb()


// DRAW PLAYER
// UPDATED: THE EXPLORER NOW HAS TWO ARMS AND TWO LEGS

function drawPlayer() {

    const x = player.x - cameraX;
    const y = player.y;

    // HEAD

    ctx.fillStyle = "#b87943";
    ctx.fillRect(x + 9, y, 18, 18);

    // HAIR

    ctx.fillStyle = "#29211c";
    ctx.fillRect(x + 8, y, 19, 5);

    // EYES

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x + 15, y + 10, 2.5, 0, Math.PI * 2);
    ctx.arc(x + 23, y + 10, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#241a14";
    ctx.beginPath();
    ctx.arc(x + 16, y + 10, 1.3, 0, Math.PI * 2);
    ctx.arc(x + 24, y + 10, 1.3, 0, Math.PI * 2);
    ctx.fill();

    // BODY / EGYPTIAN TUNIC

    ctx.fillStyle = "#f5e6bd";
    ctx.fillRect(x + 7, y + 18, 22, 20);

    // LEFT ARM

    ctx.fillStyle = "#f5e6bd";
    ctx.fillRect(x + 2, y + 20, 6, 12);

    // RIGHT ARM

    ctx.fillRect(x + 26, y + 20, 6, 12);

    // LEFT HAND

    ctx.fillStyle = "#b87943";
    ctx.beginPath();
    ctx.arc(x + 5, y + 34, 3, 0, Math.PI * 2);
    ctx.fill();

    // RIGHT HAND

    ctx.beginPath();
    ctx.arc(x + 29, y + 34, 3, 0, Math.PI * 2);
    ctx.fill();

    // GOLDEN BELT

    ctx.fillStyle = "#c28b32";
    ctx.fillRect(x + 7, y + 30, 22, 5);

    // LEFT LEG

    ctx.fillStyle = "#523a29";
    ctx.fillRect(x + 8, y + 38, 7, 10);

    // RIGHT LEG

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


// DRAW KNOWLEDGE GATES

function drawObstacles() {

    obstacles.forEach(obstacle => {

        if (obstacle.level !== currentLevel || obstacle.passed) {
            return;
        }

        const x = obstacle.x - cameraX;
        const blockY = groundY - obstacle.height;

        ctx.fillStyle = "#79543a";
        ctx.fillRect(
            x,
            blockY,
            obstacle.width,
            obstacle.height
        );

        ctx.fillStyle = "#b58a5c";
        ctx.fillRect(
            x + 5,
            blockY + 5,
            obstacle.width - 10,
            7
        );

        const bounce = Math.sin(Date.now() / 220 + obstacle.x) * 5;
        const markerX = x + obstacle.width / 2;
        const markerY = blockY - 24 + bounce;

        ctx.save();

        ctx.shadowColor = "#ffe36b";
        ctx.shadowBlur = 18;

        ctx.fillStyle = "#f5c75e";
        ctx.beginPath();
        ctx.arc(markerX, markerY, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#70451b";
        ctx.lineWidth = 2;
        ctx.stroke();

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

    // HISTORY EXPLANATION FIRST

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
                "Correct! The stone gate opens. " +
                item.fact +
                " You earned 50 points!";

            answerFeedback.className = "correct";

            gameMessage.textContent =
                "Knowledge gate unlocked! Keep exploring.";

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
            "You have reached the Temple of Knowledge! This ancient place holds secrets about Egyptian writing, religion, and daily life. Look for the glowing question mark above the stone gate. Answer its history challenge and collect the five treasures to continue your journey.",
            "You have reached the Pharaoh's Tomb, the final location of your adventure! Here you will learn about pharaohs, mummification, and ancient Egyptian beliefs about the afterlife. Look for the glowing question mark above the final stone gate, answer its history challenge, and collect the final five treasures."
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

        if (
            obstacle.level !== currentLevel ||
            obstacle.passed
        ) {
            continue;
        }

        const touching =
            player.x + player.width > obstacle.x &&
            player.x < obstacle.x + obstacle.width;

        if (touching) {

            keys = {};

            player.x = Math.max(
                0,
                obstacle.x - player.width - 2
            );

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

    if (
        !gameRunning ||
        questionActive ||
        journalOpen ||
        guideOpen
    ) {
        return;
    }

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


// END SCREEN WITH ROYAL CORONATION ANIMATION

function showEndPanel(title, message, isVictory = false) {

    endPanelOpen = true;

    const panel = document.createElement("section");

    panel.className = isVictory
        ? "end-panel royal-ceremony"
        : "end-panel";

    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");


    // CORONATION ANIMATION

    if (isVictory) {

        const stage = document.createElement("div");
        stage.className = "coronation-stage";

        const roomTitle = document.createElement("p");
        roomTitle.className = "throne-room-title";
        roomTitle.textContent = "THE ROYAL THRONE ROOM";

        stage.appendChild(roomTitle);


        // PHARAOH CHARACTER

        const king = document.createElement("div");
        king.className = "ceremony-pharaoh";

        king.innerHTML = `
            <div class="pharaoh-crown"></div>

            <div class="pharaoh-head">
                <div class="pharaoh-eyes"></div>
                <div class="pharaoh-beard"></div>
            </div>

            <div class="pharaoh-body"></div>

            <div class="pharaoh-arm pharaoh-arm-left">
                <div class="pharaoh-hand"></div>
            </div>

            <div class="pharaoh-arm pharaoh-arm-right">
                <div class="pharaoh-hand"></div>
            </div>

            <div class="pharaoh-legs">
                <div class="pharaoh-leg"></div>
                <div class="pharaoh-leg"></div>
            </div>

            <div class="pharaoh-feet">
                <div class="pharaoh-foot"></div>
                <div class="pharaoh-foot"></div>
            </div>
        `;


        // EXPLORER CHARACTER

        const explorer = document.createElement("div");
        explorer.className = "ceremony-explorer";

        explorer.innerHTML = `
            <div class="explorer-head">
                <div class="explorer-hair"></div>
                <div class="explorer-eyes"></div>
            </div>

            <div class="explorer-body"></div>

            <div class="explorer-belt"></div>

            <div class="explorer-arm explorer-arm-left">
                <div class="explorer-hand"></div>
            </div>

            <div class="explorer-arm explorer-arm-right">
                <div class="explorer-hand"></div>
            </div>

            <div class="explorer-legs">
                <div class="explorer-leg"></div>
                <div class="explorer-leg"></div>
            </div>

            <div class="explorer-foot explorer-foot-left"></div>
            <div class="explorer-foot explorer-foot-right"></div>
        `;


        // MOVING CROWN

        const crown = document.createElement("div");
        crown.className = "ceremony-crown";
        crown.textContent = "♛";

        explorer.appendChild(crown);


        // CELEBRATION

        const sparkles = document.createElement("div");
        sparkles.className = "ceremony-sparkles";
        sparkles.textContent = "✦ ✨ ⭐ ✨ ✦";

        const celebration = document.createElement("p");
        celebration.className = "coronation-text";
        celebration.textContent = "THE PHARAOH HONORS YOU!";


        // ADD CHARACTERS TO THE SCENE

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

    score += 300;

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
