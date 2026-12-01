
let fridayLanguage = "ur-PK";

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
      inset: "10%",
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

function openMaps() {
  window.open("https://www.google.com/maps", "_blank");
  fridaySpeak("Opening Maps.");
}

function openGallery() {
  let input = document.getElementById("galleryInput");

  if (!input) {
    input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.id = "galleryInput";
    input.hidden = true;
    document.body.appendChild(input);
  }

  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    showFridayPanel("Gallery Preview", "");

    const panel = document.getElementById("fridayPanel");
    const image = document.createElement("img");
    image.src = url;
    image.style.maxWidth = "100%";
    image.style.maxHeight = "65vh";
    panel.insertBefore(image, panel.lastChild);
  };

  input.click();
}

function openCamera() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.capture = "environment";
  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    showFridayPanel("Camera Photo", "");

    const image = document.createElement("img");
    image.src = url;
    image.style.maxWidth = "100%";
    image.style.maxHeight = "60vh";
    document.getElementById("fridayPanel")
      .insertBefore(image,
        document.getElementById("fridayPanel").lastChild);
  };
  input.click();
}

function openVideoEditor() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "video/*";

  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    showFridayPanel("Video Preview", "");

    const video = document.createElement("video");
    video.src = url;
    video.controls = true;
    video.style.width = "100%";

    document.getElementById("fridayPanel")
      .insertBefore(video,
        document.getElementById("fridayPanel").lastChild);
  };

  input.click();
}

function openSettings() {
  const choice = prompt(
    "Language select karo: urdu, hindi, english"
  );

  if (choice) {
    setFridayLanguage(choice.toLowerCase());
    fridaySpeak("Language settings updated.");
  }
}

function setReminder() {
  const message = prompt("Reminder kis baat ka hai?");
  if (!message) return;

  const minutes = Number(
    prompt("Kitne minutes baad reminder chahiye?")
  );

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

function openFeature(name) {
  const feature = String(name).toLowerCase();

  if (feature.includes("map")) {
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
      "AI connection abhi setup karna baqi hai."
    );
  } else if (feature.includes("phone control")) {
    showFridayPanel(
      "Phone Control",
      "Full phone control ke liye native Android app aur permissions chahiye."
    );
  } else if (feature.includes("ai video")) {
    showFridayPanel(
      "AI Video Generation",
      "AI video service abhi connect karni baqi hai."
    );
  } else {
    showFridayPanel(
      name,
      "Ye feature abhi development mein hai."
    );
  }
}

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
    if (box) {
      box.style.display = "none";
      this.speak("Feature Box closed.");
    }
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
    if (command.includes("features kholo") ||
        command.includes("open features") ||
        command.includes("feature box kholo")) {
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

    if (command.includes("hindi") ||
        command.includes("हिंदी")) {
      setFridayLanguage("hindi");
      this.speak("Hindi activated.");
      return;
    }

    if (command.includes("urdu") ||
        command.includes("اردو")) {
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
        command.includes("open maps") ||
        command.includes("naqsha kholo")) {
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

    if (command.includes("youtube kholo") ||
        command.includes("open youtube")) {
      window.open("https://youtube.com", "_blank");
      this.speak("Opening YouTube.");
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
