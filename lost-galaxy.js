(() => {
  const canvas = document.querySelector("#galaxy-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) {
    console.error("LIKESTAR could not start because its game canvas is missing.");
    return;
  }

  const context = canvas.getContext("2d");
  if (!context) {
    console.error("LIKESTAR could not start because the browser does not support canvas rendering.");
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const byId = (id) => document.getElementById(id);
  const ui = {
    intro: byId("lg-intro"),
    profile: byId("profile-screen"),
    game: byId("game-screen"),
    start: byId("start-game"),
    continue: byId("continue-game"),
    introProfile: byId("view-profile-intro"),
    closeProfile: byId("close-profile"),
    profileButton: byId("profile-button"),
    location: byId("current-location-label"),
    sceneLabel: byId("scene-label"),
    starCount: byId("star-count"),
    xpCount: byId("xp-count"),
    xpProgress: byId("xp-progress"),
    level: byId("level-count"),
    questTitle: byId("quest-panel-title"),
    questDescription: byId("quest-description"),
    questProgress: byId("quest-progress-text"),
    questBar: byId("quest-progress-bar"),
    mapCount: byId("map-count"),
    regions: byId("region-list"),
    inventoryCount: byId("inventory-count"),
    inventory: byId("inventory-list"),
    achievementCount: byId("achievement-count"),
    achievements: byId("achievement-list"),
    sideQuestCount: byId("side-quest-count"),
    sideQuestList: byId("side-quest-list"),
    prompt: byId("interaction-prompt"),
    promptText: byId("interaction-text"),
    dialogue: byId("dialogue-panel"),
    portrait: byId("dialogue-portrait"),
    speaker: byId("dialogue-speaker"),
    dialogueText: byId("dialogue-text"),
    choices: byId("dialogue-choices"),
    dialogueNext: byId("dialogue-next"),
    pause: byId("pause-panel"),
    pauseButton: byId("pause-button"),
    resume: byId("resume-button"),
    restart: byId("restart-button"),
    title: byId("title-button"),
    returnTitle: byId("return-title"),
    sound: byId("sound-button"),
    toast: byId("game-toast"),
    touchInteract: byId("touch-interact"),
    touchContinue: byId("touch-continue")
  };

  const locations = [
    {
      id: "knowledge",
      name: "Knowledge Planet",
      short: "KNOWLEDGE PLANET · ADA",
      guide: "luma",
      guideName: "Luma",
      quest: "Find the ADA signal",
      description: "Meet Luma, then touch the star near the observatory.",
      items: [
        { id: "knowledge-star", label: "ADA signal", type: "star", x: 1050, y: 545 },
        { id: "square-pattern", label: "Square pattern note", type: "memory", questId: "square-signal", x: 825, y: 360 }
      ],
      sideNpc: {
        id: "neri",
        name: "Neri the Archivist",
        sprite: "neri",
        x: 540,
        y: 485,
        greeting: "Welcome, traveler. I'm Neri; I keep the academy's stories in careful order.",
        topicLabel: "Hour of Code",
        topicReply: "During Hour of Code, Fidan introduced children to ADA University, explained the Square Algorithm, and edited the event video.",
        quest: { id: "square-signal", title: "Restore the square signal", itemId: "square-pattern", itemLabel: "Square pattern note" }
      },
      archives: [{
        id: "record-ada-projects",
        label: "SITE 1101 field notes",
        kind: "book",
        x: 690,
        y: 565,
        speaker: "ADA Field Notes",
        portrait: "luma",
        lines: [
          { text: "Fidan's SITE 1101 projects connect Computer Science ideas with hands-on activities." },
          { text: "For Logic Gates, she constructed and tested a NOT gate and edited the project video. In Hour of Code, she introduced children to ADA University, explained the Square Algorithm, and edited the event video." },
          { text: "For LEGO Mindstorms EV3, she assisted with programming and robot functionality and helped film and edit the final video." },
          { text: "The projects gave her practice connecting a binary input to its inverted output, explaining an algorithm in clear steps, and supporting a robot's programming and functionality. They are class experiences, not claims of professional expertise." }
        ]
      }],
      palette: ["#09162d", "#172b52", "#65559f", "#9ee8ff"],
      blockers: [{ x: 575, y: 190, w: 190, h: 150 }, { x: 845, y: 555, w: 145, h: 86 }]
    },
    {
      id: "personality",
      name: "Personality Forest",
      short: "PERSONALITY FOREST · CURIOSITY",
      guide: "sylva",
      guideName: "Sylva",
      quest: "Follow the curiosity trail",
      description: "Talk with Sylva and find the curiosity crystal.",
      items: [
        { id: "personality-star", label: "Curiosity crystal", type: "star", x: 1110, y: 515 },
        { id: "curiosity-spark", label: "Curiosity spark", type: "memory", questId: "curiosity-trail", x: 625, y: 665 }
      ],
      sideNpc: {
        id: "pip",
        name: "Pip the Trailkeeper",
        sprite: "pip",
        x: 610,
        y: 480,
        greeting: "Hey, trailblazer! I'm Pip. Curiosity is much more fun when you follow it.",
        topicLabel: "Off-screen interests",
        topicReply: "Fidan enjoys Marvel and gaming, and she is interested in learning new languages. She has not named specific games, characters, or languages in her portfolio.",
        quest: { id: "curiosity-trail", title: "Find the curiosity spark", itemId: "curiosity-spark", itemLabel: "Curiosity spark" }
      },
      archives: [{
        id: "record-curiosity",
        label: "Curiosity postcard",
        kind: "book",
        x: 720,
        y: 565,
        speaker: "Curiosity Postcard",
        portrait: "sylva",
        lines: [
          { text: "A little note about what Fidan enjoys beyond coursework: she is a Marvel fan and likes gaming." },
          { text: "She is also interested in learning new languages. Her portfolio describes university as a chance to discover interests, meet people, and try new things." },
          { text: "The game leaves the details open: no particular language, game, or superhero has been named." }
        ]
      }],
      palette: ["#102b36", "#174c4c", "#347b67", "#b2ed9d"],
      blockers: [{ x: 445, y: 278, w: 75, h: 120 }, { x: 710, y: 264, w: 90, h: 145 }, { x: 985, y: 270, w: 90, h: 135 }]
    },
    {
      id: "skills",
      name: "Skill City",
      short: "SKILL CITY · LEARNING LAB",
      guide: "byte",
      guideName: "Byte",
      quest: "Solve the learning-lab puzzle",
      description: "Ask Byte about the console, solve its small logic puzzle, then collect the code star.",
      items: [
        { id: "skills-star", label: "Code star", type: "star", x: 1165, y: 520 },
        { id: "circuit-trace", label: "Circuit trace", type: "memory", questId: "circuit-trace", x: 980, y: 405 }
      ],
      sideNpc: {
        id: "coda",
        name: "Coda the Circuit Keeper",
        sprite: "coda",
        x: 920,
        y: 455,
        greeting: "Coda online. I maintain this lab and prefer testing ideas over guessing.",
        topicLabel: "Technical learning",
        topicReply: "Fidan constructed and tested a NOT gate, assisted with programming and robot functionality for a LEGO Mindstorms EV3 line-following robot, and is exploring Python. Python is a learning interest, not a claimed proficiency level.",
        quest: { id: "circuit-trace", title: "Trace the circuit signal", itemId: "circuit-trace", itemLabel: "Circuit trace" }
      },
      archives: [{
        id: "record-python",
        label: "Python learning log",
        kind: "terminal",
        x: 670,
        y: 275,
        speaker: "Learning Log",
        portrait: "byte",
        lines: [
          { text: "Python and Artificial Intelligence are subjects Fidan is interested in exploring." },
          { text: "She is still learning; this log does not assign a skill level or claim that she has completed AI projects." },
          { text: "Her practical class experiences so far include logic gates, the Square Algorithm activity, and helping with an EV3 line-following robot." }
        ]
      }],
      palette: ["#171e48", "#29356f", "#46579e", "#8ce9ff"],
      blockers: [{ x: 470, y: 190, w: 130, h: 160 }, { x: 840, y: 180, w: 130, h: 190 }, { x: 1030, y: 540, w: 160, h: 90 }]
    },
    {
      id: "community",
      name: "Community Kingdom",
      short: "COMMUNITY KINGDOM · TOGETHER",
      guide: "kite",
      guideName: "Kite",
      quest: "Light the community lanterns",
      description: "Meet Kite and find all three lanterns around the plaza.",
      items: [
        { id: "lantern-one", label: "Welcome lantern", type: "lantern", x: 580, y: 230 },
        { id: "lantern-two", label: "Teamwork lantern", type: "lantern", x: 885, y: 570 },
        { id: "lantern-three", label: "Service lantern", type: "lantern", x: 1170, y: 255 },
        { id: "community-ledger", label: "Community ledger", type: "memory", questId: "community-ledger", x: 1080, y: 430 }
      ],
      sideNpc: {
        id: "mira",
        name: "Mira the Event Steward",
        sprite: "mira",
        x: 650,
        y: 405,
        greeting: "It's good to meet you. I'm Mira, and I help keep this gathering connected.",
        topicLabel: "SSC, representation & service",
        topicReply: "Fidan's Student Success Community HR work includes recruitment announcements, application review, interviews, engagement, coordination, and meeting notes. As an EAPP Student Senator, she represents student perspectives. She also supports ADA Volunteers Movement events and campus tours.",
        quest: { id: "community-ledger", title: "Recover the community ledger", itemId: "community-ledger", itemLabel: "Community ledger" }
      },
      archives: [{
        id: "record-community",
        label: "Community service ledger",
        kind: "book",
        x: 710,
        y: 475,
        speaker: "Community Ledger",
        portrait: "kite",
        lines: [
          { text: "In the Student Success Community, Fidan supports HR work: recruitment announcements, reviewing applications, interviews, member engagement, and team coordination." },
          { text: "As an EAPP Student Senator, elected by fellow students, she helps represent student perspectives and support information sessions and meetings." },
          { text: "With ADA Volunteers Movement, she has helped at events and campus tours. After probation she became one of seven active volunteers and received a badge after being recognized among the year's most active volunteers." }
        ]
      }],
      palette: ["#20234f", "#463d78", "#805b9b", "#ffd291"],
      blockers: [{ x: 470, y: 245, w: 140, h: 110 }, { x: 835, y: 195, w: 155, h: 105 }, { x: 1055, y: 525, w: 145, h: 95 }]
    },
    {
      id: "dream",
      name: "Dream Galaxy",
      short: "DREAM GALAXY · NEXT CONSTELLATION",
      guide: "astra",
      guideName: "Astra",
      quest: "Chart the next constellation",
      description: "Talk with Astra, choose the ambition to chart, and find the distant star.",
      items: [
        { id: "dream-star", label: "Future star", type: "star", x: 1190, y: 230 },
        { id: "learning-route", label: "Learning route", type: "memory", questId: "learning-route", x: 620, y: 315 }
      ],
      sideNpc: {
        id: "orbi",
        name: "Orbi the Navigator",
        sprite: "orbi",
        x: 650,
        y: 460,
        greeting: "Hello, navigator. I'm Orbi. Every ambitious route begins with a first step.",
        topicLabel: "The next constellation",
        topicReply: "Fidan's long-term ambition is to become an AI Engineer. She is interested in AI and Python and wants to keep learning through Computer Science studies and meaningful future projects.",
        quest: { id: "learning-route", title: "Chart a learning route", itemId: "learning-route", itemLabel: "Learning route" }
      },
      archives: [{
        id: "record-future",
        label: "Future constellation log",
        kind: "terminal",
        x: 705,
        y: 535,
        speaker: "Future Constellation",
        portrait: "astra",
        lines: [
          { text: "Fidan's long-term ambition is to become an AI Engineer." },
          { text: "She is currently interested in Artificial Intelligence and Python. These are goals and learning interests, not a claim that she is already an AI Engineer." },
          { text: "The next part of the path is still being written through Computer Science studies, practical learning, and future projects." }
        ]
      }],
      palette: ["#161a48", "#303773", "#574a9d", "#a9eaff"],
      blockers: [{ x: 485, y: 545, w: 140, h: 80 }, { x: 800, y: 195, w: 135, h: 130 }, { x: 1040, y: 540, w: 155, h: 85 }]
    },
    {
      id: "secret",
      name: "Secret Dimension",
      short: "SECRET DIMENSION · EASTER EGG",
      guide: "echo",
      guideName: "Echo",
      quest: "Gather the quiet fragments",
      description: "Find three hidden fragments, speak with Echo, then solve the Rift Sentinel's pattern.",
      items: [
        { id: "secret-fragment-one", label: "Hidden fragment", type: "fragment", x: 410, y: 265 },
        { id: "secret-fragment-two", label: "Hidden fragment", type: "fragment", x: 920, y: 500 },
        { id: "secret-fragment-three", label: "Hidden fragment", type: "fragment", x: 1195, y: 245 },
        { id: "story-thread", label: "Story thread", type: "memory", questId: "story-thread", x: 1100, y: 590 }
      ],
      sideNpc: {
        id: "patch",
        name: "Patch the Chronicle Keeper",
        sprite: "mushroom",
        x: 540,
        y: 450,
        greeting: "A quiet hello from Patch. Stories are threads; one honest detail can lead to another.",
        topicLabel: "A story still in progress",
        topicReply: "Fidan is a first-year Computer Science student whose story includes study, projects, community responsibilities, volunteering, and interests still growing. Her AI Engineering ambition is a goal for the future, not a current job title.",
        quest: { id: "story-thread", title: "Recover the story thread", itemId: "story-thread", itemLabel: "Story thread" }
      },
      archives: [{
        id: "record-hidden-note",
        label: "Hidden story note",
        kind: "memory",
        x: 715,
        y: 295,
        speaker: "A Note in the Dark",
        portrait: "echo",
        lines: [
          { text: "You found a quiet corner of the atlas. Fidan's story here is not a finished résumé: it is a first-year student's record of learning, service, and questions still ahead." },
          { text: "The interests she has shared are technology, AI, Python, Marvel, gaming, and learning new languages. The ambition she has named is AI engineering." },
          { text: "The guides are fictional. The experiences and goals they point to belong to Fidan's portfolio." }
        ]
      }],
      palette: ["#16112c", "#302052", "#54407d", "#dfbaff"],
      blockers: [{ x: 590, y: 505, w: 135, h: 90 }, { x: 835, y: 205, w: 130, h: 110 }]
    }
  ];

  const guides = {
    luma: { colors: ["#64e5ff", "#fff0a5", "#3083c0"], style: "star" },
    sylva: { colors: ["#7fe3a2", "#dbb26e", "#874e79"], style: "mushroom" },
    byte: { colors: ["#d0a6ff", "#83eaff", "#4a508f"], style: "visor" },
    kite: { colors: ["#ff9b92", "#79e4d3", "#a64874"], style: "scarf" },
    astra: { colors: ["#c59aff", "#8ff1ff", "#534a9f"], style: "cape" },
    echo: { colors: ["#9383d5", "#74e8dc", "#252242"], style: "hood" },
    mushroom: { colors: ["#ffd08a", "#f2f0bf", "#7d4d74"], style: "mushroom" },
    neri: { colors: ["#e7c68c", "#fff0bc", "#544668"], style: "librarian" },
    pip: { colors: ["#80dca1", "#f0d998", "#415c55"], style: "ranger" },
    coda: { colors: ["#a9eaff", "#ffe29a", "#344d77"], style: "drone" },
    mira: { colors: ["#ee9d9c", "#a9f0d9", "#604c78"], style: "steward" },
    orbi: { colors: ["#c9a7ff", "#91eaff", "#403d72"], style: "astronomer" }
  };

  const achievements = [
    ["knowledge", "First signal"],
    ["personality", "Curiosity found"],
    ["skills", "Puzzle solver"],
    ["community", "Light the plaza"],
    ["dream", "Future charted"],
    ["secret", "Atlas complete"],
    ["sentinel", "Rift Sentinel"]
  ];

  const areaIds = locations.map((location) => location.id);
  const starIds = ["knowledge-star", "personality-star", "skills-star", "community-star", "dream-star"];
  const sideQuestIds = locations.map((location) => location.sideNpc.quest.id);
  const storage = window.GameProgress;
  const saved = storage ? storage.get("lostGalaxy") : {};
  const savedList = (value) => Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
  const savedNumber = (value) => Number.isFinite(value) && value >= 0 ? value : 0;
  const state = {
    area: areaIds.includes(saved.area) ? saved.area : "knowledge",
    stars: savedList(saved.stars).filter((id) => starIds.includes(id)),
    items: savedList(saved.items),
    completed: savedList(saved.completed).filter((id) => areaIds.includes(id)),
    met: savedList(saved.met).filter((id) => Object.prototype.hasOwnProperty.call(guides, id)),
    sideQuests: savedList(saved.sideQuests).filter((id) => sideQuestIds.includes(id)),
    sideQuestDone: savedList(saved.sideQuestDone).filter((id) => sideQuestIds.includes(id)),
    puzzleSolved: saved.puzzleSolved === true,
    bossDefeated: saved.bossDefeated === true,
    dreamChoice: saved.dreamChoice === "AI Engineer" ? "AI Engineer" : "",
    xp: savedNumber(saved.xp),
    started: saved.started === true
  };

  const player = { x: 140, y: 330, width: 25, height: 34, facing: "down", frame: 0 };
  const heldKeys = new Set();
  let activeScreen = "intro";
  let returnScreen = "intro";
  let gamePhase = "idle";
  let dialogue = null;
  let nearby = null;
  let cameraX = 0;
  let cameraY = 0;
  let lastFrame = 0;
  let toastTimer = 0;
  let soundEnabled = false;
  let audioContext = null;
  let movementClock = 0;
  let savedProfile = false;
  let profileReturnFocus = null;

  const WORLD = { width: 1500, height: 820 };
  const VIEW = { width: canvas.width, height: canvas.height };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const currentLocation = () => locations.find((location) => location.id === state.area) || locations[0];
  const areaIndex = (id) => areaIds.indexOf(id);
  const rectsOverlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function isUnlocked(id) {
    const index = areaIndex(id);
    if (index < 0) return false;
    if (index === 0) return true;
    if (id === "secret") {
      return locations.slice(0, 5).every((location) => state.completed.includes(location.id))
        && starIds.every((star) => state.stars.includes(star));
    }
    return state.completed.includes(locations[index - 1].id);
  }

  function questProgress(id) {
    if (id === "knowledge") return [Number(state.met.includes("luma")), Number(state.stars.includes("knowledge-star"))];
    if (id === "personality") return [Number(state.met.includes("sylva")), Number(state.stars.includes("personality-star"))];
    if (id === "skills") return [Number(state.puzzleSolved), Number(state.stars.includes("skills-star"))];
    if (id === "community") return [
      Number(state.met.includes("kite")),
      ...["lantern-one", "lantern-two", "lantern-three"].map((item) => Number(state.items.includes(item)))
    ];
    if (id === "dream") return [
      Number(state.met.includes("astra")),
      Number(state.dreamChoice === "AI Engineer"),
      Number(state.stars.includes("dream-star"))
    ];
    return [
      Number(state.met.includes("echo")),
      ...["secret-fragment-one", "secret-fragment-two", "secret-fragment-three"].map((item) => Number(state.items.includes(item))),
      Number(state.bossDefeated)
    ];
  }

  function isQuestComplete(id) {
    if (id === "knowledge") return state.met.includes("luma") && state.stars.includes("knowledge-star");
    if (id === "personality") return state.met.includes("sylva") && state.stars.includes("personality-star");
    if (id === "skills") return state.puzzleSolved && state.stars.includes("skills-star");
    if (id === "community") return state.met.includes("kite")
      && ["lantern-one", "lantern-two", "lantern-three"].every((item) => state.items.includes(item));
    if (id === "dream") return state.met.includes("astra") && state.dreamChoice === "AI Engineer" && state.stars.includes("dream-star");
    return state.met.includes("echo")
      && ["secret-fragment-one", "secret-fragment-two", "secret-fragment-three"].every((item) => state.items.includes(item))
      && state.bossDefeated;
  }

  function persist() {
    if (!storage) {
      byId("progress-status").textContent = "Local save is unavailable in this browser.";
      return;
    }
    const didSave = storage.save("lostGalaxy", {
      area: state.area,
      stars: state.stars,
      items: state.items,
      completed: state.completed,
      met: state.met,
      sideQuests: state.sideQuests,
      sideQuestDone: state.sideQuestDone,
      puzzleSolved: state.puzzleSolved,
      bossDefeated: state.bossDefeated,
      dreamChoice: state.dreamChoice,
      xp: state.xp,
      started: state.started
    });
    savedProfile = didSave || savedProfile;
    if (didSave) ui.continue.hidden = false;
  }

  function showToast(message) {
    ui.toast.textContent = message;
    ui.toast.hidden = false;
    toastTimer = 2.8;
  }

  function playTone(frequency, duration = 0.1) {
    if (!soundEnabled) return;
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;
    if (!audioContext) audioContext = new AudioContextConstructor();
    if (audioContext.state === "suspended") {
      audioContext.resume().catch((error) => console.error("Unable to resume game audio:", error));
    }
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.055, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  }

  function setScreen(screen) {
    activeScreen = screen;
    ui.intro.hidden = screen !== "intro";
    ui.profile.hidden = screen !== "profile";
    ui.game.hidden = screen !== "game";
    if (screen === "game") canvas.focus({ preventScroll: true });
  }

  function drawPortrait(type, emotion = "neutral") {
    const portraitContext = ui.portrait.getContext("2d");
    if (!portraitContext) return;
    portraitContext.clearRect(0, 0, ui.portrait.width, ui.portrait.height);
    const colors = guides[type] ? guides[type].colors : ["#6bd9ff", "#f0d7ff", "#34558e"];
    const gradient = portraitContext.createLinearGradient(0, 0, 112, 112);
    gradient.addColorStop(0, "#203d69");
    gradient.addColorStop(1, "#11192f");
    portraitContext.fillStyle = gradient;
    portraitContext.fillRect(0, 0, 112, 112);
    for (let i = 0; i < 10; i += 1) {
      const x = (i * 37 + 13) % 108;
      const y = (i * 29 + 7) % 104;
      portraitContext.fillStyle = i % 2 ? "rgba(147,204,255,.55)" : "rgba(220,192,255,.45)";
      portraitContext.fillRect(x, y, 2, 2);
    }
    drawSprite(portraitContext, 56, 83, type, 0, 1.65, true);
    portraitContext.fillStyle = colors[1];
    portraitContext.fillRect(88, 14, 5, 5);
    portraitContext.fillStyle = "#2b2443";
    if (emotion === "happy") {
      portraitContext.fillRect(50, 62, 12, 3);
      portraitContext.fillRect(48, 60, 3, 3);
      portraitContext.fillRect(61, 60, 3, 3);
    } else if (emotion === "curious") {
      portraitContext.fillRect(47, 49, 7, 2);
      portraitContext.fillRect(59, 47, 7, 2);
      portraitContext.fillRect(53, 63, 7, 3);
    } else if (emotion === "focused") {
      portraitContext.fillRect(47, 51, 8, 2);
      portraitContext.fillRect(59, 51, 8, 2);
      portraitContext.fillRect(53, 63, 8, 2);
    } else if (emotion === "warm") {
      portraitContext.fillRect(49, 61, 3, 2);
      portraitContext.fillRect(62, 61, 3, 2);
      portraitContext.fillRect(53, 63, 8, 3);
    }
  }

  function openDialogue(speaker, portraitType, lines, onClose) {
    dialogue = {
      speaker,
      portraitType,
      lines: lines.map((line) => ({ ...line })),
      index: 0,
      characterCount: 0,
      chosen: false,
      typed: false,
      onClose: typeof onClose === "function" ? onClose : null
    };
    ui.dialogue.hidden = false;
    ui.prompt.hidden = true;
    ui.speaker.textContent = speaker;
    drawPortrait(portraitType);
    updateDialogueText();
    updateHud();
    playTone(520, 0.08);
  }

  function updateDialogueText() {
    if (!dialogue) return;
    const line = dialogue.lines[dialogue.index];
    if (!line) {
      closeDialogue();
      return;
    }
    dialogue.characterCount = 0;
    dialogue.typed = false;
    dialogue.chosen = false;
    drawPortrait(dialogue.portraitType, line.emotion || "neutral");
    ui.dialogueText.textContent = "";
    ui.choices.replaceChildren();
    ui.dialogueNext.hidden = true;
    if (line.choices && line.choices.length) {
      line.choices.forEach((choice) => {
        const button = document.createElement("button");
        button.className = "lg-choice-button";
        button.type = "button";
        button.disabled = true;
        button.textContent = choice.label;
        button.addEventListener("click", () => selectDialogueChoice(choice));
        ui.choices.append(button);
      });
    }
  }

  function selectDialogueChoice(choice) {
    if (!dialogue || dialogue.chosen) return;
    dialogue.chosen = true;
    if (typeof choice.effect === "function") choice.effect();
    ui.choices.replaceChildren();
    const reply = { text: choice.reply || "The star path glimmers ahead.", emotion: choice.emotion || "neutral" };
    dialogue.lines.splice(dialogue.index + 1, 0, reply);
    advanceDialogue();
    ui.dialogueText.focus();
  }

  function advanceDialogue() {
    if (!dialogue) return;
    const line = dialogue.lines[dialogue.index];
    if (!dialogue.typed) {
      dialogue.characterCount = line.text.length;
      dialogue.typed = true;
      ui.dialogueText.textContent = line.text;
      ui.dialogueNext.hidden = Boolean(line.choices && line.choices.length && !dialogue.chosen);
      ui.choices.querySelectorAll("button").forEach((button) => {
        button.disabled = false;
      });
      return;
    }
    if (line.choices && line.choices.length && !dialogue.chosen) return;
    dialogue.index += 1;
    if (dialogue.index >= dialogue.lines.length) {
      closeDialogue();
      return;
    }
    updateDialogueText();
  }

  function closeDialogue() {
    if (!dialogue) return;
    const onClose = dialogue.onClose;
    dialogue = null;
    ui.dialogue.hidden = true;
    ui.choices.replaceChildren();
    if (onClose) onClose();
    updateHud();
    if (activeScreen === "game") canvas.focus();
  }

  function addStar(item) {
    if (!state.stars.includes(item.id)) {
      state.stars.push(item.id);
      if (!state.items.includes(item.id)) state.items.push(item.id);
      showToast(`${item.label} discovered · +10 XP`);
      state.xp += 10;
      playTone(780, 0.2);
    }
  }

  function collectItem(item) {
    if (state.items.includes(item.id)) return;
    state.items.push(item.id);
    if (item.type === "star") {
      addStar(item);
    } else if (item.type === "memory") {
      state.sideQuests = state.sideQuests.filter((id) => id !== item.questId);
      if (!state.sideQuestDone.includes(item.questId)) state.sideQuestDone.push(item.questId);
      state.xp += 25;
      showToast(`${item.label} recovered · side quest complete · +25 XP`);
      playTone(740, 0.18);
    } else if (item.type === "archive") {
      state.xp += 5;
      showToast(`${item.label} recorded · +5 XP`);
      playTone(660, 0.12);
    } else {
      showToast(`${item.label} collected`);
      playTone(660, 0.12);
      if (item.id === "lantern-three" && ["lantern-one", "lantern-two", "lantern-three"].every((id) => state.items.includes(id))) {
        const communityStar = { id: "community-star", label: "Community star" };
        addStar(communityStar);
      }
    }
    checkQuestCompletion();
    persist();
    updateHud();
  }

  function completeQuest(location) {
    if (state.completed.includes(location.id) || !isQuestComplete(location.id)) return;
    state.completed.push(location.id);
    state.xp += 40;
    showToast(`${location.name} mapped · quest complete · +40 XP`);
    playTone(880, 0.24);
    persist();
  }

  function checkQuestCompletion() {
    locations.forEach(completeQuest);
    updateHud();
  }

  function addMet(type) {
    if (!state.met.includes(type)) state.met.push(type);
    checkQuestCompletion();
    persist();
  }

  function acceptSideQuest(npc) {
    const questId = npc.quest.id;
    if (state.sideQuestDone.includes(questId) || state.sideQuests.includes(questId)) return;
    state.sideQuests.push(questId);
    showToast(`Optional mission added: ${npc.quest.title}`);
    persist();
    updateHud();
  }

  function sideNpcLines(npc) {
    const questId = npc.quest.id;
    const completed = state.sideQuestDone.includes(questId);
    const accepted = state.sideQuests.includes(questId);
    const missionLabel = completed ? "Revisit the memory" : accepted ? "Where is the memory?" : "Take an optional mission";
    const missionReply = completed
      ? "The memory is safely recorded in your inventory. Thanks for helping preserve this part of the atlas."
      : accepted
        ? `The ${npc.quest.itemLabel.toLowerCase()} is glowing somewhere in this world. Explore and press Space when you find it.`
        : `Find the ${npc.quest.itemLabel.toLowerCase()} hidden in this world. It records a real part of Fidan's story; the search itself is just a game.`;
    return [
      { text: npc.greeting, emotion: "happy" },
      {
        text: "What would you like to explore?",
        emotion: "curious",
        choices: [
          { label: npc.topicLabel, reply: npc.topicReply, emotion: "warm" },
          {
            label: missionLabel,
            reply: missionReply,
            emotion: completed ? "happy" : "focused",
            effect: () => acceptSideQuest(npc)
          },
          { label: "Not now", reply: "No rush. I'll be here if you want to explore this part of the atlas later.", emotion: "neutral" }
        ]
      }
    ];
  }

  function interactSentinel() {
    if (state.bossDefeated) {
      openDialogue("Rift Sentinel", "echo", [{ text: "The pattern is quiet now. Your atlas is complete, and the next chapter belongs to Fidan's real-world learning journey.", emotion: "warm" }]);
      return;
    }
    openDialogue("Rift Sentinel", "echo", [{
      text: "The final signal is guarded by a pattern. Double, double, double: 2, 4, 8... what comes next?",
      emotion: "focused",
      choices: [
        {
          label: "12",
          reply: "Not quite. Look at how each number changes from the one before it, then try the sequence again.",
          emotion: "curious"
        },
        {
          label: "16",
          reply: "Pattern solved! The Rift Sentinel yields the final signal. You earned the Atlas Guardian achievement and 50 XP.",
          emotion: "happy",
          effect: () => {
            state.bossDefeated = true;
            state.xp += 50;
            playTone(960, 0.25);
            checkQuestCompletion();
            showToast("Rift Sentinel defeated · +50 XP");
            persist();
          }
        },
        {
          label: "24",
          reply: "The sequence doubles each time. Take another look and try once more.",
          emotion: "curious"
        }
      ]
    }]);
  }

  function guideLines(location) {
    if (location.id === "knowledge") {
      if (!state.met.includes("luma")) addMet("luma");
      return [
        { text: "Welcome, explorer. I'm Luma, keeper of the first signal. Fidan is a first-year Computer Science student at ADA University's School of IT and Engineering." },
        {
          text: "What would you like to know about the beginning of her journey?",
          choices: [
            {
              label: "Why Computer Science?",
              reply: "Her portfolio says she's interested in technology and AI, but it doesn't give one specific reason she chose Computer Science. I won't invent an origin story for her."
            },
            {
              label: "What has she worked on?",
              reply: "Her SITE 1101 work includes a logic-gates project, an Hour of Code activity, and helping with a LEGO Mindstorms EV3 line-following robot. The field notes nearby tell you more."
            },
            {
              label: "What is ADA like for her?",
              reply: "She describes university as a chance to discover new interests, meet people, and try new things beyond the classroom."
            }
          ]
        }
      ];
    }
    if (location.id === "personality") {
      if (!state.met.includes("sylva")) addMet("sylva");
      return [
        { text: "Mushroom greetings! I'm Sylva. Fidan is curious about technology and AI, and she likes learning through projects and new experiences." },
        {
          text: "I keep a few of her interests pressed between these pages. Which one should we open?",
          choices: [
            {
              label: "Stories & games",
              reply: "She's a Marvel fan and enjoys gaming. Her portfolio doesn't name a particular game or character."
            },
            {
              label: "Learning languages",
              reply: "Learning new languages is one of her interests. The important part is staying curious and making room for new things."
            },
            {
              label: "What kind of person is she?",
              reply: "She values meeting people, discovering interests, and trying new things at university. That's what this forest's curiosity trail is about."
            }
          ]
        }
      ];
    }
    if (location.id === "skills") {
      if (!state.met.includes("byte")) addMet("byte");
      return [
        { text: "Beep! I'm Byte, lab assistant. Python and AI are subjects Fidan is interested in learning about; her portfolio doesn't claim a particular proficiency level." },
        {
          text: "Her first-year projects are practical starting points. Which log should I open?",
          choices: [
            {
              label: "Python & AI",
              reply: "They are current interests and learning goals. Her longer-term ambition is to become an AI Engineer."
            },
            {
              label: "SITE 1101 projects",
              reply: "She constructed and tested a NOT gate, introduced children to ADA and explained the Square Algorithm, and assisted with programming and robot functionality for an EV3 line-following robot. She also edited project videos and helped film the robotics video."
            },
            {
              label: "What did she practise?",
              reply: "The project pages describe practising circuit testing and connecting binary inputs with inverted outputs, breaking an algorithm into clear steps, and supporting robot programming and functionality."
            },
            {
              label: "The learning console",
              reply: state.puzzleSolved
                ? "You solved it already. The code star is waiting near the far side of the lab."
                : "Try the console beside me. The puzzle is about understanding a problem before choosing a solution."
            }
          ]
        }
      ];
    }
    if (location.id === "community") {
      if (!state.met.includes("kite")) addMet("kite");
      return [
        { text: "Hey there! I'm Kite. Fidan's community work has three strands: Student Success Community HR, EAPP student representation, and volunteering with ADA Volunteers Movement." },
        {
          text: "Want to hear about a particular part of the work?",
          choices: [
            {
              label: "SSC HR",
              reply: "She supports recruitment announcements, application review, interviews, member engagement, and team coordination. She also helps document meetings and follow up on responsibilities."
            },
            {
              label: "EAPP Student Senator",
              reply: "Fellow students elected her. She helps represent their perspectives and supports information sessions and monthly meetings."
            },
            {
              label: "Volunteering",
              reply: "She has helped at university events and campus tours. After probation she became one of seven active volunteers and received a badge after recognition among the year's most active volunteers."
            }
          ]
        }
      ];
    }
    if (location.id === "dream") {
      if (!state.met.includes("astra")) addMet("astra");
      return [
        { text: "I'm Astra, watcher of distant possibilities. Fidan's long-term ambition is to become an AI Engineer. Python and Artificial Intelligence are interests she's exploring." },
        {
          text: state.dreamChoice === "AI Engineer"
            ? "You've already charted that ambition. What else belongs in the picture?"
            : "Which part of her next constellation should we chart?",
          choices: [
            {
              label: "AI Engineer",
              reply: "Constellation charted. It's a future ambition, not a title she has already earned. The route ahead is learning and practical experience.",
              effect: () => {
                state.dreamChoice = "AI Engineer";
                checkQuestCompletion();
                persist();
              }
            },
            {
              label: "How is she preparing?",
              reply: "She is studying Computer Science at ADA and exploring AI and Python. Her next steps are still ahead, one learning experience at a time."
            },
            {
              label: "Maybe later",
              reply: "The future star will be here when you're ready."
            }
          ]
        }
      ];
    }
    if (!state.met.includes("echo")) addMet("echo");
    return [
      { text: "A quiet welcome, explorer. I'm Echo, keeper of the hidden notes. These fragments don't unlock invented credentials; they point back to learning, community, and goals Fidan has actually shared." },
      {
        text: "The hidden note holds the thread tying the atlas together. Which part are you thinking about?",
        choices: [
          {
            label: "Her story so far",
            reply: "A first-year Computer Science student, learning through class projects and taking on real responsibilities in student and volunteer communities."
          },
          {
            label: "What comes next?",
            reply: "Fidan hopes to become an AI Engineer. The game ends with that ambition still ahead of her, because a learning journey should leave room to grow."
          }
        ]
      }
    ];
  }

  function interactGuide(type) {
    const location = currentLocation();
    openDialogue(location.guideName, type, guideLines(location));
  }

  function interactConsole() {
    if (state.puzzleSolved) {
      openDialogue("Byte's Learning Console", "byte", [{ text: "Console complete. The puzzle was about choosing to inspect a problem before trying to solve it. The code star is ready to collect." }]);
      return;
    }
    openDialogue("Byte's Learning Console", "byte", [{
      text: "A tiny challenge: before choosing a solution, what is the most useful first step?",
      choices: [
        {
          label: "Understand the problem",
          reply: "Exactly. Reading and understanding the problem gives you a better starting point. The code star has appeared.",
          effect: () => {
            state.puzzleSolved = true;
            state.xp += 15;
            showToast("Learning-lab puzzle solved · +15 XP");
            persist();
          }
        },
        { label: "Guess without looking", reply: "That can be tempting, but first inspect what the problem is asking. Try the console again." }
      ]
    }]);
  }

  function itemExists(item) {
    if (item.type === "star" && state.stars.includes(item.id)) return false;
    if (item.type === "memory") {
      return state.sideQuests.includes(item.questId)
        && !state.sideQuestDone.includes(item.questId)
        && !state.items.includes(item.id);
    }
    return !state.items.includes(item.id);
  }

  function currentItems() {
    const location = currentLocation();
    return location.items.filter((item) => itemExists(item)
      && !(location.id === "skills" && item.type === "star" && !state.puzzleSolved));
  }

  function nearbyTarget() {
    const location = currentLocation();
    const playerCenter = { x: player.x + player.width / 2, y: player.y + player.height / 2 };
    const guide = { kind: "guide", x: 310, y: 430, label: `Talk to ${location.guideName}`, type: location.guide };
    if (distance(playerCenter, guide) < 70) return guide;
    const sideNpc = location.sideNpc;
    if (distance(playerCenter, sideNpc) < 70) {
      return { kind: "sideNpc", npc: sideNpc, label: `Talk to ${sideNpc.name}` };
    }
    if (location.id === "skills" && !state.puzzleSolved) {
      const consoleTarget = { kind: "console", x: 700, y: 425, label: "Use learning console" };
      if (distance(playerCenter, consoleTarget) < 72) return consoleTarget;
    }
    const archive = location.archives.find((entry) => !state.items.includes(entry.id) && distance(playerCenter, entry) < 54);
    if (archive) return { kind: "archive", archive, label: `Read ${archive.label}` };
    const item = currentItems().find((candidate) => distance(playerCenter, candidate) < 52);
    if (item) return { kind: "item", item, label: `Collect ${item.label}` };
    const fragmentsFound = ["secret-fragment-one", "secret-fragment-two", "secret-fragment-three"]
      .every((id) => state.items.includes(id));
    if (location.id === "secret" && fragmentsFound && state.met.includes("echo") && !state.bossDefeated
      && distance(playerCenter, { x: 1320, y: 520 }) < 82) {
      return { kind: "sentinel", x: 1320, y: 520, label: "Challenge the Rift Sentinel" };
    }
    if (player.x > WORLD.width - 92) {
      const next = locations[areaIndex(location.id) + 1];
      if (next) return { kind: "portal", direction: 1, label: isUnlocked(next.id) ? `Travel to ${next.name}` : `Quest required: ${next.name}` };
    }
    if (player.x < 54 && areaIndex(location.id) > 0) {
      const previous = locations[areaIndex(location.id) - 1];
      return { kind: "portal", direction: -1, label: `Return to ${previous.name}` };
    }
    return null;
  }

  function interact() {
    if (activeScreen !== "game" || gamePhase !== "play" || ui.pause.hidden === false || dialogue) return;
    const target = nearbyTarget();
    if (!target) {
      showToast("Move closer to a guide, star, console, or portal.");
      return;
    }
    if (target.kind === "guide") {
      interactGuide(target.type);
    } else if (target.kind === "sideNpc") {
      openDialogue(target.npc.name, target.npc.sprite, sideNpcLines(target.npc));
    } else if (target.kind === "console") {
      interactConsole();
    } else if (target.kind === "sentinel") {
      interactSentinel();
    } else if (target.kind === "archive") {
      openDialogue(target.archive.speaker, target.archive.portrait, target.archive.lines, () => {
        collectItem({ id: target.archive.id, label: target.archive.label, type: "archive" });
      });
    } else if (target.kind === "item") {
      collectItem(target.item);
    } else if (target.kind === "portal") {
      travel(target.direction);
    }
  }

  function travel(direction) {
    const nextIndex = areaIndex(state.area) + direction;
    const next = locations[nextIndex];
    if (!next) return;
    if (!isUnlocked(next.id)) {
      showToast(`Complete "${currentLocation().quest}" to unlock this portal.`);
      playTone(180, 0.11);
      return;
    }
    state.area = next.id;
    player.x = direction > 0 ? 105 : WORLD.width - 155;
    player.y = 330;
    player.facing = direction > 0 ? "right" : "left";
    nearby = null;
    persist();
    updateHud();
    showToast(`Entered ${next.name}`);
    playTone(620, 0.16);
  }

  function getRegionIndex(id) {
    return areaIndex(id) + 1;
  }

  function updateHud() {
    const location = currentLocation();
    const index = areaIndex(location.id);
    const progress = questProgress(location.id);
    const done = progress.filter(Boolean).length;
    const max = progress.length;
    ui.location.textContent = location.name;
    ui.sceneLabel.textContent = location.short;
    ui.starCount.textContent = String(state.stars.length);
    ui.xpCount.textContent = String(state.xp);
    ui.xpProgress.style.width = `${Math.min(100, state.xp % 100)}%`;
    ui.level.textContent = String(Math.floor(state.xp / 100) + 1);
    ui.questTitle.textContent = location.quest;
    ui.questDescription.textContent = isQuestComplete(location.id) ? "Quest complete. A new constellation is within reach." : location.description;
    ui.questProgress.textContent = `${done} / ${max} discoveries`;
    ui.questBar.style.width = `${max ? (done / max) * 100 : 0}%`;
    ui.mapCount.textContent = `${String(index + 1).padStart(2, "0")} / 06`;
    ui.regions.replaceChildren();
    locations.forEach((entry, entryIndex) => {
      const button = document.createElement("button");
      button.className = `lg-region-button${entry.id === location.id ? " is-current" : ""}`;
      button.type = "button";
      button.disabled = !isUnlocked(entry.id) || Boolean(dialogue) || !ui.pause.hidden;
      button.setAttribute("aria-current", entry.id === location.id ? "location" : "false");
      button.innerHTML = `<span class="lg-region-symbol" aria-hidden="true">${entry.id === "secret" ? "◇" : ["✦", "❋", "⌘", "♡", "☄"][entryIndex]}</span><span>${entry.name}</span>`;
      button.addEventListener("click", () => {
        if (button.disabled || dialogue || !ui.pause.hidden || entry.id === state.area) return;
        state.area = entry.id;
        player.x = 130;
        player.y = 330;
        player.facing = "down";
        nearby = null;
        persist();
        updateHud();
        showToast(`Fast travel: ${entry.name}`);
      });
      ui.regions.append(button);
    });
    const inventoryNames = {
      "knowledge-star": "ADA signal",
      "personality-star": "Curiosity crystal",
      "skills-star": "Code star",
      "community-star": "Community star",
      "dream-star": "Future star",
      "lantern-one": "Welcome lantern",
      "lantern-two": "Teamwork lantern",
      "lantern-three": "Service lantern",
      "secret-fragment-one": "Hidden fragment",
      "secret-fragment-two": "Hidden fragment",
      "secret-fragment-three": "Hidden fragment",
      "record-ada-projects": "SITE 1101 field notes",
      "record-curiosity": "Curiosity postcard",
      "record-python": "Python learning log",
      "record-community": "Community service ledger",
      "record-future": "Future constellation log",
      "record-hidden-note": "Hidden story note",
      "square-pattern": "Square pattern note",
      "curiosity-spark": "Curiosity spark",
      "circuit-trace": "Circuit trace",
      "community-ledger": "Community ledger",
      "learning-route": "Learning route",
      "story-thread": "Story thread"
    };
    const inventoryItems = state.items.filter((item) => Object.prototype.hasOwnProperty.call(inventoryNames, item));
    ui.inventoryCount.textContent = String(inventoryItems.length);
    ui.inventory.replaceChildren();
    if (!inventoryItems.length) {
      const empty = document.createElement("li");
      empty.className = "lg-inventory-empty";
      empty.textContent = "No keepsakes yet.";
      ui.inventory.append(empty);
    } else {
      inventoryItems.forEach((item) => {
        const node = document.createElement("li");
        node.className = "is-earned";
        node.innerHTML = `<span class="lg-inventory-mark" aria-hidden="true">✦</span><span>${inventoryNames[item]}</span>`;
        ui.inventory.append(node);
      });
    }
    ui.sideQuestCount.textContent = `${state.sideQuestDone.length} / ${sideQuestIds.length}`;
    ui.sideQuestList.replaceChildren();
    locations.forEach((entry) => {
      const quest = entry.sideNpc.quest;
      const done = state.sideQuestDone.includes(quest.id);
      const active = state.sideQuests.includes(quest.id);
      const node = document.createElement("li");
      const title = document.createElement("span");
      const status = document.createElement("small");
      node.className = done ? "is-done" : active ? "is-active" : "";
      title.textContent = quest.title;
      status.textContent = done ? "FOUND" : active ? "ACTIVE" : "OPTIONAL";
      node.append(title, status);
      ui.sideQuestList.append(node);
    });
    ui.achievementCount.textContent = `${state.completed.length + Number(state.bossDefeated)} / ${achievements.length}`;
    ui.achievements.replaceChildren();
    achievements.forEach(([id, name]) => {
      const earned = id === "sentinel" ? state.bossDefeated : state.completed.includes(id);
      const node = document.createElement("li");
      if (earned) node.className = "is-earned";
      node.innerHTML = `<span class="lg-inventory-mark" aria-hidden="true">${earned ? "✦" : "·"}</span><span>${name}</span>`;
      ui.achievements.append(node);
    });
    updatePrompt();
  }

  function updatePrompt() {
    ui.prompt.hidden = !nearby || Boolean(dialogue) || gamePhase !== "play" || ui.pause.hidden === false;
    if (nearby) ui.promptText.textContent = nearby.label;
  }

  function canMoveTo(x, y) {
    const proposed = { x, y, w: player.width, h: player.height };
    if (x < 0 || y < 0 || x + player.width > WORLD.width || y + player.height > WORLD.height) return false;
    const location = currentLocation();
    const guideBlocker = { x: 294, y: 400, w: 32, h: 40 };
    const npc = location.sideNpc;
    const npcBlocker = { x: npc.x - 16, y: npc.y - 39, w: 32, h: 39 };
    const sentinelBlocker = { x: 1290, y: 480, w: 60, h: 70 };
    const blockers = [...location.blockers, guideBlocker, npcBlocker];
    if (location.id === "secret" && !state.bossDefeated) blockers.push(sentinelBlocker);
    if (blockers.some((blocker) => rectsOverlap(proposed, blocker))) return false;
    return true;
  }

  function update(dt) {
    if (activeScreen !== "game" || gamePhase !== "play" || dialogue || !ui.pause.hidden) {
      if (dialogue && !dialogue.typed) {
        const line = dialogue.lines[dialogue.index];
        dialogue.characterCount = prefersReducedMotion.matches
          ? line.text.length
          : Math.min(line.text.length, dialogue.characterCount + dt * 48);
        const visibleLength = Math.floor(dialogue.characterCount);
        ui.dialogueText.textContent = line.text.slice(0, visibleLength);
        if (visibleLength >= line.text.length) {
          dialogue.typed = true;
          ui.dialogueNext.hidden = Boolean(line.choices && line.choices.length && !dialogue.chosen);
          ui.choices.querySelectorAll("button").forEach((button) => {
            button.disabled = false;
          });
        }
      }
      return;
    }
    let dx = 0;
    let dy = 0;
    if (heldKeys.has("ArrowLeft") || heldKeys.has("a")) dx -= 1;
    if (heldKeys.has("ArrowRight") || heldKeys.has("d")) dx += 1;
    if (heldKeys.has("ArrowUp") || heldKeys.has("w")) dy -= 1;
    if (heldKeys.has("ArrowDown") || heldKeys.has("s")) dy += 1;
    if (dx || dy) {
      const length = Math.hypot(dx, dy) || 1;
      dx /= length;
      dy /= length;
      const speed = 190 * dt;
      if (dx) player.facing = dx < 0 ? "left" : "right";
      else if (dy) player.facing = dy < 0 ? "up" : "down";
      const nextX = player.x + dx * speed;
      if (canMoveTo(nextX, player.y)) player.x = nextX;
      const nextY = player.y + dy * speed;
      if (canMoveTo(player.x, nextY)) player.y = nextY;
      if (!prefersReducedMotion.matches) movementClock += dt * 11;
      player.frame = Math.floor(movementClock) % 2;
    } else {
      player.frame = 0;
    }
    nearby = nearbyTarget();
    cameraX = clamp(player.x + player.width / 2 - VIEW.width / 2, 0, WORLD.width - VIEW.width);
    cameraY = clamp(player.y + player.height / 2 - VIEW.height / 2, 0, WORLD.height - VIEW.height);
    if (toastTimer > 0) {
      toastTimer -= dt;
      if (toastTimer <= 0) ui.toast.hidden = true;
    }
    updatePrompt();
  }

  function drawSprite(ctx, centerX, feetY, type, frame, scale = 1, portrait = false) {
    const config = guides[type] || { colors: ["#54dfff", "#ece2ff", "#355992"], style: "player" };
    const [main, accent, dark] = config.colors;
    ctx.save();
    ctx.translate(Math.round(centerX), Math.round(feetY + (frame ? 0 : Math.sin(movementClock * 0.45) * 1.1)));
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "rgba(4,8,22,.34)";
    ctx.fillRect(-14, -2, 28, 5);
    if (config.style === "star") {
      ctx.fillStyle = main;
      ctx.fillRect(-10, -31, 20, 20);
      ctx.fillRect(-15, -25, 30, 8);
      ctx.fillRect(-7, -37, 14, 6);
      ctx.fillStyle = accent;
      ctx.fillRect(-3, -28, 4, 4);
      ctx.fillRect(5, -28, 4, 4);
      ctx.fillStyle = dark;
      ctx.fillRect(-6, -19, 12, 4);
      ctx.fillStyle = main;
      ctx.fillRect(-8, -11, 16, 8);
      ctx.fillRect(-11, -4, 8, 5);
      ctx.fillRect(3, -4, 8, 5);
    } else if (config.style === "mushroom") {
      ctx.fillStyle = dark;
      ctx.fillRect(-10, -27, 20, 23);
      ctx.fillStyle = main;
      ctx.fillRect(-16, -37, 32, 13);
      ctx.fillRect(-11, -43, 22, 7);
      ctx.fillStyle = accent;
      ctx.fillRect(-10, -34, 5, 5);
      ctx.fillRect(5, -34, 5, 5);
      ctx.fillRect(-5, -23, 3, 4);
      ctx.fillRect(4, -23, 3, 4);
      ctx.fillStyle = main;
      ctx.fillRect(-12, -9, 24, 8);
      ctx.fillRect(-10, -2, 8, 4);
      ctx.fillRect(2, -2, 8, 4);
    } else if (config.style === "visor") {
      ctx.fillStyle = dark;
      ctx.fillRect(-11, -39, 22, 32);
      ctx.fillStyle = main;
      ctx.fillRect(-10, -33, 20, 16);
      ctx.fillStyle = accent;
      ctx.fillRect(-10, -31, 21, 7);
      ctx.fillStyle = "#18213d";
      ctx.fillRect(-6, -29, 4, 3);
      ctx.fillRect(4, -29, 4, 3);
      ctx.fillStyle = main;
      ctx.fillRect(-12, -15, 24, 13);
      ctx.fillStyle = dark;
      ctx.fillRect(-10, -3, 8, 5);
      ctx.fillRect(2, -3, 8, 5);
    } else if (config.style === "scarf") {
      ctx.fillStyle = dark;
      ctx.fillRect(-10, -39, 20, 30);
      ctx.fillStyle = main;
      ctx.fillRect(-11, -33, 22, 16);
      ctx.fillStyle = "#17233e";
      ctx.fillRect(-6, -29, 3, 3);
      ctx.fillRect(4, -29, 3, 3);
      ctx.fillStyle = accent;
      ctx.fillRect(-12, -18, 24, 6);
      ctx.fillRect(4, -14, 15, 5);
      ctx.fillStyle = main;
      ctx.fillRect(-12, -12, 24, 10);
      ctx.fillRect(-10, -2, 8, 4);
      ctx.fillRect(2, -2, 8, 4);
    } else if (config.style === "cape") {
      ctx.fillStyle = dark;
      ctx.fillRect(-15, -17, 30, 16);
      ctx.fillStyle = main;
      ctx.fillRect(-9, -38, 18, 23);
      ctx.fillRect(-13, -35, 26, 13);
      ctx.fillStyle = accent;
      ctx.fillRect(-10, -31, 20, 5);
      ctx.fillStyle = "#1a1c42";
      ctx.fillRect(-5, -30, 3, 3);
      ctx.fillRect(4, -30, 3, 3);
      ctx.fillStyle = main;
      ctx.fillRect(-11, -14, 22, 12);
      ctx.fillRect(-9, -2, 7, 4);
      ctx.fillRect(2, -2, 7, 4);
    } else if (config.style === "hood") {
      ctx.fillStyle = dark;
      ctx.fillRect(-14, -39, 28, 35);
      ctx.fillRect(-18, -31, 36, 20);
      ctx.fillStyle = main;
      ctx.fillRect(-9, -34, 18, 17);
      ctx.fillStyle = accent;
      ctx.fillRect(-7, -28, 4, 4);
      ctx.fillRect(4, -28, 4, 4);
      ctx.fillStyle = "#221d3a";
      ctx.fillRect(-5, -17, 10, 3);
      ctx.fillStyle = dark;
      ctx.fillRect(-10, -7, 20, 6);
    } else if (config.style === "librarian") {
      ctx.fillStyle = dark;
      ctx.fillRect(-13, -39, 26, 34);
      ctx.fillStyle = main;
      ctx.fillRect(-9, -34, 18, 15);
      ctx.fillStyle = accent;
      ctx.fillRect(-14, -40, 28, 6);
      ctx.fillRect(-10, -28, 4, 3);
      ctx.fillRect(6, -28, 4, 3);
      ctx.fillStyle = "#d9b8ed";
      ctx.fillRect(-5, -17, 10, 4);
      ctx.fillStyle = main;
      ctx.fillRect(-13, -12, 26, 10);
      ctx.fillStyle = dark;
      ctx.fillRect(-9, -2, 7, 4);
      ctx.fillRect(2, -2, 7, 4);
    } else if (config.style === "ranger") {
      ctx.fillStyle = dark;
      ctx.fillRect(-12, -36, 24, 34);
      ctx.fillStyle = main;
      ctx.fillRect(-10, -33, 20, 17);
      ctx.fillRect(-16, -39, 32, 6);
      ctx.fillStyle = accent;
      ctx.fillRect(-7, -29, 4, 3);
      ctx.fillRect(4, -29, 4, 3);
      ctx.fillRect(8, -39, 8, 3);
      ctx.fillStyle = "#e5cb91";
      ctx.fillRect(-12, -17, 24, 6);
      ctx.fillStyle = main;
      ctx.fillRect(-13, -11, 26, 9);
      ctx.fillRect(-9, -2, 7, 4);
      ctx.fillRect(2, -2, 7, 4);
    } else if (config.style === "drone") {
      ctx.fillStyle = dark;
      ctx.fillRect(-14, -37, 28, 24);
      ctx.fillStyle = main;
      ctx.fillRect(-12, -35, 24, 18);
      ctx.fillStyle = accent;
      ctx.fillRect(-7, -30, 5, 5);
      ctx.fillRect(3, -30, 5, 5);
      ctx.fillRect(-3, -22, 6, 2);
      ctx.fillRect(-2, -44, 4, 7);
      ctx.fillRect(-8, -46, 16, 3);
      ctx.fillStyle = dark;
      ctx.fillRect(-12, -13, 24, 11);
      ctx.fillStyle = main;
      ctx.fillRect(-9, -2, 7, 4);
      ctx.fillRect(2, -2, 7, 4);
    } else if (config.style === "steward") {
      ctx.fillStyle = dark;
      ctx.fillRect(-12, -38, 24, 34);
      ctx.fillStyle = main;
      ctx.fillRect(-9, -34, 18, 16);
      ctx.fillStyle = "#422d54";
      ctx.fillRect(-12, -40, 24, 6);
      ctx.fillStyle = accent;
      ctx.fillRect(-6, -29, 3, 3);
      ctx.fillRect(4, -29, 3, 3);
      ctx.fillRect(-3, -17, 6, 12);
      ctx.fillRect(7, -13, 5, 5);
      ctx.fillStyle = main;
      ctx.fillRect(-13, -16, 26, 13);
      ctx.fillStyle = dark;
      ctx.fillRect(-9, -3, 7, 5);
      ctx.fillRect(2, -3, 7, 5);
    } else if (config.style === "astronomer") {
      ctx.fillStyle = dark;
      ctx.fillRect(-13, -38, 26, 36);
      ctx.fillStyle = main;
      ctx.fillRect(-9, -34, 18, 16);
      ctx.fillStyle = accent;
      ctx.fillRect(-16, -41, 32, 5);
      ctx.fillRect(-8, -47, 16, 6);
      ctx.fillRect(-6, -29, 3, 3);
      ctx.fillRect(4, -29, 3, 3);
      ctx.fillRect(-2, -40, 4, 4);
      ctx.fillStyle = "#7de4ff";
      ctx.fillRect(-12, -16, 24, 5);
      ctx.fillStyle = main;
      ctx.fillRect(-13, -11, 26, 9);
      ctx.fillRect(-9, -2, 7, 4);
      ctx.fillRect(2, -2, 7, 4);
    } else {
      ctx.fillStyle = "#29355d";
      ctx.fillRect(-12, -38, 24, 20);
      ctx.fillStyle = "#d6c3b4";
      ctx.fillRect(-8, -34, 16, 15);
      ctx.fillStyle = "#302a4c";
      ctx.fillRect(-10, -39, 20, 7);
      ctx.fillRect(-10, -34, 4, 7);
      ctx.fillRect(6, -35, 4, 8);
      ctx.fillStyle = main;
      ctx.fillRect(-12, -18, 24, 15);
      ctx.fillStyle = accent;
      ctx.fillRect(-12, -17, 24, 5);
      ctx.fillStyle = dark;
      ctx.fillRect(frame ? -13 : -9, -3, 7, 5);
      ctx.fillRect(frame ? 5 : 2, -3, 7, 5);
      ctx.fillStyle = main;
      ctx.fillRect(-14, frame ? -15 : -18, 4, 8);
      ctx.fillRect(frame ? 10 : 10, frame ? -18 : -15, 4, 8);
      ctx.fillStyle = "#252747";
      ctx.fillRect(-5, -29, 3, 3);
      ctx.fillRect(3, -29, 3, 3);
    }
    if (portrait) {
      ctx.fillStyle = "rgba(255,255,255,.35)";
      ctx.fillRect(-14, -45, 28, 2);
    }
    ctx.restore();
  }

  function drawFloor(location, time) {
    const floor = context.createLinearGradient(0, 0, WORLD.width, WORLD.height);
    floor.addColorStop(0, "#071326");
    floor.addColorStop(0.52, location.palette[0]);
    floor.addColorStop(1, "#080f24");
    context.fillStyle = floor;
    context.fillRect(0, 0, WORLD.width, WORLD.height);
    const nebula = context.createRadialGradient(780, 300, 30, 780, 300, 760);
    nebula.addColorStop(0, `${location.palette[2]}30`);
    nebula.addColorStop(0.58, `${location.palette[1]}22`);
    nebula.addColorStop(1, "rgba(4,8,24,0)");
    context.fillStyle = nebula;
    context.fillRect(0, 0, WORLD.width, WORLD.height);
    const groundGlow = context.createRadialGradient(760, 455, 30, 760, 455, 620);
    groundGlow.addColorStop(0, `${location.palette[1]}25`);
    groundGlow.addColorStop(1, "rgba(6,12,30,0)");
    context.fillStyle = groundGlow;
    context.fillRect(0, 0, WORLD.width, WORLD.height);
    const accentX = 330 + Math.sin(time / 1900) * 38;
    const accentGlow = context.createRadialGradient(accentX, 260, 12, accentX, 260, 520);
    accentGlow.addColorStop(0, `${location.palette[3]}1c`);
    accentGlow.addColorStop(0.58, `${location.palette[2]}12`);
    accentGlow.addColorStop(1, "rgba(6,12,30,0)");
    context.fillStyle = accentGlow;
    context.fillRect(0, 0, WORLD.width, WORLD.height);
    for (let i = 0; i < 48; i += 1) {
      const x = (i * 283 + 61) % WORLD.width;
      const y = (i * 157 + 29) % WORLD.height;
      const twinkle = (Math.sin(time / 1500 + i * 1.7) + 1) * 0.5;
      context.globalAlpha = 0.2 + twinkle * (i % 7 === 0 ? 0.48 : 0.28);
      context.fillStyle = location.palette[3];
      const size = i % 9 === 0 ? 4 : 2;
      context.fillRect(x, y, size, size);
      if (i % 12 === 0) {
        context.globalAlpha *= 0.45;
        context.fillRect(x - 4, y + 1, 11, 1);
        context.fillRect(x + 1, y - 4, 1, 11);
      }
    }
    context.globalAlpha = 1;
    drawBackdrop(location, time);
    drawWorldDetails(location, time);
  }

  function drawBackdrop(location, time) {
    if (location.id === "knowledge") {
      drawDistantPlanet(765, 215, 106, "#638bd8");
      context.save();
      context.strokeStyle = "rgba(151,204,255,.25)";
      context.lineWidth = 5;
      context.beginPath();
      context.ellipse(765, 215, 158, 33, -0.22, 0, Math.PI * 2);
      context.stroke();
      context.restore();
      context.fillStyle = "rgba(111,157,229,.08)";
      context.beginPath();
      context.arc(1300, 95, 205, 0, Math.PI * 2);
      context.fill();
      const planet = context.createRadialGradient(1240, 28, 12, 1300, 95, 205);
      planet.addColorStop(0, "rgba(146,194,255,.32)");
      planet.addColorStop(0.5, "rgba(85,116,194,.19)");
      planet.addColorStop(1, "rgba(31,43,91,.02)");
      context.fillStyle = planet;
      context.beginPath();
      context.arc(1300, 95, 205, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "rgba(139,194,255,.16)";
      context.lineWidth = 2;
      context.beginPath();
      context.ellipse(1300, 95, 260, 48, -0.18, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = "#335893";
      context.beginPath();
      context.arc(345, 350, 48, Math.PI, 0);
      context.fill();
      context.fillRect(297, 350, 96, 38);
      context.fillStyle = "#77dfff";
      context.fillRect(320, 355, 9, 15);
      context.fillRect(359, 355, 9, 15);
      context.fillStyle = "#a9dfff";
      context.fillRect(332, 338, 25, 7);
      drawDome(1050, 350, 70, "#648acb");
      context.fillStyle = "rgba(151,205,255,.16)";
      context.beginPath();
      context.arc(430, 135, 44, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "rgba(211,231,255,.58)";
      context.beginPath();
      context.arc(430, 135, 27, 0, Math.PI * 2);
      context.fill();
    } else if (location.id === "personality") {
      drawForestTree(105, 150, 1, "#1c5148", "#317463");
      drawForestTree(1370, 270, 1.7, "#1b4948", "#2d6d66");
      drawForestTree(1240, 410, 0.76, "#1b4542", "#2b6258");
      [[540, 215], [915, 155], [1070, 530], [250, 605]].forEach(([x, y], i) => {
        context.globalAlpha = 0.42 + Math.sin(time / 800 + i) * 0.12;
        context.fillStyle = i % 2 ? "#d5b9ff" : "#b6f2d5";
        context.beginPath();
        context.arc(x, y, i % 2 ? 3 : 2, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
    } else if (location.id === "skills") {
      drawCitySilhouette(65, 360, 156, "#151f43");
      drawCitySilhouette(1190, 355, 116, "#1a2753");
      drawCitySilhouette(1355, 350, 188, "#202754");
      context.strokeStyle = "rgba(105,225,255,.18)";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(125, 615);
      context.bezierCurveTo(400, 575, 585, 640, 820, 595);
      context.bezierCurveTo(1040, 550, 1190, 625, 1390, 590);
      context.stroke();
      drawConsole(700, 425, time);
    } else if (location.id === "community") {
      context.strokeStyle = "rgba(217,180,255,.2)";
      context.lineWidth = 8;
      context.beginPath();
      context.moveTo(190, 360);
      context.lineTo(190, 245);
      context.quadraticCurveTo(190, 130, 330, 130);
      context.quadraticCurveTo(470, 130, 470, 245);
      context.lineTo(470, 360);
      context.stroke();
      context.fillStyle = "rgba(151,125,194,.09)";
      context.fillRect(200, 245, 260, 115);
      drawTent(530, 270, "#b9829f");
      drawTent(1120, 290, "#7c9fba");
      context.strokeStyle = "rgba(255,218,162,.15)";
      context.lineWidth = 2;
      context.beginPath();
      context.ellipse(790, 560, 390, 52, 0, 0, Math.PI * 2);
      context.stroke();
    } else if (location.id === "dream") {
      drawFloatingIsland(230, 270 + Math.sin(time / 1500) * 5, 1.1, "#454b8b");
      drawFloatingIsland(835, 215 + Math.sin(time / 1700 + 1) * 7, 0.82, "#554a9c");
      drawFloatingIsland(1280, 345 + Math.sin(time / 1400 + 2) * 5, 1.2, "#3b4e89");
      context.strokeStyle = "rgba(190,205,255,.35)";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(230, 270);
      context.lineTo(525, 190);
      context.lineTo(835, 215);
      context.lineTo(1050, 330);
      context.lineTo(1280, 345);
      context.stroke();
      [[230, 270], [525, 190], [835, 215], [1050, 330], [1280, 345]].forEach(([x, y], i) => {
        context.fillStyle = i % 2 ? "#c9afff" : "#a8f4ff";
        context.fillRect(x - 4, y - 4, 8, 8);
      });
    } else {
      context.strokeStyle = "rgba(186,142,255,.2)";
      context.lineWidth = 3;
      context.beginPath();
      context.ellipse(790, 330, 310, 190, -0.2, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = "rgba(112,91,178,.08)";
      context.beginPath();
      context.ellipse(790, 330, 205, 122, -0.2, 0, Math.PI * 2);
      context.fill();
      drawRiftMonolith(470, 400, 0.9);
      drawRiftMonolith(1115, 360, 1.2);
      context.strokeStyle = "rgba(152,226,255,.17)";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(380, 520);
      context.quadraticCurveTo(760, 420, 1155, 530);
      context.stroke();
    }
  }

  function drawWorldDetails(location, time) {
    const path = (points, color, width = 46) => {
      context.save();
      context.lineCap = "round";
      context.lineJoin = "round";
      context.strokeStyle = color;
      context.lineWidth = width;
      context.beginPath();
      points.forEach(([x, y], index) => {
        if (index === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      });
      context.stroke();
      context.setLineDash([7, 16]);
      context.strokeStyle = "rgba(224,237,255,.16)";
      context.lineWidth = 2;
      context.stroke();
      context.restore();
    };
    const flower = (x, y, color) => {
      context.fillStyle = color;
      context.fillRect(x - 5, y - 2, 4, 4);
      context.fillRect(x + 1, y - 2, 4, 4);
      context.fillRect(x - 2, y - 5, 4, 4);
      context.fillRect(x - 2, y + 1, 4, 4);
      context.fillStyle = "#fff0b8";
      context.fillRect(x - 1, y - 1, 3, 3);
    };
    const bench = (x, y, color) => {
      context.fillStyle = "#101b36";
      context.fillRect(x - 26, y, 52, 7);
      context.fillStyle = color;
      context.fillRect(x - 28, y - 8, 56, 9);
      context.fillStyle = "#283554";
      context.fillRect(x - 19, y + 7, 5, 12);
      context.fillRect(x + 14, y + 7, 5, 12);
    };
    const habitat = (x, y, width, height, body, light) => {
      context.fillStyle = "rgba(4,9,23,.4)";
      context.fillRect(x - 5, y + height - 4, width + 10, 9);
      context.fillStyle = body;
      context.fillRect(x, y, width, height);
      context.fillStyle = light;
      context.beginPath();
      context.moveTo(x - 8, y + 7);
      context.lineTo(x + width / 2, y - 18);
      context.lineTo(x + width + 8, y + 7);
      context.closePath();
      context.fill();
      context.fillStyle = "rgba(7,15,34,.82)";
      context.fillRect(x + width / 2 - 11, y + height - 30, 22, 30);
      context.fillStyle = "#b8eaff";
      context.fillRect(x + 12, y + 18, 19, 14);
      context.fillRect(x + width - 31, y + 18, 19, 14);
      context.fillStyle = "rgba(242,247,255,.55)";
      context.fillRect(x + 16, y + 21, 3, 8);
      context.fillRect(x + width - 27, y + 21, 3, 8);
    };
    const flowerPatch = (x, y, color) => {
      context.fillStyle = "rgba(42,95,84,.75)";
      context.fillRect(x - 21, y + 6, 42, 4);
      for (let bloom = 0; bloom < 4; bloom += 1) {
        const bx = x - 15 + bloom * 10;
        const by = y + (bloom % 2) * 5;
        context.fillStyle = bloom % 2 ? color : "#a8ecdc";
        context.fillRect(bx - 3, by - 3, 6, 6);
        context.fillStyle = "#fff0b8";
        context.fillRect(bx - 1, by - 1, 3, 3);
      }
    };
    const crystalCluster = (x, y, color) => {
      context.fillStyle = "rgba(13,20,46,.65)";
      context.fillRect(x - 25, y + 12, 50, 5);
      for (let crystal = 0; crystal < 3; crystal += 1) {
        const cx = x - 13 + crystal * 13;
        const height = 20 + crystal % 2 * 9;
        context.fillStyle = color;
        context.beginPath();
        context.moveTo(cx, y - height);
        context.lineTo(cx + 7, y);
        context.lineTo(cx, y + 5);
        context.lineTo(cx - 6, y);
        context.closePath();
        context.fill();
      }
    };

    if (location.id === "knowledge") {
      path([[80, 470], [350, 470], [520, 530], [790, 530], [970, 475], [1420, 475]], "rgba(58,100,154,.25)");
      context.fillStyle = "#172b4c";
      context.fillRect(566, 201, 210, 104);
      context.fillStyle = "#243d68";
      context.fillRect(552, 192, 238, 15);
      context.fillRect(577, 215, 187, 7);
      context.fillStyle = "#436997";
      context.fillRect(584, 237, 43, 62);
      context.fillRect(642, 237, 43, 62);
      context.fillRect(700, 237, 43, 62);
      context.fillStyle = "#8ae5ff";
      context.fillRect(592, 246, 26, 4);
      context.fillRect(650, 246, 26, 4);
      context.fillRect(708, 246, 26, 4);
      habitat(1260, 405, 112, 78, "#31517b", "#78cfff");
      bench(435, 615, "#527ca2");
      bench(1215, 615, "#527ca2");
      [[260, 610], [315, 625], [1015, 635], [1270, 615]].forEach(([x, y], index) => flower(x, y, index % 2 ? "#8de3e1" : "#c3a5ff"));
      flowerPatch(980, 620, "#f1b1dc");
      flowerPatch(1370, 625, "#ffe09a");
      crystalCluster(895, 390, "#68bedb");
    } else if (location.id === "personality") {
      context.save();
      context.lineCap = "round";
      context.strokeStyle = "rgba(44,128,139,.24)";
      context.lineWidth = 62;
      context.beginPath();
      context.moveTo(20, 575);
      context.bezierCurveTo(270, 510, 365, 640, 590, 557);
      context.bezierCurveTo(805, 475, 970, 645, 1195, 555);
      context.bezierCurveTo(1300, 515, 1385, 532, 1490, 480);
      context.stroke();
      context.strokeStyle = "rgba(116,213,218,.22)";
      context.lineWidth = 3;
      context.stroke();
      context.restore();
      context.fillStyle = "#35485a";
      context.fillRect(700, 515, 150, 18);
      for (let plank = 0; plank < 6; plank += 1) {
        context.fillStyle = plank % 2 ? "#8194a0" : "#a1a894";
        context.fillRect(704 + plank * 24, 509, 18, 30);
      }
      [[260, 430], [470, 685], [915, 360], [1110, 655], [1330, 425]].forEach(([x, y], index) => flower(x, y, index % 2 ? "#e3a9dc" : "#a1e8b6"));
      flowerPatch(345, 675, "#eca9d4");
      flowerPatch(1050, 655, "#f2dc87");
      drawForestTree(890, 655, 0.66, "#304a42", "#246253");
      drawForestTree(185, 660, 0.6, "#304a42", "#246253");
      drawForestTree(1370, 650, 0.7, "#304a42", "#246253");
    } else if (location.id === "skills") {
      path([[75, 640], [385, 640], [595, 590], [835, 590], [1050, 640], [1430, 640]], "rgba(41,95,153,.25)", 52);
      context.strokeStyle = "rgba(117,227,255,.22)";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(130, 270);
      context.lineTo(410, 270);
      context.lineTo(410, 420);
      context.lineTo(700, 420);
      context.lineTo(700, 320);
      context.lineTo(1120, 320);
      context.stroke();
      [[130, 270], [410, 270], [410, 420], [700, 420], [700, 320], [1120, 320]].forEach(([x, y], index) => {
        context.fillStyle = index % 2 ? "#c39fff" : "#80eaff";
        context.fillRect(x - 5, y - 5, 10, 10);
      });
      context.fillStyle = "#26365f";
      context.fillRect(180, 395, 142, 72);
      context.fillStyle = "#425c8e";
      context.fillRect(190, 405, 122, 42);
      context.fillStyle = "#a3eaff";
      context.fillRect(205, 416, 18, 18);
      context.fillRect(239, 416, 18, 18);
      context.fillRect(273, 416, 18, 18);
      habitat(1210, 420, 105, 82, "#283b73", "#9d8aff");
      bench(1240, 600, "#5369a4");
      crystalCluster(1385, 560, "#7be7fa");
    } else if (location.id === "community") {
      path([[75, 470], [345, 470], [505, 530], [790, 530], [985, 470], [1430, 470]], "rgba(120,105,159,.23)");
      context.fillStyle = "rgba(174,142,201,.09)";
      context.beginPath();
      context.ellipse(790, 500, 300, 112, 0, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "rgba(255,215,163,.22)";
      context.lineWidth = 3;
      context.beginPath();
      context.ellipse(790, 500, 300, 112, 0, 0, Math.PI * 2);
      context.stroke();
      bench(380, 560, "#9a7298");
      bench(1160, 555, "#718aa8");
      habitat(1260, 405, 104, 68, "#68517c", "#e7a6bb");
      for (let flag = 0; flag < 6; flag += 1) {
        const x = 520 + flag * 95;
        const sway = Math.sin(time / 300 + flag) * 4;
        context.strokeStyle = "rgba(226,202,233,.26)";
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(x, 165);
        context.lineTo(x, 200);
        context.stroke();
        context.fillStyle = flag % 2 ? "#8fd4d0" : "#e2a8b7";
        context.beginPath();
        context.moveTo(x, 166);
        context.lineTo(x + 30 + sway, 177);
        context.lineTo(x, 188);
        context.closePath();
        context.fill();
      }
    } else if (location.id === "dream") {
      path([[100, 570], [360, 570], [540, 500], [760, 500], [990, 565], [1410, 565]], "rgba(98,111,183,.22)");
      context.save();
      context.setLineDash([10, 14]);
      context.strokeStyle = "rgba(176,164,255,.24)";
      context.lineWidth = 4;
      context.beginPath();
      context.moveTo(260, 480);
      context.bezierCurveTo(490, 380, 675, 660, 895, 530);
      context.bezierCurveTo(1050, 440, 1170, 620, 1370, 455);
      context.stroke();
      context.restore();
      for (let marker = 0; marker < 9; marker += 1) {
        const x = 220 + marker * 133;
        const y = 665 + Math.sin(marker * 1.7 + time / 1200) * 16;
        context.globalAlpha = 0.55 + Math.sin(time / 500 + marker) * 0.15;
        context.fillStyle = marker % 2 ? "#d4a9ff" : "#9deaff";
        context.fillRect(x, y, 5, 5);
      }
      context.globalAlpha = 1;
      habitat(1180, 575, 96, 60, "#443c79", "#b99cff");
      crystalCluster(420, 640, "#88e8ff");
    } else {
      path([[75, 625], [300, 625], [500, 550], [755, 550], [960, 630], [1415, 630]], "rgba(101,79,141,.22)");
      context.strokeStyle = "rgba(192,148,255,.24)";
      context.lineWidth = 2;
      context.beginPath();
      context.ellipse(790, 385, 410, 250, -0.18, 0, Math.PI * 2);
      context.stroke();
      [[220, 335], [505, 655], [775, 280], [1035, 650], [1335, 350]].forEach(([x, y], index) => {
        const glimmer = 0.42 + Math.sin(time / 430 + index) * 0.16;
        context.globalAlpha = glimmer;
        context.fillStyle = index % 2 ? "#b9a2ff" : "#8ce9ff";
        context.beginPath();
        context.moveTo(x, y - 18);
        context.lineTo(x + 11, y);
        context.lineTo(x, y + 18);
        context.lineTo(x - 11, y);
        context.closePath();
        context.fill();
      });
      context.globalAlpha = 1;
      crystalCluster(1080, 615, "#b48dff");
      crystalCluster(1365, 430, "#82eaff");
      habitat(245, 590, 96, 58, "#3b3159", "#a48bd5");
    }
  }

  function drawForestTree(x, y, scale, trunkColor, canopyColor) {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.fillStyle = trunkColor;
    context.fillRect(-10, 20, 20, 125);
    context.fillStyle = canopyColor;
    context.beginPath();
    context.arc(0, 0, 68, 0, Math.PI * 2);
    context.arc(-38, 34, 43, 0, Math.PI * 2);
    context.arc(39, 38, 46, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawDistantPlanet(x, y, radius, color) {
    const glow = context.createRadialGradient(x, y, radius * 0.6, x, y, radius * 1.65);
    glow.addColorStop(0, `${color}2b`);
    glow.addColorStop(1, "rgba(6,12,30,0)");
    context.fillStyle = glow;
    context.beginPath();
    context.arc(x, y, radius * 1.65, 0, Math.PI * 2);
    context.fill();
    const surface = context.createRadialGradient(x - radius * 0.42, y - radius * 0.48, radius * 0.08, x, y, radius);
    surface.addColorStop(0, "#a9d8ff");
    surface.addColorStop(0.38, color);
    surface.addColorStop(1, "#171d50");
    context.fillStyle = surface;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "rgba(192,225,255,.13)";
    context.beginPath();
    context.ellipse(x - radius * 0.2, y + radius * 0.35, radius * 0.36, radius * 0.09, -0.25, 0, Math.PI * 2);
    context.fill();
  }

  function drawCitySilhouette(x, baseline, height, color) {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x, baseline);
    context.lineTo(x, baseline - height * 0.56);
    context.lineTo(x + 24, baseline - height * 0.56);
    context.lineTo(x + 24, baseline - height);
    context.lineTo(x + 82, baseline - height);
    context.lineTo(x + 82, baseline - height * 0.72);
    context.lineTo(x + 126, baseline - height * 0.72);
    context.lineTo(x + 126, baseline);
    context.closePath();
    context.fill();
    context.fillStyle = "rgba(137,207,255,.17)";
    context.fillRect(x + 42, baseline - height + 24, 6, 18);
    context.fillRect(x + 98, baseline - height * 0.72 + 28, 6, 18);
  }

  function drawFloatingIsland(x, y, scale, color) {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.fillStyle = `${color}8c`;
    context.beginPath();
    context.ellipse(0, 0, 92, 24, 0, 0, Math.PI * 2);
    context.lineTo(24, 60);
    context.lineTo(-34, 67);
    context.closePath();
    context.fill();
    context.fillStyle = "rgba(157,226,255,.16)";
    context.fillRect(-45, -5, 90, 3);
    context.restore();
  }

  function drawRiftMonolith(x, y, scale) {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.fillStyle = "rgba(23,26,58,.92)";
    context.beginPath();
    context.moveTo(-26, 42);
    context.lineTo(-19, -46);
    context.lineTo(8, -62);
    context.lineTo(29, -32);
    context.lineTo(24, 42);
    context.closePath();
    context.fill();
    context.fillStyle = "rgba(187,151,255,.32)";
    context.fillRect(-3, -27, 4, 48);
    context.restore();
  }

  function drawArchives(location, time) {
    location.archives.forEach((archive, index) => {
      if (state.items.includes(archive.id)) return;
      const y = archive.y + Math.sin(time / 900 + index) * 2;
      context.save();
      context.globalAlpha = 0.78;
      context.strokeStyle = archive.kind === "terminal" ? "rgba(127,223,255,.72)" : "rgba(196,177,255,.72)";
      context.fillStyle = archive.kind === "terminal" ? "rgba(22,51,82,.94)" : "rgba(37,34,72,.94)";
      context.lineWidth = 2;
      if (archive.kind === "terminal") {
        context.fillRect(archive.x - 12, y - 13, 24, 20);
        context.strokeRect(archive.x - 12, y - 13, 24, 20);
        context.fillRect(archive.x - 4, y + 8, 8, 3);
        context.fillRect(archive.x - 8, y + 11, 16, 2);
      } else {
        context.beginPath();
        context.rect(archive.x - 14, y - 13, 12, 22);
        context.rect(archive.x + 2, y - 13, 12, 22);
        context.fill();
        context.stroke();
        context.beginPath();
        context.moveTo(archive.x, y - 10);
        context.lineTo(archive.x, y + 7);
        context.stroke();
      }
      context.restore();
    });
  }

  function drawDome(x, y, radius, color) {
    context.fillStyle = "rgba(8,16,39,.56)";
    context.fillRect(x - radius - 13, y, radius * 2 + 26, 42);
    context.fillStyle = color;
    context.beginPath();
    context.arc(x, y, radius, Math.PI, 0);
    context.fill();
    context.fillRect(x - radius, y, radius * 2, 42);
    context.fillStyle = "rgba(152,222,255,.65)";
    context.fillRect(x - 7, y + 5, 14, 25);
    context.fillRect(x - 31, y + 12, 10, 13);
    context.fillRect(x + 21, y + 12, 10, 13);
  }

  function drawTent(x, y, color) {
    context.fillStyle = "#352e59";
    context.fillRect(x - 54, y + 48, 108, 8);
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x - 48, y + 48);
    context.lineTo(x, y);
    context.lineTo(x + 48, y + 48);
    context.closePath();
    context.fill();
    context.fillStyle = "#443357";
    context.fillRect(x - 8, y + 27, 16, 29);
    context.fillStyle = "rgba(255,241,208,.72)";
    context.fillRect(x - 28, y + 33, 9, 9);
    context.fillRect(x + 20, y + 33, 9, 9);
  }

  function drawConsole(x, y, time) {
    const pulse = (Math.sin(time / 280) + 1) * 0.5;
    context.fillStyle = "#101936";
    context.fillRect(x - 47, y - 27, 94, 55);
    context.fillStyle = "#43509a";
    context.fillRect(x - 39, y - 20, 78, 40);
    context.fillStyle = `rgba(109,235,255,${0.54 + pulse * 0.42})`;
    context.fillRect(x - 28, y - 11, 56, 6);
    context.fillRect(x - 18, y + 2, 36, 5);
    context.fillStyle = "#121b3b";
    context.fillRect(x - 50, y + 27, 100, 8);
    context.fillStyle = "#84ebff";
    context.fillRect(x - 5, y + 38, 10, 10);
  }

  function drawPortals(location, time) {
    const x = WORLD.width - 38;
    const pulse = (Math.sin(time / 320) + 1) * 0.5;
    context.fillStyle = `rgba(101,203,255,${0.12 + pulse * 0.16})`;
    context.fillRect(x - 33, 365, 72, 112);
    context.strokeStyle = location.id === "secret" ? "#d1a6ff" : "#83e5ff";
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(x - 19, 475);
    context.lineTo(x - 19, 402);
    context.quadraticCurveTo(x - 19, 365, x + 1, 365);
    context.quadraticCurveTo(x + 20, 365, x + 20, 402);
    context.lineTo(x + 20, 475);
    context.stroke();
    context.fillStyle = "rgba(141,221,255,.35)";
    context.fillRect(x - 11, 403, 25, 70);
    if (areaIndex(location.id) > 0) {
      context.strokeStyle = "#a9c5ff";
      context.beginPath();
      context.moveTo(25, 475);
      context.lineTo(25, 402);
      context.quadraticCurveTo(25, 365, 45, 365);
      context.quadraticCurveTo(64, 365, 64, 402);
      context.lineTo(64, 475);
      context.stroke();
      context.fillStyle = "rgba(144,178,255,.25)";
      context.fillRect(33, 404, 23, 68);
    }
  }

  function drawCollectibles(location, time) {
    const items = currentItems();
    items.forEach((item, index) => {
      const bob = Math.sin(time / 240 + index * 1.6) * 4;
      const x = item.x;
      const y = item.y + bob;
      context.save();
      context.shadowColor = item.type === "fragment" ? "#d6a5ff" : item.type === "lantern" ? "#ffd78c" : "#92ecff";
      context.shadowBlur = 18;
      if (item.type === "lantern") {
        context.fillStyle = "#ffcf83";
        context.fillRect(x - 8, y - 10, 16, 19);
        context.fillStyle = "#fff2be";
        context.fillRect(x - 4, y - 6, 8, 11);
        context.fillStyle = "#a45c73";
        context.fillRect(x - 10, y - 13, 20, 4);
      } else if (item.type === "memory") {
        context.fillStyle = "#f4d8a2";
        context.fillRect(x - 10, y - 13, 20, 26);
        context.fillStyle = "#8b679f";
        context.fillRect(x - 6, y - 7, 12, 2);
        context.fillRect(x - 6, y - 2, 9, 2);
        context.fillRect(x - 6, y + 3, 12, 2);
        context.fillStyle = "#fff7da";
        context.fillRect(x - 7, y - 10, 5, 3);
      } else {
        context.fillStyle = item.type === "fragment" ? "#d7a8ff" : "#abf2ff";
        context.beginPath();
        context.moveTo(x, y - 15);
        context.lineTo(x + 11, y);
        context.lineTo(x, y + 15);
        context.lineTo(x - 11, y);
        context.closePath();
        context.fill();
        context.fillStyle = "#ffffff";
        context.fillRect(x - 2, y - 5, 4, 9);
      }
      context.restore();
    });
  }

  function drawGuide(location, time) {
    const type = location.guide;
    const config = guides[type];
    const x = 310;
    const y = 440 + Math.sin(time / 330) * 3;
    context.fillStyle = "rgba(6,10,26,.42)";
    context.fillRect(x - 17, y - 1, 34, 5);
    if (config.style === "star") {
      context.fillStyle = "rgba(115,226,255,.18)";
      context.beginPath();
      context.arc(x, y - 24, 28, 0, Math.PI * 2);
      context.fill();
    }
    const spriteScale = window.innerWidth <= 700 ? 1.55 : 1.15;
    drawSprite(context, x, y, type, Math.floor(time / 420) % 2, spriteScale, false);
    context.fillStyle = "rgba(5,12,29,.82)";
    context.fillRect(x - 30, y + 5, 60, 17);
    context.fillStyle = "#edf5ff";
    context.font = "11px Manrope, sans-serif";
    context.textAlign = "center";
    context.fillText(location.guideName, x, y + 17);
    context.textAlign = "left";
  }

  function drawSideNpc(location, time) {
    const npc = location.sideNpc;
    const questDone = state.sideQuestDone.includes(npc.quest.id);
    const y = npc.y + Math.sin(time / 360 + 1.5) * 2;
    drawSprite(context, npc.x, y, npc.sprite, Math.floor(time / 520) % 2, 1.05, false);
    context.fillStyle = questDone ? "rgba(75,125,124,.9)" : "rgba(8,15,34,.88)";
    context.fillRect(npc.x - 58, y + 5, 116, 18);
    context.fillStyle = questDone ? "#b9f1d8" : "#f0e9ff";
    context.font = "700 11px Manrope, sans-serif";
    context.textAlign = "center";
    context.fillText(npc.name, npc.x, y + 18);
    context.textAlign = "left";
    if (state.sideQuests.includes(npc.quest.id)) {
      context.fillStyle = "#ffe6a2";
      context.font = "700 16px Manrope, sans-serif";
      context.textAlign = "center";
      context.fillText("!", npc.x, y - 48 + Math.sin(time / 190) * 2);
      context.textAlign = "left";
    }
  }

  function drawSentinel(time) {
    if (currentLocation().id !== "secret") return;
    const fragmentsFound = ["secret-fragment-one", "secret-fragment-two", "secret-fragment-three"]
      .every((id) => state.items.includes(id));
    const ready = fragmentsFound && state.met.includes("echo") && !state.bossDefeated;
    const x = 1320;
    const y = 520 + (ready ? Math.sin(time / 430) * 4 : 0);
    const glow = ready ? 0.6 + Math.sin(time / 260) * 0.22 : 0.2;
    context.save();
    context.shadowColor = ready ? "#b38dff" : "#6f7a9d";
    context.shadowBlur = ready ? 22 : 8;
    context.fillStyle = ready ? `rgba(169,137,255,${glow})` : "rgba(83,92,126,.66)";
    context.beginPath();
    context.moveTo(x, y - 54);
    context.lineTo(x + 33, y - 22);
    context.lineTo(x + 25, y + 26);
    context.lineTo(x, y + 44);
    context.lineTo(x - 25, y + 26);
    context.lineTo(x - 33, y - 22);
    context.closePath();
    context.fill();
    context.fillStyle = ready ? "#eff2ff" : "#b2bfd7";
    context.fillRect(x - 15, y - 22, 30, 7);
    context.fillRect(x - 9, y - 4, 18, 19);
    context.fillStyle = ready ? "#6deaff" : "#7987a9";
    context.fillRect(x - 7, y - 20, 5, 4);
    context.fillRect(x + 3, y - 20, 5, 4);
    context.restore();
    context.fillStyle = "rgba(7,12,30,.82)";
    context.fillRect(x - 42, y + 48, 84, 18);
    context.fillStyle = ready ? "#e5d7ff" : "#a8b4cc";
    context.font = "700 10px Manrope, sans-serif";
    context.textAlign = "center";
    context.fillText(state.bossDefeated ? "Sentinel at rest" : "Rift Sentinel", x, y + 61);
    context.textAlign = "left";
  }

  function drawPlayer(time) {
    const spriteScale = window.innerWidth <= 700 ? 1.55 : 1.15;
    drawSprite(context, player.x + player.width / 2, player.y + player.height, "player", player.frame, spriteScale, false);
    if (nearby && nearby.kind === "guide") {
      context.fillStyle = "#d6f5ff";
      context.font = "700 18px Manrope, sans-serif";
      context.textAlign = "center";
      context.fillText("…", player.x + player.width / 2, player.y - 8 + Math.sin(time / 170) * 2);
      context.textAlign = "left";
    }
  }

  function render(time) {
    if (activeScreen !== "game") return;
    const location = currentLocation();
    const sceneTime = prefersReducedMotion.matches ? 0 : time;
    context.clearRect(0, 0, VIEW.width, VIEW.height);
    context.save();
    context.translate(-Math.round(cameraX), -Math.round(cameraY));
    drawFloor(location, sceneTime);
    drawPortals(location, sceneTime);
    drawArchives(location, sceneTime);
    drawCollectibles(location, sceneTime);
    drawGuide(location, sceneTime);
    drawSideNpc(location, sceneTime);
    drawSentinel(sceneTime);
    drawPlayer(sceneTime);
    context.restore();
    if (gamePhase === "opening") {
      context.fillStyle = "rgba(3,7,19,.25)";
      context.fillRect(0, 0, VIEW.width, VIEW.height);
    }
  }

  function startOpening() {
    state.started = true;
    if (!isUnlocked(state.area)) state.area = "knowledge";
    player.x = 140;
    player.y = 330;
    gamePhase = "opening";
    setScreen("game");
    canvas.focus();
    persist();
    updateHud();
    openDialogue("STAR ATLAS", "player", [
      { text: "A trail of six light signals is scattered across the Lost Galaxy. Each one marks a real part of Fidan Aliyeva's story." },
      { text: "Explore the worlds of learning, curiosity, skills, community, and future goals. The guides are fictional; the milestones are grounded in her portfolio." },
      { text: "Walk with WASD or the arrow keys. Press Space beside a guide, star, console, or portal. Press Enter to continue." }
    ], () => {
      gamePhase = "play";
      showToast(`Welcome to ${currentLocation().name}`);
    });
    dialogue.portraitType = "player";
    drawPortrait("player");
  }

  function continueJourney() {
    state.started = true;
    if (!isUnlocked(state.area)) state.area = "knowledge";
    player.x = 140;
    player.y = 330;
    gamePhase = "play";
    setScreen("game");
    canvas.focus();
    persist();
    updateHud();
    showToast(`Welcome back to ${currentLocation().name}`);
  }

  function openProfile() {
    returnScreen = activeScreen;
    profileReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setScreen("profile");
    byId("profile-title").focus();
  }

  function closeProfile() {
    setScreen(returnScreen === "game" ? "game" : "intro");
    if (profileReturnFocus && profileReturnFocus.isConnected) profileReturnFocus.focus();
  }

  function togglePause(force) {
    if (activeScreen !== "game" || gamePhase !== "play" || dialogue) return;
    const shouldPause = typeof force === "boolean" ? force : ui.pause.hidden;
    ui.pause.hidden = !shouldPause;
    ui.pauseButton.setAttribute("aria-pressed", String(shouldPause));
    ui.prompt.hidden = shouldPause || !nearby;
    heldKeys.clear();
    updateHud();
  }

  function resetJourney() {
    if (!window.confirm("Restart LIKESTAR and clear this game's saved discoveries on this device?")) return;
    state.area = "knowledge";
    state.stars = [];
    state.items = [];
    state.completed = [];
    state.met = [];
    state.sideQuests = [];
    state.sideQuestDone = [];
    state.puzzleSolved = false;
    state.bossDefeated = false;
    state.dreamChoice = "";
    state.xp = 0;
    state.started = false;
    player.x = 140;
    player.y = 330;
    if (storage) storage.save("lostGalaxy", {
      area: state.area, stars: [], items: [], completed: [], met: [], sideQuests: [], sideQuestDone: [],
      puzzleSolved: false, bossDefeated: false, dreamChoice: "", xp: 0, started: false
    });
    ui.pause.hidden = true;
    gamePhase = "idle";
    setScreen("intro");
    ui.continue.hidden = true;
    savedProfile = false;
    updateHud();
    byId("progress-status").textContent = "Journey restarted. Your new progress will save on this device.";
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    ui.sound.setAttribute("aria-pressed", String(soundEnabled));
    ui.sound.setAttribute("aria-label", soundEnabled ? "Turn sound off" : "Turn sound on");
    ui.sound.textContent = soundEnabled ? "Sound on" : "Sound off";
    if (soundEnabled) playTone(660, 0.12);
  }

  function gameKeydown(event) {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (activeScreen === "game" && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();
    if (event.key === "Escape") {
      if (activeScreen === "game" && !ui.pause.hidden) togglePause(false);
      else togglePause(true);
      return;
    }
    if (dialogue) {
      if (event.key === "Enter") {
        event.preventDefault();
        advanceDialogue();
      }
      return;
    }
    if (activeScreen !== "game") return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(key)) heldKeys.add(key);
    if (event.code === "Space" && !event.repeat) interact();
    if (event.key === "Enter" && gamePhase === "opening") advanceDialogue();
  }

  function gameKeyup(event) {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    heldKeys.delete(key);
  }

  ui.start.addEventListener("click", startOpening);
  ui.continue.addEventListener("click", continueJourney);
  ui.introProfile.addEventListener("click", openProfile);
  ui.profileButton.addEventListener("click", openProfile);
  ui.closeProfile.addEventListener("click", closeProfile);
  ui.pauseButton.addEventListener("click", () => togglePause());
  ui.resume.addEventListener("click", () => togglePause(false));
  ui.restart.addEventListener("click", resetJourney);
  ui.title.addEventListener("click", () => {
    togglePause(false);
    gamePhase = "idle";
    setScreen("intro");
  });
  ui.returnTitle.addEventListener("click", () => {
    gamePhase = "idle";
    ui.pause.hidden = true;
    ui.dialogue.hidden = true;
    dialogue = null;
    heldKeys.clear();
    setScreen("intro");
  });
  ui.sound.addEventListener("click", toggleSound);
  ui.dialogueNext.addEventListener("click", advanceDialogue);
  ui.touchInteract.addEventListener("click", interact);
  ui.touchContinue.addEventListener("click", advanceDialogue);
  ui.dialogueText.addEventListener("click", advanceDialogue);
  document.addEventListener("keydown", gameKeydown);
  document.addEventListener("keyup", gameKeyup);
  window.addEventListener("blur", () => heldKeys.clear());
  document.querySelectorAll("[data-move]").forEach((button) => {
    const keyForDirection = { up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight" };
    const direction = button.getAttribute("data-move");
    const key = keyForDirection[direction];
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      heldKeys.add(key);
      button.setPointerCapture(event.pointerId);
    });
    const release = () => heldKeys.delete(key);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
    button.addEventListener("contextmenu", (event) => event.preventDefault());
  });

  if (state.started || state.stars.length || state.items.length) {
    ui.continue.hidden = false;
    savedProfile = true;
  }
  if (!savedProfile) byId("progress-status").textContent = "Your discoveries save on this device.";
  ui.sound.setAttribute("aria-pressed", "false");
  updateHud();

  function frame(time) {
    const dt = lastFrame ? Math.min((time - lastFrame) / 1000, 0.05) : 0;
    lastFrame = time;
    update(dt);
    render(time);
    window.requestAnimationFrame(frame);
  }

  window.requestAnimationFrame(frame);
})();
