(() => {
  "use strict";

  const STORAGE_KEY = "window-world-mvp-v2";
  const screens = [...document.querySelectorAll(".screen")];
  const beginButton = document.querySelector("#beginButton");
  const continueButton = document.querySelector("#continueButton");
  const enterWorldButton = document.querySelector("#enterWorldButton");
  const moodOptions = [...document.querySelectorAll(".mood-option")];
  const worldView = document.querySelector("#worldView");
  const dayLabel = document.querySelector("#dayLabel");
  const plant = document.querySelector("#plant");
  const visitorAnimal = document.querySelector("#visitorAnimal");
  const visitorAnimalUse = document.querySelector("#visitorAnimalUse");
  const visitorTitle = document.querySelector("#visitorTitle");
  const visitorDescription = document.querySelector("#visitorDescription");
  const fogCanvas = document.querySelector("#fogCanvas");
  const wipeHint = document.querySelector("#wipeHint");
  const sitButton = document.querySelector("#sitButton");
  const soundButton = document.querySelector("#soundButton");
  const exploreSoundButton = document.querySelector("#exploreSoundButton");
  const shareButton = document.querySelector("#shareButton");
  const finishButton = document.querySelector("#finishButton");
  const exploreButton = document.querySelector("#exploreButton");
  const leaveExploreButton = document.querySelector("#leaveExploreButton");
  const skipMemoryButton = document.querySelector("#skipMemoryButton");
  const memoryResult = document.querySelector("#memoryResult");
  const growthResult = document.querySelector("#growthResult");
  const toast = document.querySelector("#toast");
  const shareGuide = document.querySelector("#shareGuide");

  const exploreStage = document.querySelector("#exploreStage");
  const farLand = document.querySelector("#farLand");
  const middleLand = document.querySelector("#middleLand");
  const nearLand = document.querySelector("#nearLand");
  const exploreGround = document.querySelector("#exploreGround");
  const playerCreature = document.querySelector("#playerCreature");
  const playerAnimalUse = document.querySelector("#playerAnimalUse");
  const moveZone = document.querySelector("#moveZone");
  const actionButtons = [...document.querySelectorAll("[data-action]")];
  const placeName = document.querySelector("#placeName");
  const distanceLabel = document.querySelector("#distanceLabel");
  const exploreHint = document.querySelector("#exploreHint");

  const animalProfiles = {
    bird: {
      name: "小鸟",
      songMessage: "小鸟吹起了亮亮的口哨",
      visitor: "一只小鸟也来这里躲雾。",
      description: "它从雾里飞来，没有问你为什么难过，只在窗边留了一个位置。",
      sit: "陪小鸟坐一会儿",
    },
    cat: {
      name: "小猫",
      songMessage: "小猫轻轻唱着：喵—喵—",
      visitor: "一只小猫沿着雨声找到了这里。",
      description: "它抖掉爪尖的雨水，挨着窗台团成一小团，像是也想安静一会儿。",
      sit: "陪小猫听一会儿雨",
    },
    dog: {
      name: "小狗",
      songMessage: "小狗开心地唱着：汪！汪！",
      visitor: "一只小狗追着风跑到了窗边。",
      description: "它的耳朵被风吹得乱七八糟，却很高兴这里还有一个位置。",
      sit: "陪小狗歇一会儿",
    },
    sheep: {
      name: "小羊",
      songMessage: "小羊慢慢唱着：咩—咩—",
      visitor: "一只小羊从低低的云后探出头。",
      description: "它带着一点草地的气味，慢慢靠近，什么也没催你。",
      sit: "陪小羊看一会儿云",
    },
    redpanda: {
      name: "小熊猫",
      songMessage: "小熊猫小声唱着：嘤、嘤—",
      visitor: "一只小熊猫从说不清的天气里探出脑袋。",
      description: "它抱着蓬松的大尾巴，圆圆地坐在窗边，像一团刚刚烤暖的小云。",
      sit: "陪小熊猫抱一会儿尾巴",
    },
  };

  const moodProfiles = {
    mist: {
      animal: "bird",
      sound: "雾林里的低鸣和远远的风铃",
      fog: ["rgba(220,238,234,.98)", "rgba(184,215,209,.95)", "rgba(234,241,231,.98)"],
    },
    rain: {
      animal: "cat",
      sound: "深蓝色的雨和偶尔落下的水滴",
      fog: ["rgba(191,207,230,.98)", "rgba(139,163,199,.96)", "rgba(214,222,239,.98)"],
    },
    wind: {
      animal: "dog",
      sound: "穿过草坡的长风",
      fog: ["rgba(246,223,180,.98)", "rgba(214,184,126,.95)", "rgba(244,232,195,.98)"],
    },
    cloud: {
      animal: "sheep",
      sound: "云层下的柔风和很轻的铃声",
      fog: ["rgba(221,205,226,.98)", "rgba(177,157,190,.96)", "rgba(234,216,225,.98)"],
    },
    unknown: {
      animal: "redpanda",
      sound: "还没有名字的远方声音",
      fog: ["rgba(229,216,207,.98)", "rgba(184,163,161,.95)", "rgba(237,226,210,.98)"],
    },
  };

  const zoneProfiles = [
    { name: "窗边草坡", hint: "这里还听得见窗边的叶子。" },
    { name: "回声湖", hint: "走远一点，湖面把声音轻轻送回来。" },
    { name: "萤光树林", hint: "树林里亮起了不需要回答的小灯。" },
    { name: "风铃山谷", hint: "你走了很远，世界也跟着展开了。" },
  ];

  const animalMusic = {
    bird: {
      sing: {
        interval: 3100, wave: "sine", brightness: 5600, echo: 0.22,
        notes: [[0,.18,1047,1397,.046],[.22,.16,1319,1760,.043],[.44,.24,1175,1568,.047],[.78,.18,1397,1865,.04],[1.02,.42,1568,2093,.042]],
      },
      dance: {
        interval: 2250, wave: "sine", brightness: 6500, echo: 0.16,
        notes: [[0,.12,1319,1568,.04],[.18,.12,1568,1760,.038],[.36,.12,1760,2093,.038],[.66,.16,1568,1319,.042],[.92,.12,1760,2093,.036],[1.12,.24,2093,1568,.04]],
      },
    },
    cat: {
      sing: {
        interval: 3600, wave: "triangle", brightness: 2500, echo: 0.3,
        notes: [[0,.72,440,330,.048],[.82,.62,392,294,.044],[1.58,.78,523,349,.047]],
      },
      dance: {
        interval: 2600, wave: "triangle", brightness: 3200, echo: 0.2,
        notes: [[0,.16,262,247,.05],[.28,.13,330,311,.046],[.5,.2,392,349,.048],[.88,.13,330,294,.044],[1.12,.16,440,392,.046],[1.42,.28,392,262,.045]],
      },
    },
    dog: {
      sing: {
        interval: 3200, wave: "square", brightness: 900, echo: 0.1,
        notes: [[0,.23,185,92,.052],[.34,.23,210,104,.05],[1.08,.26,196,98,.05],[1.46,.2,225,112,.046]],
      },
      dance: {
        interval: 2350, wave: "square", brightness: 1500, echo: 0.11,
        notes: [[0,.1,196,175,.035],[.2,.1,196,175,.032],[.4,.16,262,220,.034],[.72,.1,196,175,.032],[.92,.1,294,247,.033],[1.16,.22,330,220,.034]],
      },
    },
    sheep: {
      sing: {
        interval: 3900, wave: "sawtooth", brightness: 1500, echo: 0.24,
        notes: [[0,.72,270,190,.044],[.88,.68,300,205,.042],[1.82,.86,255,175,.043]],
      },
      dance: {
        interval: 2850, wave: "sine", brightness: 3800, echo: 0.28,
        notes: [[0,.18,349,392,.044],[.34,.18,440,494,.042],[.68,.26,523,587,.044],[1.08,.18,440,494,.04],[1.4,.18,392,440,.042],[1.72,.36,349,523,.043]],
      },
    },
    redpanda: {
      sing: {
        interval: 3400, wave: "sine", brightness: 4200, echo: 0.28,
        notes: [[0,.2,720,920,.042],[.3,.24,820,1040,.04],[.72,.36,680,880,.042],[1.22,.18,940,1120,.038],[1.5,.42,760,980,.04]],
      },
      dance: {
        interval: 2550, wave: "triangle", brightness: 3600, echo: 0.22,
        notes: [[0,.13,330,392,.044],[.22,.13,392,494,.042],[.46,.18,494,523,.043],[.76,.13,392,440,.04],[1.02,.13,523,587,.041],[1.3,.3,440,330,.043]],
      },
    },
  };

  const animalCallClips = {
    cat: { src: "assets/audio/cat-meow-cc0.mp3", pause: 1650 },
    dog: { src: "assets/audio/dog-bark-cc0.mp3", repeats: 2, repeatGap: 260, pause: 1450 },
    sheep: { src: "assets/audio/sheep-bleat-cc0.mp3", pause: 1850 },
    redpanda: { src: "assets/audio/redpanda-squeak-cc0.mp3", repeats: 2, repeatGap: 380, pause: 2100 },
  };

  let selectedMood = null;
  let selectedAnimal = "bird";
  let fogFinished = false;
  let isDrawing = false;
  let clearedCells = new Set();
  const fogGrid = { cols: 12, rows: 16 };
  let toastTimer = null;
  let exploreHintTimer = null;
  let audioContext = null;
  let ambientMaster = null;
  let ambientSources = [];
  let ambientTimer = null;
  let ambientEnabled = false;
  let actionAudioNodes = [];
  let actionAudioTimers = [];
  let actionAudioBus = null;
  let actionAudioDelay = null;
  let actionAudioClip = null;

  const explore = {
    active: false,
    position: 0,
    speed: 0,
    direction: 1,
    action: "idle",
    zone: -1,
    lastTime: 0,
    raf: 0,
  };

  const defaultState = {
    visitDates: [],
    growth: 0,
    memories: [],
    lastMood: null,
    completedOnce: false,
    lastAnimal: null,
    explorePosition: 0,
  };

  const loadState = () => {
    try {
      const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const legacy = JSON.parse(localStorage.getItem("window-world-mvp-v1") || "{}");
      return { ...defaultState, ...legacy, ...current };
    } catch {
      return { ...defaultState };
    }
  };

  const saveState = (updates = {}) => {
    const state = { ...loadState(), ...updates };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Embedded WebViews may block storage. The current visit still works.
    }
    return state;
  };

  const setAnimalSymbol = (useElement, animal) => {
    useElement.setAttribute("href", `#animal-${animal}`);
  };

  const pickAnimal = (mood) => {
    const fixed = moodProfiles[mood]?.animal;
    if (fixed) return fixed;
    return "redpanda";
  };

  const configureCompanion = () => {
    selectedAnimal = pickAnimal(selectedMood);
    const profile = animalProfiles[selectedAnimal];
    visitorAnimal.dataset.animal = selectedAnimal;
    playerCreature.dataset.animal = selectedAnimal;
    setAnimalSymbol(visitorAnimalUse, selectedAnimal);
    setAnimalSymbol(playerAnimalUse, selectedAnimal);
    visitorTitle.textContent = profile.visitor;
    visitorDescription.textContent = profile.description;
    sitButton.textContent = profile.sit;
    exploreButton.textContent = `和${profile.name}去远一点的地方`;
    playerCreature.setAttribute("aria-label", `正在散步的${profile.name}`);
  };

  const stopExplore = () => {
    if (!explore.active) return;
    explore.active = false;
    explore.speed = 0;
    cancelAnimationFrame(explore.raf);
    stopActionSound();
    saveState({ explorePosition: Math.round(explore.position) });
    moveZone.classList.remove("is-left", "is-right");
  };

  const showScreen = (id) => {
    if (id !== "exploreScreen") stopExplore();
    screens.forEach((screen) => screen.classList.toggle("is-active", screen.id === id));
    window.scrollTo(0, 0);
  };

  const showStep = (id) => {
    document.querySelectorAll(".story-step").forEach((step) => step.classList.toggle("is-active", step.id === id));
  };

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  };

  const showExploreHint = (title, detail, duration = 2800) => {
    exploreHint.querySelector("strong").textContent = title;
    exploreHint.querySelector("span").textContent = detail;
    exploreHint.classList.remove("is-hidden");
    clearTimeout(exploreHintTimer);
    exploreHintTimer = setTimeout(() => exploreHint.classList.add("is-hidden"), duration);
  };

  const localDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const recordVisit = () => {
    const state = loadState();
    const today = localDate();
    const visitDates = state.visitDates.includes(today) ? state.visitDates : [...state.visitDates, today];
    const next = saveState({ visitDates });
    dayLabel.textContent = `与你相遇的第 ${Math.max(1, next.visitDates.length)} 天`;
    return next;
  };

  const growthStage = (growth) => Math.min(4, Math.max(1, growth + 1));

  const renderGrowth = (growth = loadState().growth) => {
    const stage = growthStage(growth);
    plant.className = `plant plant-stage-${stage}`;
    worldView.classList.toggle("has-flowers", stage >= 4);
  };

  const resetWorldFlow = () => {
    fogFinished = false;
    isDrawing = false;
    clearedCells = new Set();
    visitorAnimal.classList.remove("is-visible");
    wipeHint.classList.remove("is-hidden");
    fogCanvas.classList.remove("is-cleared");
    showStep("wipeStep");
    renderGrowth();
    requestAnimationFrame(setupFog);
  };

  const startMoodCheck = () => {
    selectedMood = null;
    disableAmbient();
    moodOptions.forEach((option) => {
      option.classList.remove("is-selected");
      option.setAttribute("aria-checked", "false");
    });
    enterWorldButton.disabled = true;
    showScreen("moodScreen");
  };

  const enterWorld = () => {
    if (!selectedMood) return;
    saveState({ lastMood: selectedMood });
    worldView.dataset.weather = selectedMood;
    exploreStage.dataset.weather = selectedMood;
    recordVisit();
    configureCompanion();
    showScreen("worldScreen");
    resetWorldFlow();
  };

  const setupFog = () => {
    const rect = fogCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    fogCanvas.width = Math.floor(rect.width * ratio);
    fogCanvas.height = Math.floor(rect.height * ratio);
    const ctx = fogCanvas.getContext("2d");
    const colors = moodProfiles[selectedMood]?.fog || moodProfiles.mist.fog;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(0.5, colors[1]);
    gradient.addColorStop(1, colors[2]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.globalAlpha = 0.2;
    for (let i = 0; i < 32; i += 1) {
      const x = ((i * 83) % 100) / 100 * rect.width;
      const y = ((i * 47) % 100) / 100 * rect.height;
      const radius = 30 + ((i * 19) % 55);
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? "#ffffff" : colors[1];
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const wipeAt = (event) => {
    if (fogFinished) return;
    const rect = fogCanvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const ctx = fogCanvas.getContext("2d");
    ctx.save();
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    const brush = ctx.createRadialGradient(x, y, 4, x, y, 38);
    brush.addColorStop(0, "rgba(0,0,0,1)");
    brush.addColorStop(0.75, "rgba(0,0,0,.86)");
    brush.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = brush;
    ctx.beginPath();
    ctx.arc(x, y, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const col = Math.max(0, Math.min(fogGrid.cols - 1, Math.floor((x / rect.width) * fogGrid.cols)));
    const row = Math.max(0, Math.min(fogGrid.rows - 1, Math.floor((y / rect.height) * fogGrid.rows)));
    for (let dx = -1; dx <= 1; dx += 1) {
      for (let dy = -1; dy <= 1; dy += 1) {
        const cellX = col + dx;
        const cellY = row + dy;
        if (cellX >= 0 && cellX < fogGrid.cols && cellY >= 0 && cellY < fogGrid.rows) {
          clearedCells.add(`${cellX}:${cellY}`);
        }
      }
    }
    wipeHint.classList.add("is-hidden");
    if (clearedCells.size / (fogGrid.cols * fogGrid.rows) >= 0.24) finishWiping();
  };

  const finishWiping = () => {
    if (fogFinished) return;
    fogFinished = true;
    fogCanvas.classList.add("is-cleared");
    visitorAnimal.classList.add("is-visible");
    setTimeout(() => showStep("visitorStep"), 700);
  };

  const growWorld = (careType) => {
    const state = loadState();
    const growth = Math.min(3, state.growth + 1);
    saveState({ growth });
    renderGrowth(growth);
    plant.classList.add("is-growing");
    setTimeout(() => plant.classList.remove("is-growing"), 1500);

    const lines = {
      water: "水落进泥土里，发出很轻的一声。",
      light: "光停在叶片上，没有催它快点长大。",
      rest: "你们一起坐了坐。世界也因此有了一点变化。",
    };
    showToast(lines[careType]);
    setTimeout(() => showStep("reflectionStep"), 900);
  };

  const completeVisit = (memory) => {
    const state = loadState();
    const memories = [...state.memories, { date: localDate(), mood: selectedMood, animal: selectedAnimal, memory }].slice(-30);
    saveState({ memories, completedOnce: true, lastMood: selectedMood, lastAnimal: selectedAnimal });
    memoryResult.textContent = memory ? `你在这里留下了${memory}。` : "你今天来过，这就已经足够。";
    const stage = growthStage(loadState().growth);
    growthResult.textContent = stage >= 4
      ? "花已经开了。现在，你们也可以去窗外走很远。"
      : "窗边长出了一片新叶子。现在，你们可以去远处走走。";
    showStep("completeStep");
  };

  const ensureAudioContext = () => {
    if (!audioContext) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      audioContext = new AudioContext();
    }
    audioContext.resume();
    return audioContext;
  };

  const createNoise = (context, kind = "white") => {
    const length = context.sampleRate * 2;
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      if (kind === "brown") {
        last = (last + 0.025 * white) / 1.025;
        data[i] = last * 3.2;
      } else {
        data[i] = white;
      }
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    return source;
  };

  const createTone = (frequency, type, gainValue, destination) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.value = gainValue;
    oscillator.connect(gain).connect(destination);
    oscillator.start();
    ambientSources.push(oscillator);
    return { oscillator, gain };
  };

  const playBell = (frequency = 520, volume = 0.035) => {
    const context = ensureAudioContext();
    if (!context) return;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.35, now + 0.35);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 1.3);
  };

  const stopAmbient = () => {
    clearInterval(ambientTimer);
    ambientTimer = null;
    ambientSources.forEach((node) => {
      try { node.stop(); } catch { /* already stopped */ }
      try { node.disconnect(); } catch { /* already disconnected */ }
    });
    ambientSources = [];
    if (ambientMaster) {
      try { ambientMaster.disconnect(); } catch { /* already disconnected */ }
      ambientMaster = null;
    }
  };

  const startAmbient = () => {
    const context = ensureAudioContext();
    if (!context) return false;
    stopAmbient();
    ambientMaster = context.createGain();
    ambientMaster.gain.value = 0.04;
    ambientMaster.connect(context.destination);

    if (selectedMood === "rain") {
      const rain = createNoise(context, "white");
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 3300;
      const gain = context.createGain();
      gain.gain.value = 0.42;
      rain.connect(filter).connect(gain).connect(ambientMaster);
      rain.start();
      ambientSources.push(rain);
      ambientTimer = setInterval(() => playBell(690 + Math.random() * 170, 0.017), 3600);
    } else if (selectedMood === "wind") {
      const wind = createNoise(context, "brown");
      const filter = context.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 520;
      filter.Q.value = 0.45;
      const lfo = context.createOscillator();
      const lfoGain = context.createGain();
      lfo.frequency.value = 0.11;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain).connect(filter.frequency);
      wind.connect(filter).connect(ambientMaster);
      wind.start();
      lfo.start();
      ambientSources.push(wind, lfo);
    } else if (selectedMood === "cloud") {
      const air = createNoise(context, "brown");
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 720;
      const gain = context.createGain();
      gain.gain.value = 0.28;
      air.connect(filter).connect(gain).connect(ambientMaster);
      air.start();
      ambientSources.push(air);
      createTone(196, "sine", 0.16, ambientMaster);
      ambientTimer = setInterval(() => playBell(Math.random() > 0.5 ? 392 : 329, 0.025), 4800);
    } else if (selectedMood === "unknown") {
      const air = createNoise(context, "brown");
      const filter = context.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 380;
      air.connect(filter).connect(ambientMaster);
      air.start();
      ambientSources.push(air);
      createTone(174, "triangle", 0.11, ambientMaster);
    } else {
      createTone(174, "sine", 0.16, ambientMaster);
      createTone(261.6, "sine", 0.07, ambientMaster);
      ambientTimer = setInterval(() => playBell(Math.random() > 0.5 ? 523 : 659, 0.022), 5200);
    }
    return true;
  };

  const syncSoundButtons = (on) => {
    [soundButton, exploreSoundButton].forEach((button) => {
      button.setAttribute("aria-pressed", String(on));
      button.setAttribute("aria-label", on ? "关闭环境声" : "开启环境声");
    });
  };

  const disableAmbient = () => {
    ambientEnabled = false;
    stopAmbient();
    syncSoundButtons(false);
  };

  const toggleSound = () => {
    if (ambientEnabled) {
      disableAmbient();
      return;
    }
    if (!startAmbient()) {
      showToast("当前设备暂不支持环境声");
      return;
    }
    ambientEnabled = true;
    syncSoundButtons(true);
    showToast(`${moodProfiles[selectedMood]?.sound || moodProfiles.mist.sound}已经打开`);
  };

  function stopActionSound() {
    actionAudioTimers.forEach((timer) => {
      clearInterval(timer);
      clearTimeout(timer);
    });
    actionAudioTimers = [];
    if (actionAudioClip) {
      actionAudioClip.onended = null;
      actionAudioClip.onerror = null;
      actionAudioClip.pause();
      try { actionAudioClip.currentTime = 0; } catch { /* clip may not be ready */ }
      actionAudioClip = null;
    }
    actionAudioNodes.forEach((node) => {
      try { node.stop(audioContext?.currentTime || 0); } catch { /* already stopped */ }
      try { node.disconnect(); } catch { /* already disconnected */ }
    });
    actionAudioNodes = [];
    if (actionAudioBus) {
      try { actionAudioBus.disconnect(); } catch { /* already disconnected */ }
      actionAudioBus = null;
    }
    if (actionAudioDelay) {
      try { actionAudioDelay.disconnect(); } catch { /* already disconnected */ }
      actionAudioDelay = null;
    }
  }

  const createActionBus = (profile) => {
    const context = ensureAudioContext();
    if (!context) return null;
    const bus = context.createGain();
    const filter = context.createBiquadFilter();
    const compressor = context.createDynamicsCompressor();
    const delay = context.createDelay(0.8);
    const echoGain = context.createGain();
    bus.gain.value = 0.78;
    filter.type = "lowpass";
    filter.frequency.value = profile.brightness;
    filter.Q.value = 0.35;
    compressor.threshold.value = -24;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.01;
    compressor.release.value = 0.2;
    delay.delayTime.value = 0.19;
    echoGain.gain.value = profile.echo;
    bus.connect(filter).connect(compressor).connect(context.destination);
    filter.connect(delay).connect(echoGain).connect(compressor);
    actionAudioBus = bus;
    actionAudioDelay = delay;
    return bus;
  };

  const scheduleActionNote = (note, profile, startTime) => {
    if (!audioContext || !actionAudioBus) return;
    const [offset, duration, from, to, volume] = note;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const toneStart = startTime + offset;
    const toneEnd = toneStart + duration;
    oscillator.type = profile.wave;
    oscillator.frequency.setValueAtTime(from, toneStart);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, to), toneEnd);
    if (selectedAnimal === "cat" && explore.action === "sing") {
      const vibrato = audioContext.createOscillator();
      const vibratoGain = audioContext.createGain();
      vibrato.frequency.value = 5.2;
      vibratoGain.gain.value = 9;
      vibrato.connect(vibratoGain).connect(oscillator.frequency);
      vibrato.start(toneStart);
      vibrato.stop(toneEnd);
      actionAudioNodes.push(vibrato);
    }
    if (selectedAnimal === "sheep" && explore.action === "sing") {
      const tremolo = audioContext.createOscillator();
      const tremoloGain = audioContext.createGain();
      tremolo.frequency.value = 8.5;
      tremoloGain.gain.value = .009;
      tremolo.connect(tremoloGain).connect(gain.gain);
      tremolo.start(toneStart);
      tremolo.stop(toneEnd);
      actionAudioNodes.push(tremolo);
    }
    gain.gain.setValueAtTime(0.0001, toneStart);
    gain.gain.exponentialRampToValueAtTime(volume, toneStart + Math.min(.035, duration * .2));
    gain.gain.exponentialRampToValueAtTime(0.0001, toneEnd);
    oscillator.connect(gain).connect(actionAudioBus);
    oscillator.start(toneStart);
    oscillator.stop(toneEnd + .03);
    actionAudioNodes.push(oscillator);
  };

  const playActionPhrase = (kind) => {
    const profile = animalMusic[selectedAnimal][kind];
    if (!audioContext || !actionAudioBus) return;
    const startTime = audioContext.currentTime + .025;
    profile.notes.forEach((note) => scheduleActionNote(note, profile, startTime));
  };

  const startActionLoop = (kind) => {
    stopActionSound();
    const profile = animalMusic[selectedAnimal][kind];
    if (!createActionBus(profile)) return;
    playActionPhrase(kind);
    actionAudioTimers.push(setInterval(() => playActionPhrase(kind), profile.interval));
  };

  const startAnimalSong = () => {
    if (selectedAnimal === "bird") {
      startActionLoop("sing");
      return;
    }

    stopActionSound();
    const animalAtStart = selectedAnimal;
    const clipProfile = animalCallClips[animalAtStart];
    if (!clipProfile) {
      startActionLoop("sing");
      return;
    }

    const clip = new Audio(clipProfile.src);
    clip.preload = "auto";
    clip.volume = animalAtStart === "dog" ? .72 : .82;
    actionAudioClip = clip;
    let phrasePlayCount = 0;

    const stillSinging = () => (
      explore.action === "sing"
      && selectedAnimal === animalAtStart
      && actionAudioClip === clip
    );

    const playCall = () => {
      if (!stillSinging()) return;
      try { clip.currentTime = 0; } catch { /* first load */ }
      const playResult = clip.play();
      if (playResult?.catch) {
        playResult.catch(() => {
          if (stillSinging()) startActionLoop("sing");
        });
      }
    };

    clip.onended = () => {
      if (!stillSinging()) return;
      phrasePlayCount += 1;
      const repeatCount = clipProfile.repeats || 1;
      if (phrasePlayCount < repeatCount) {
        actionAudioTimers.push(setTimeout(playCall, clipProfile.repeatGap || 280));
        return;
      }
      phrasePlayCount = 0;
      actionAudioTimers.push(setTimeout(playCall, clipProfile.pause));
    };
    clip.onerror = () => {
      if (stillSinging()) startActionLoop("sing");
    };
    playCall();
  };

  const playEatingCue = () => {
    stopActionSound();
    const profile = { wave: "triangle", brightness: 1400, echo: .06 };
    if (!createActionBus(profile)) return;
    const base = selectedAnimal === "bird" ? 350 : selectedAnimal === "cat" ? 260 : selectedAnimal === "dog" ? 210 : 235;
    const startTime = audioContext.currentTime + .02;
    [[0,.08,base,base*.86,.035],[.14,.08,base*.92,base*.78,.03],[.28,.09,base*.84,base*.7,.028]].forEach((note) => scheduleActionNote(note, profile, startTime));
  };

  const updateActionButtons = () => {
    actionButtons.forEach((button) => {
      const active = button.dataset.action === explore.action;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    playerCreature.dataset.action = explore.action;
  };

  const stopMovement = () => {
    explore.speed = 0;
    playerCreature.classList.remove("is-moving");
    moveZone.classList.remove("is-left", "is-right");
  };

  const setAnimalAction = (action) => {
    const isToggleOff = explore.action === action;
    stopActionSound();
    explore.action = isToggleOff ? "idle" : action;
    if (explore.action === "sleep" || explore.action === "eat") stopMovement();
    if (explore.action === "sing") startAnimalSong();
    if (explore.action === "dance") startActionLoop("dance");
    if (explore.action === "eat") playEatingCue();
    updateActionButtons();

    const messages = {
      idle: `${animalProfiles[selectedAnimal].name}安静地站了一会儿`,
      sing: animalProfiles[selectedAnimal].songMessage,
      dance: "走着也可以继续跳舞",
      sleep: "它找了一小块柔软的地方睡下",
      eat: "先停下来，好好吃一点东西",
    };
    showExploreHint(animalProfiles[selectedAnimal].name, messages[explore.action], 1900);
  };

  const setMovement = (direction) => {
    if (!explore.active) return;
    if (explore.action === "sleep" || explore.action === "eat") {
      stopActionSound();
      explore.action = "idle";
      updateActionButtons();
    }
    explore.direction = direction;
    explore.speed = direction * 185;
    playerCreature.classList.add("is-moving");
    playerCreature.classList.toggle("is-facing-left", direction < 0);
    moveZone.classList.toggle("is-left", direction < 0);
    moveZone.classList.toggle("is-right", direction > 0);
    exploreHint.classList.add("is-hidden");
  };

  const updateMovementFromPointer = (event) => {
    const rect = moveZone.getBoundingClientRect();
    setMovement(event.clientX < rect.left + rect.width / 2 ? -1 : 1);
  };

  const renderExplore = () => {
    const camera = explore.position;
    farLand.style.transform = `translate3d(${-camera * 0.16}px,0,0)`;
    middleLand.style.transform = `translate3d(${-camera * 0.35}px,0,0)`;
    nearLand.style.transform = `translate3d(${-camera * 0.65}px,0,0)`;
    exploreGround.style.transform = `translate3d(${-camera * 0.85}px,0,0)`;
    distanceLabel.textContent = `离窗边 ${Math.round(camera / 10)} 米`;

    const nextZone = Math.min(3, Math.floor(camera / 900));
    if (nextZone !== explore.zone) {
      explore.zone = nextZone;
      const profile = zoneProfiles[nextZone];
      exploreStage.dataset.zone = String(nextZone);
      placeName.textContent = profile.name;
      showExploreHint(profile.name, profile.hint, nextZone === 0 ? 4200 : 2600);
    }
  };

  const exploreLoop = (time) => {
    if (!explore.active) return;
    const delta = Math.min(0.04, (time - explore.lastTime) / 1000 || 0);
    explore.lastTime = time;
    if (explore.speed) {
      const next = Math.max(0, Math.min(3599, explore.position + explore.speed * delta));
      explore.position = next;
      if ((next === 0 && explore.speed < 0) || (next === 3599 && explore.speed > 0)) stopMovement();
    }
    renderExplore();
    explore.raf = requestAnimationFrame(exploreLoop);
  };

  const startExplore = () => {
    stopExplore();
    explore.active = true;
    explore.position = Math.max(0, Math.min(3599, Number(loadState().explorePosition) || 0));
    explore.speed = 0;
    explore.action = "idle";
    explore.zone = -1;
    explore.lastTime = performance.now();
    exploreStage.dataset.weather = selectedMood || loadState().lastMood || "mist";
    configureCompanion();
    playerCreature.classList.remove("is-moving", "is-facing-left");
    updateActionButtons();
    showScreen("exploreScreen");
    renderExplore();
    explore.raf = requestAnimationFrame(exploreLoop);
  };

  const shareWorld = async () => {
    const shareData = {
      title: "窗边的小世界",
      text: `我和${animalProfiles[selectedAnimal].name}在窗外走了一段路，也给你留了一扇窗。`,
      url: window.location.href.split("#")[0],
    };
    const isWechat = /MicroMessenger/i.test(navigator.userAgent);
    if (isWechat) {
      shareGuide.hidden = false;
      return;
    }
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareData.url);
      showToast("链接已经复制，可以发给朋友了");
    } catch {
      shareGuide.hidden = false;
    }
  };

  const goHome = () => {
    disableAmbient();
    const state = loadState();
    continueButton.classList.toggle("is-hidden", !state.completedOnce);
    beginButton.textContent = state.completedOnce ? "再来窗边坐坐" : "打开窗边";
    showScreen("introScreen");
  };

  const resumeLastWorld = () => {
    disableAmbient();
    const state = loadState();
    const lastMemory = state.memories[state.memories.length - 1];
    selectedMood = state.lastMood || lastMemory?.mood || "mist";
    selectedAnimal = state.lastAnimal || lastMemory?.animal || pickAnimal(selectedMood);
    worldView.dataset.weather = selectedMood;
    exploreStage.dataset.weather = selectedMood;
    configureCompanion();
    startExplore();
  };

  beginButton.addEventListener("click", startMoodCheck);
  continueButton.addEventListener("click", resumeLastWorld);
  enterWorldButton.addEventListener("click", enterWorld);
  sitButton.addEventListener("click", () => showStep("careStep"));
  soundButton.addEventListener("click", toggleSound);
  exploreSoundButton.addEventListener("click", toggleSound);
  shareButton.addEventListener("click", shareWorld);
  finishButton.addEventListener("click", goHome);
  exploreButton.addEventListener("click", startExplore);
  leaveExploreButton.addEventListener("click", () => showScreen("worldScreen"));
  skipMemoryButton.addEventListener("click", () => completeVisit(null));

  document.querySelectorAll("[data-go-home]").forEach((button) => {
    button.addEventListener("click", goHome);
  });

  moodOptions.forEach((option) => {
    option.addEventListener("click", () => {
      selectedMood = option.dataset.mood;
      moodOptions.forEach((item) => {
        const chosen = item === option;
        item.classList.toggle("is-selected", chosen);
        item.setAttribute("aria-checked", String(chosen));
      });
      enterWorldButton.disabled = false;
    });
  });

  document.querySelectorAll("[data-care]").forEach((button) => {
    button.addEventListener("click", () => growWorld(button.dataset.care));
  });

  document.querySelectorAll("[data-memory]").forEach((button) => {
    button.addEventListener("click", () => completeVisit(button.dataset.memory));
  });

  actionButtons.forEach((button) => {
    button.addEventListener("click", () => setAnimalAction(button.dataset.action));
  });

  document.querySelectorAll("[data-close-share]").forEach((button) => {
    button.addEventListener("click", () => { shareGuide.hidden = true; });
  });

  fogCanvas.addEventListener("pointerdown", (event) => {
    isDrawing = true;
    fogCanvas.setPointerCapture?.(event.pointerId);
    wipeAt(event);
  });
  fogCanvas.addEventListener("pointermove", (event) => {
    if (isDrawing) wipeAt(event);
  });
  const stopDrawing = () => { isDrawing = false; };
  fogCanvas.addEventListener("pointerup", stopDrawing);
  fogCanvas.addEventListener("pointercancel", stopDrawing);

  moveZone.addEventListener("pointerdown", (event) => {
    moveZone.setPointerCapture?.(event.pointerId);
    updateMovementFromPointer(event);
  });
  moveZone.addEventListener("pointermove", (event) => {
    if (moveZone.hasPointerCapture?.(event.pointerId)) updateMovementFromPointer(event);
  });
  moveZone.addEventListener("pointerup", stopMovement);
  moveZone.addEventListener("pointercancel", stopMovement);

  window.addEventListener("keydown", (event) => {
    if (!explore.active || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    setMovement(event.key === "ArrowLeft" ? -1 : 1);
  });
  window.addEventListener("keyup", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") stopMovement();
  });

  window.addEventListener("resize", () => {
    if (document.querySelector("#worldScreen.is-active") && !fogFinished) setupFog();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopMovement();
      stopActionSound();
      if (ambientEnabled) disableAmbient();
    }
  });

  const initialState = loadState();
  if (initialState.completedOnce) {
    beginButton.textContent = "再来窗边坐坐";
    continueButton.classList.remove("is-hidden");
  }
  renderGrowth(initialState.growth);
})();
