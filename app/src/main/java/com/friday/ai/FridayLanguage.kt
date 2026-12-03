package com.friday.ai

object FridayLanguage {

    var currentLanguage = "ur-PK"

    fun setLanguage(language: String) {
        currentLanguage = when (language.lowercase()) {
            "urdu" -> "ur-PK"
            "hindi" -> "hi-IN"
            "english" -> "en-US"
            else -> "ur-PK"
        }
    }

    fun getLanguage(): String {
        return currentLanguage
    }

    fun getWelcomeMessage(): String {
        return when (currentLanguage) {
            "ur-PK" -> "Assalam o Alaikum! Main FRIDAY hoon."
            "hi-IN" -> "नमस्ते! मैं FRIDAY हूँ।"
            else -> "Hello! I am FRIDAY AI."
        }
    }
}
