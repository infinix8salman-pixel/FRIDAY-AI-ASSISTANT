
let fridayLanguage = "ur-PK";

// AI service connection
// Actual backend URL milne par yahan set karenge.
const FRIDAY_API_BASE = "";

function setFridayLanguage(language) {
  fridayLanguage =
    language === "hindi" ? "hi-IN" :
    language === "english" ? "en-US" : "ur-PK";
}

function fridaySpeak(message) {
  if (!("speechSynthesis" in window)) {
    alert(message);
    return;
  }

  speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(message);
  voice.lang = fridayLanguage;
  voice.rate = 1;
  speechSynthesis.speak(voice);
}

function showFridayPanel(title, message) {
  let panel = document.getElementById("fridayPanel");

  if (!panel) {
    panel = document.createElement("div");
    panel.id = "fridayPanel";

    Object.assign(panel.style, {
      position: "fixed",
      inset: "5%",
      zIndex: "9999",
      background: "#06152b",
      color: "white",
      border: "2px solid #168cff",
      borderRadius: "18px",
      padding: "22px",
      overflow: "auto",
      textAlign: "center"
    });

    document.body.appendChild(panel);
  }

  panel.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = title;

  const text = document.createElement("p");
  text.textContent = message;
  text.style.margin = "20px 0";

  const close = document.createElement("button");
  close.textContent = "Close";
  close.onclick = () => panel.remove();

  panel.append(heading, text, close);
}

function addPanelContent(element) {
  const panel = document.getElementById("fridayPanel");
  if (panel) {
    panel.insertBefore(element, panel.lastChild);
  }
}

// AI IMAGE GENERATOR
function openAIImageGenerator() {
  showFridayPanel(
    "FRIDAY AI Image Generator",
    "Describe the image you want to create."
  );

  const input = document.createElement("textarea");
  input.placeholder = "Example: Futuristic blue robot on Earth";
  input.style.cssText =
    "width:100%;height:90px;margin:10px 0;padding:10px;";

  const button = document.createElement("button");
  button.textContent = "Generate Image";

  button.onclick = async () => {
    const prompt = input.value.trim();

    if (!prompt) {
      fridaySpeak("Please describe your image.");
      return;
    }

    if (!FRIDAY_API_BASE) {
      fridaySpeak("Image generation service is not connected yet.");
      showFridayPanel(
        "AI Image Generator",
        "Image service ka secure backend connect karna abhi baqi hai."
      );
      return;
    }

    button.disabled = true;
    button.textContent = "Generating...";

    try {
      const response = await fetch(
        FRIDAY_API_BASE + "/api/generate-image",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt })
        }
      );

      if (!response.ok) throw new Error("Generation failed");

      const data = await response.json();

      if (!data.url) throw new Error("Image URL missing");

      showFridayPanel("Generated AI Image", "");

      const image = document.createElement("img");
      image.src = data.url;
      image.alt = "FRIDAY AI generated image";
      image.style.cssText =
        "max-width:100%;max-height:55vh;margin:12px;";

      addPanelContent(image);

      const download = document.createElement("a");
      download.href = data.url;
      download.download = "friday-ai-image.png";
      download.textContent = "Download Image";
      addPanelContent(download);

      fridaySpeak("Your image is ready.");
    } catch (error) {
      showFridayPanel(
        "Image Generation Error",
        "Image generate nahi hui. Service connection check karo."
      );
    } finally {
      button.disabled = false;
      button.textContent = "Generate Image";
    }
  };

  addPanelContent(input);
  addPanelContent(button);
}

// AI VIDEO GENERATOR
function openAIVideoGenerator() {
  showFridayPanel(
    "FRIDAY AI Video Generator",
    "Describe the video you want to create."
  );

  const input = document.createElement("textarea");
  input.placeholder = "Describe your video scene...";
  input.style.cssText =
    "width:100%;height:90px;margin:10px 0;padding:10px;";

  const button = document.createElement("button");
  button.textContent = "Generate Video";

  button.onclick = async () => {
    const prompt = input.value.trim();

    if (!prompt) {
      fridaySpeak("Please describe your video.");
      return;
    }

    if (!FRIDAY_API_BASE) {
      fridaySpeak("Video generation service is not connected yet.");
      showFridayPanel(
        "AI Video Generator",
        "Secure AI video backend connect karna abhi baqi hai."
      );
      return;
    }

    button.disabled = true;
    button.textContent = "Generating...";

    try {
      const response = await fetch(
        FRIDAY_API_BASE + "/api/generate-video",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt })
        }
      );

      if (!response.ok) throw new Error("Generation failed");

      const data = await response.json();

      if (!data.url) throw new Error("Video URL missing");

      showFridayPanel("Generated AI Video", "");

      const video = document.createElement("video");
      video.src = data.url;
      video.controls = true;
      video.playsInline = true;
      video.style.width = "100%";

      addPanelContent(video);

      const download = document.createElement("a");
      download.href = data.url;
      download.download = "friday-ai-video.mp4";
      download.textContent = "Download Video";
      addPanelContent(download);

      fridaySpeak("Your video is ready.");
    } catch (error) {
      showFridayPanel(
        "Video Generation Error",
        "Video generate nahi hui. Service connection check karo."
      );
    } finally {
      button.disabled = false;
      button.textContent = "Generate Video";
    }
  };

  addPanelContent(input);
  addPanelContent(button);
}

// MAPS
function openMaps() {
  window.open("https://www.google.com/maps", "_blank");
  fridaySpeak("Opening Maps.");
}

// GALLERY
function openGallery() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";

  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    showFridayPanel("Gallery Preview", "");

    const image = document.createElement("img");
    image.src = url;
    image.style.maxWidth = "100%";
    image.style.maxHeight = "65vh";

    addPanelContent(image);
  };

  input.click();
}

// CAMERA
function openCamera() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.capture = "environment";

  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;

    const image = document.createElement("img");
    image.src = URL.createObjectURL(file);
    image.style.maxWidth = "100%";

    showFridayPanel("Camera Photo", "");
    addPanelContent(image);
  };

  input.click();
}

// VIDEO PREVIEW
function openVideoEditor() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "video/*";

  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;

    const video = document.createElement("video");
    video.src = URL.createObjectURL(file);
    video.controls = true;
    video.style.width = "100%";

    showFridayPanel("Video Preview", "");
    addPanelContent(video);
  };

  input.click();
}

// SETTINGS
function openSettings() {
  const choice = prompt(
    "Language select karo: urdu, hindi, english"
  );

  if (choice) {
    setFridayLanguage(choice.toLowerCase());
    fridaySpeak("Language settings updated.");
  }
}

// REMINDER
function setReminder() {
  const message = prompt("Reminder kis baat ka hai?");
  if (!message) return;

  const minutes = Number(prompt("Kitne minutes baad?"));

  if (!Number.isFinite(minutes) || minutes <= 0) {
    fridaySpeak("Please enter valid minutes.");
    return;
  }

  fridaySpeak("Reminder set.");

  setTimeout(() => {
    alert("FRIDAY Reminder: " + message);
    fridaySpeak("Reminder: " + message);
  }, minutes * 60 * 1000);
}

// MEMORY
function saveMemory() {
  const note = prompt("FRIDAY Memory mein kya save karna hai?");
  if (!note) return;

  const memories = JSON.parse(
    localStorage.getItem("fridayMemories") || "[]"
  );

  memories.push(note);
  localStorage.setItem(
    "fridayMemories",
    JSON.stringify(memories)
  );

  fridaySpeak("Memory saved.");
}

function showMemory() {
  const memories = JSON.parse(
    localStorage.getItem("fridayMemories") || "[]"
  );

  showFridayPanel(
    "FRIDAY Memory",
    memories.length ? memories.join("\n") : "No saved memories."
  );
}

// FEATURE CONTROL
function openFeature(name) {
  const feature = String(name).toLowerCase();

  if (feature.includes("ai image") ||
      feature.includes("image generator")) {
    openAIImageGenerator();

  } else if (feature.includes("ai video")) {
    openAIVideoGenerator();

  } else if (feature.includes("map")) {
    openMaps();

  } else if (feature.includes("gallery") ||
             feature.includes("photo")) {
    openGallery();

  } else if (feature.includes("camera") ||
             feature.includes("screenshot")) {
    openCamera();

  } else if (feature.includes("video editing")) {
    openVideoEditor();

  } else if (feature.includes("reminder") ||
             feature.includes("daily assistant")) {
    setReminder();

  } else if (feature.includes("memory")) {
    saveMemory();

  } else if (feature.includes("language")) {
    openSettings();

  } else if (feature.includes("online")) {
    showFridayPanel(
      "Connection Status",
      navigator.onLine ? "You are online." : "You are offline."
    );

  } else if (feature.includes("smart ai brain")) {
    showFridayPanel(
      "Smart AI Brain",
      "AI connection setup karna baqi hai."
    );

  } else if (feature.includes("phone control")) {
    showFridayPanel(
      "Phone Control",
      "Native Android permissions required."
    );

  } else {
    showFridayPanel(name, "Feature development mein hai.");
  }
}

// FRIDAY ASSISTANT
const friday = {
  speak: fridaySpeak,

  openFeatures() {
    const box = document.getElementById("featureBox");
    if (box) {
      box.style.display = "block";
      this.speak("Feature Box opening.");
    } else {
      this.speak("Feature Box not found.");
    }
  },

  closeFeatures() {
    const box = document.getElementById("featureBox");
    if (box) box.style.display = "none";
  },

  startVoice() {
    const Recognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!Recognition) {
      this.speak("Voice recognition is not supported.");
      return;
    }

    const recognition = new Recognition();
    recognition.lang = fridayLanguage;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = event => {
      this.handleCommand(
        event.results[0][0].transcript.toLowerCase()
      );
    };

    recognition.onerror = () => {
      this.speak("Please try again.");
    };

    recognition.start();
  },

  handleCommand(command) {
    if (command.includes("image generate") ||
        command.includes("ai image") ||
        command.includes("tasveer banao")) {
      openAIImageGenerator();
      return;
    }

    if (command.includes("video generate") ||
        command.includes("ai video") ||
        command.includes("video banao")) {
      openAIVideoGenerator();
      return;
    }

    if (command.includes("features kholo") ||
        command.includes("open features")) {
      this.openFeatures();
      return;
    }

    if (command.includes("features band") ||
        command.includes("close features")) {
      this.closeFeatures();
      return;
    }

    if (command.includes("english")) {
      setFridayLanguage("english");
      this.speak("English activated.");
      return;
    }

    if (command.includes("hindi")) {
      setFridayLanguage("hindi");
      this.speak("Hindi activated.");
      return;
    }

    if (command.includes("urdu")) {
      setFridayLanguage("urdu");
      this.speak("Urdu activated.");
      return;
    }

    if (command.includes("salam") ||
        command.includes("hello") ||
        command.includes("hi friday")) {
      this.speak("Hello! I am FRIDAY. How can I help?");
      return;
    }

    if (command.includes("time") ||
        command.includes("waqt")) {
      this.speak("The time is " +
        new Date().toLocaleTimeString());
      return;
    }

    if (command.includes("date") ||
        command.includes("tareekh")) {
      this.speak("Today is " +
        new Date().toDateString());
      return;
    }

    if (command.includes("maps kholo") ||
        command.includes("open maps")) {
      openMaps();
      return;
    }

    if (command.includes("gallery kholo") ||
        command.includes("open gallery")) {
      openGallery();
      return;
    }

    if (command.includes("camera kholo") ||
        command.includes("open camera")) {
      openCamera();
      return;
    }

    if (command.includes("reminder")) {
      setReminder();
      return;
    }

    if (command.includes("memory save")) {
      saveMemory();
      return;
    }

    if (command.includes("memory kholo")) {
      showMemory();
      return;
    }

    if (command.includes("search")) {
      const query = command.replace("search", "").trim();

      if (query) {
        window.open(
          "https://www.google.com/search?q=" +
          encodeURIComponent(query),
          "_blank"
        );
        this.speak("Searching.");
      }
      return;
    }

    this.speak("This command is not connected yet.");
  }
};

window.friday = friday;
window.openFeature = openFeature;
window.openMaps = openMaps;
window.openGallery = openGallery;
window.openSettings = openSettings;
window.openAIImageGenerator = openAIImageGenerator;
window.openAIVideoGenerator = openAIVideoGenerator;
