
package com.friday.ai

object FridayBrain {

    fun reply(input: String): String {
        val command = input.lowercase().trim()

        return when {
            command.contains("hello") ||
            command.contains("hi") ->
                "Hello! I am FRIDAY. How can I help you?"

            command.contains("salam") ||
            command.contains("assalam") ->
                "Wa Alaikum Assalam! Main FRIDAY hoon."

            command.contains("your name") ->
                "My name is FRIDAY AI."

            command.contains("who are you") ->
                "I am FRIDAY, your personal AI assistant."

            command.contains("how are you") ->
                "I am working perfectly. How can I help?"

            command.contains("shukriya") ||
            command.contains("thanks") ->
                "You are welcome!"

            command.contains("tumhara naam") ->
                "Mera naam FRIDAY AI hai."

            command.contains("kaise ho") ->
                "Main bilkul theek hoon!"

            else ->
                "I am listening. Please tell me more."
        }
    }
}
