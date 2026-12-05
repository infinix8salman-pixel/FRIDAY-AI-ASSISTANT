
let fridayLanguage = "ur-PK";
let recognition = null;
let isListening = false;

const friday = {
  name: "FRIDAY AI",
  memory: JSON.parse(localStorage.getItem("fridayMemory") || "{}"),

  speak(message) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = fridayLanguage;
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
    this.showMessage(message);
  },

  showMessage(message) {
    const output =
      document.getElementById("response") ||
      document.getElementById("output") ||
      document.getElementById("chat");

    if (output) {
      output.textContent = message;
    }
  },

  listen() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      this.speak("Voice recognition is not supported in this browser.");
      return;
    }

    if (isListening) {
      recognition.stop();
      return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = fridayLanguage;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      isListening = true;
      this.showMessage("FRIDAY is listening...");
    };

    recognition.onresult = (event) => {
      const command =
        event.results[0][0].transcript.toLowerCase();

      this.processCommand(command);
    };

    recognition.onerror = () => {
      this.showMessage("Voice recognition error.");
    };

    recognition.onend = () => {
      isListening = false;
    };

    recognition.start();
  },

  processCommand(command) {
    this.showMessage("You: " + command);

    if (
      command.includes("hello") ||
      command.includes("hi friday") ||
      command.includes("salam") ||
      command.includes("assalam")
    ) {
      this.speak("Hello! FRIDAY AI is ready.");
    }

    else if (
      command.includes("time") ||
      command.includes("waqt")
    ) {
      this.speak("The time is " +
        new Date().toLocaleTimeString());
    }

    else if (
      command.includes("date") ||
      command.includes("tareekh")
    ) {
      this.speak("Today's date is " +
        new Date().toLocaleDateString());
    }

    else if (
      command.includes("map") ||
      command.includes("maps")
    ) {
      openMaps();
    }

    else if (
      command.includes("gallery") ||
      command.includes("photos")
    ) {
      openGallery();
    }

    else if (command.includes("camera")) {
      openCamera();
    }

    else if (command.includes("video")) {
      openVideo();
    }

    else if (
      command.includes("setting") ||
      command.includes("settings")
    ) {
      openSettings();
    }

    else if (command.includes("youtube")) {
      window.open("https://www.youtube.com", "_blank");
      this.speak("Opening YouTube.");
    }

    else if (
      command.includes("search") ||
      command.includes("google")
    ) {
      const query = command
        .replace("search", "")
        .replace("google", "")
        .trim();

      if (query) {
        window.open(
          "https://www.google.com/search?q=" +
          encodeURIComponent(query),
          "_blank"
        );
      }
    }

    else if (
      command.includes("remember") ||
      command.includes("yaad rakho")
    ) {
      const memory = command
        .replace("remember", "")
        .replace("yaad rakho", "")
        .trim();

      if (memory) {
        this.saveMemory(memory);
        this.speak("I have saved that information.");
      }
    }

    else if (
      command.includes("help") ||
      command.includes("madad")
    ) {
      this.speak(
        "I can open Maps, Gallery, Camera, Settings, YouTube and Search."
      );
    }

    else {
      this.speak(
        "I do not understand this command yet. Please try another command."
      );
    }
  },

  saveMemory(value) {
    const memories = JSON.parse(
      localStorage.getItem("fridayMemory") || "[]"
    );

    memories.push({
      text: value,
      date: new Date().toISOString()
    });

    localStorage.setItem(
      "fridayMemory",
      JSON.stringify(memories)
    );

    this.memory = memories;
  },

  setLanguage(language) {
    fridayLanguage = language;

    this.speak("Language changed.");
  },

  addReminder(message, date) {
    const reminders = JSON.parse(
      localStorage.getItem("fridayReminders") || "[]"
    );

    reminders.push({
      message,
      date
    });

    localStorage.setItem(
      "fridayReminders",
      JSON.stringify(reminders)
    );

    this.speak("Reminder saved.");
  }
};

// MAPS
function openMaps() {
  const feature = document.getElementById("featureBox");

  if (feature) feature.textContent = "Opening Maps...";

  window.open(
    "https://www.google.com/maps",
    "_blank"
  );
}

// GALLERY
function openGallery() {
  const input = document.getElementById("galleryInput");

  if (input) {
    input.click();
  } else {
    friday.speak("Gallery input is not available.");
  }
}

// CAMERA
function openCamera() {
  const input = document.getElementById("cameraInput");

  if (input) {
    input.click();
  } else {
    friday.speak("Camera input is not available.");
  }
}

// VIDEO
function openVideo() {
  const input = document.getElementById("videoInput");

  if (input) {
    input.click();
  } else {
    friday.speak("Video input is not available.");
  }
}

// SETTINGS
function openSettings() {
  const settings = document.getElementById("settings");

  if (settings) {
    settings.style.display =
      settings.style.display === "none" ? "block" : "none";
  }
}

// FEATURE BOX
function openFeature(featureName) {
  const box = document.getElementById("featureBox");

  if (box) {
    box.textContent = featureName + " selected.";
  }

  friday.speak("Opening " + featureName);
}

// LANGUAGE
function setFridayLanguage(language) {
  friday.setLanguage(language);
}

// IMAGE PREVIEW
function previewImage(event) {
  const file = event.target.files[0];

  if (!file) return;

  const preview = document.getElementById("imagePreview");

  if (preview) {
    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
  }
}

// VIDEO PREVIEW
function previewVideo(event) {
  const file = event.target.files[0];

  if (!file) return;

  const preview = document.getElementById("videoPreview");

  if (preview) {
    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
  }
}

// BUTTON CONNECTIONS
window.friday = friday;
window.openFeature = openFeature;
window.openMaps = openMaps;
window.openGallery = openGallery;
window.openCamera = openCamera;
window.openVideo = openVideo;
window.openSettings = openSettings;
window.setFridayLanguage = setFridayLanguage;
window.previewImage = previewImage;
window.previewVideo = previewVideo;

// START
document.addEventListener("DOMContentLoaded", () => {
  friday.showMessage("FRIDAY AI is ready.");

  const voiceButton =
    document.getElementById("voiceButton");

  if (voiceButton) {
    voiceButton.addEventListener("click", () => {
      friday.listen();
    });
  }

  console.log("FRIDAY AI Connected Successfully.");
});
