package com.friday.ai

import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.os.Build
import android.provider.Settings

object FridayPhoneControl {

    fun getBatteryStatus(context: Context): String {
        val battery = context.registerReceiver(
            null,
            IntentFilter(Intent.ACTION_BATTERY_CHANGED)
        )

        val level = battery?.getIntExtra(
            BatteryManager.EXTRA_LEVEL, -1
        ) ?: -1

        return if (level >= 0) {
            "Battery level is $level percent."
        } else {
            "Battery status is unavailable."
        }
    }

    fun getPhoneInfo(): String {
        return "Your device is ${Build.MANUFACTURER} ${Build.MODEL}."
    }

    fun openSettings(context: Context) {
        val intent = Intent(Settings.ACTION_SETTINGS)
        context.startActivity(intent)
    }
}
