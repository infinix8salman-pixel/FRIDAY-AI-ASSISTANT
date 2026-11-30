
let fridayLanguage = "ur-PK";

function setFridayLanguage(language) {
  if (language === "hindi") {
    fridayLanguage = "hi-IN";
  } else if (language === "english") {
    fridayLanguage = "en-US";
  } else {
    fridayLanguage = "ur-PK";
  }
}

const friday = {
  speak(message) {
    if (!("speechSynthesis" in window)) {
      alert(message);
      return;
    }

    speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(message);
    voice.lang = fridayLanguage;
    voice.rate = 1;
    speechSynthesis.speak(voice);
  },

  openFeatures() {
    const box = document.getElementById("featureBox");

    if (box) {
      box.style.display = "block";
      this.speak("Feature Box opening.");
    } else {
      this.speak("Feature Box is not available.");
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
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      this.speak("Voice recognition is not supported.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = fridayLanguage;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const command =
        event.results[0][0].transcript.toLowerCase();

      this.handleCommand(command);
    };

    recognition.onerror = () => {
      this.speak("Please try again.");
    };

    recognition.start();
  },

  handleCommand(command) {
    command = command.toLowerCase();

    // LANGUAGE
    if (command.includes("hindi") || command.includes("हिंदी")) {
      setFridayLanguage("hindi");
      this.speak("Hindi activated.");
      return;
    }

    if (command.includes("urdu") || command.includes("اردو")) {
      setFridayLanguage("urdu");
      this.speak("Urdu activated.");
      return;
    }

    if (command.includes("english")) {
      setFridayLanguage("english");
      this.speak("English activated.");
      return;
    }

    // FEATURE BOX
    if (
      command.includes("features kholo") ||
      command.includes("feature box kholo") ||
      command.includes("open features") ||
      command.includes("features open")
    ) {
      this.openFeatures();
      return;
    }

    if (
      command.includes("features band") ||
      command.includes("features close") ||
      command.includes("close features")
    ) {
      this.closeFeatures();
      return;
    }

    // GREETING
    if (
      command.includes("hello") ||
      command.includes("hi friday") ||
      command.includes("salam")
    ) {
      this.speak("Hello! I am FRIDAY. How can I help you?");
      return;
    }

    // TIME
    if (
      command.includes("time") ||
      command.includes("waqt")
    ) {
      this.speak("The time is " +
        new Date().toLocaleTimeString());
      return;
    }

    // DATE
    if (
      command.includes("date") ||
      command.includes("tareekh")
    ) {
      this.speak("Today is " +
        new Date().toDateString());
      return;
    }

    // MAPS
    if (
      command.includes("maps kholo") ||
      command.includes("open maps") ||
      command.includes("naqsha kholo")
    ) {
      window.open("https://maps.google.com", "_blank");
      this.speak("Opening Maps.");
      return;
    }

    // GALLERY
    if (
      command.includes("gallery kholo") ||
      command.includes("open gallery")
    ) {
      window.open("https://photos.google.com", "_blank");
      this.speak("Opening Gallery.");
      return;
    }

    // SETTINGS
    if (
      command.includes("settings kholo") ||
      command.includes("open settings")
    ) {
      this.speak("Please open Settings from the home screen.");
      return;
    }

    // YOUTUBE
    if (
      command.includes("youtube kholo") ||
      command.includes("open youtube")
    ) {
      window.open("https://youtube.com", "_blank");
      this.speak("Opening YouTube.");
      return;
    }

    // SEARCH
    if (command.includes("search")) {
      const query = command.replace("search", "").trim();

      if (query) {
        window.open(
          "https://www.google.com/search?q=" +
          encodeURIComponent(query),
          "_blank"
        );
        this.speak("Searching.");
      } else {
        this.speak("Please tell me what to search.");
      }
      return;
    }

    // HELP
    if (
      command.includes("help") ||
      command.includes("madad")
    ) {
      this.speak(
        "Say features kholo, maps kholo, gallery kholo, time or date."
      );
      return;
    }

    this.speak("I cannot do this task yet.");
  }
};

window.friday = friday;
