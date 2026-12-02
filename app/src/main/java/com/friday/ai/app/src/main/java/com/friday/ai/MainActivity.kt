
package com.friday.ai

import android.Manifest
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import android.widget.LinearLayout
import android.widget.TextView
import android.graphics.Color
import android.view.Gravity

class MainActivity : Activity() {

    private lateinit var status: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val screen = LinearLayout(this)
        screen.orientation = LinearLayout.VERTICAL
        screen.gravity = Gravity.CENTER
        screen.setBackgroundColor(Color.rgb(2, 8, 20))

        val title = TextView(this).apply {
            text = "FRIDAY AI"
            textSize = 30f
            setTextColor(Color.CYAN)
            gravity = Gravity.CENTER
        }

        val logo = TextView(this).apply {
            text = "◉\nF"
            textSize = 65f
            setTextColor(Color.rgb(90, 210, 255))
            gravity = Gravity.CENTER
        }

        status = TextView(this).apply {
            text = "FRIDAY SYSTEM ONLINE"
            textSize = 15f
            setTextColor(Color.CYAN)
            gravity = Gravity.CENTER
        }

        screen.addView(title)
        screen.addView(logo)
        screen.addView(status)

        setContentView(screen)

        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO)
            == PackageManager.PERMISSION_GRANTED) {
            startFriday()
        } else {
            requestPermissions(
                arrayOf(Manifest.permission.RECORD_AUDIO),
                100
            )
        }
    }

    private fun startFriday() {
        val intent = Intent(this, FridayVoiceService::class.java)

        if (android.os.Build.VERSION.SDK_INT >= 26) {
            startForegroundService(intent)
        } else {
            startService(intent)
        }
    }

    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(
            requestCode,
            permissions,
            grantResults
        )

        if (requestCode == 100 &&
            grantResults.isNotEmpty() &&
            grantResults[0] == PackageManager.PERMISSION_GRANTED) {
            startFriday()
        } else {
            status.text = "Microphone permission required"
        }
    }
}
