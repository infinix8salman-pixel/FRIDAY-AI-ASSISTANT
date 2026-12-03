package com.friday.ai

object FridayCommands {

    fun getCommand(input: String): String {
        val command = input.lowercase().trim()

        return when {
            command.contains("open maps") ||
            command.contains("maps kholo") ->
                "MAPS"

            command.contains("open gallery") ||
            command.contains("gallery kholo") ->
                "GALLERY"

            command.contains("open camera") ||
            command.contains("camera kholo") ->
                "CAMERA"

            command.contains("open settings") ||
            command.contains("settings kholo") ->
                "SETTINGS"

            command.contains("friday sleep") ->
                "SLEEP"

            else ->
                "UNKNOWN"
        }
    }
}
