
package com.friday.ai

import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

object FridayDailyAssistant {

    fun getTime(): String {
        return SimpleDateFormat(
            "hh:mm a",
            Locale.getDefault()
        ).format(Date())
    }

    fun getDate(): String {
        return SimpleDateFormat(
            "dd MMMM yyyy",
            Locale.getDefault()
        ).format(Date())
    }

    fun getDay(): String {
        return SimpleDateFormat(
            "EEEE",
            Locale.getDefault()
        ).format(Date())
    }

    fun reply(input: String): String {
        val command = input.lowercase().trim()

        return when {
            command.contains("time") ||
            command.contains("waqt") ->
                "The time is ${getTime()}"

            command.contains("date") ||
            command.contains("tareekh") ->
                "Today is ${getDate()}"

            command.contains("day") ||
            command.contains("aaj ka din") ->
                "Today is ${getDay()}"

            command.contains("hello") ->
                "Hello! FRIDAY is ready to help."

            else ->
                "I can help you with time, date and daily tasks."
        }
    }
}
