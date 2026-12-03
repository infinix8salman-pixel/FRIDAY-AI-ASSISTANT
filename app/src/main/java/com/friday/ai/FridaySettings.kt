
package com.friday.ai

import android.content.Context

object FridaySettings {

    private const val PREFS = "friday_settings"

    fun saveLanguage(context: Context, language: String) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .edit()
            .putString("language", language)
            .apply()
    }

    fun getLanguage(context: Context): String {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .getString("language", "ur-PK") ?: "ur-PK"
    }

    fun saveVoiceEnabled(context: Context, enabled: Boolean) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .edit()
            .putBoolean("voice_enabled", enabled)
            .apply()
    }

    fun isVoiceEnabled(context: Context): Boolean {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .getBoolean("voice_enabled", true)
    }

    fun getTheme(): String {
        return "dark-neon-blue"
    }

    fun getAppName(): String {
        return "FRIDAY AI"
    }
}
