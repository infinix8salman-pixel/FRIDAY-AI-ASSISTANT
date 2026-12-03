
package com.friday.ai

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import java.util.Locale

class FridayVoiceService : Service(),
    RecognitionListener,
    TextToSpeech.OnInitListener {

    private var recognizer: SpeechRecognizer? = null
    private var tts: TextToSpeech? = null

    private val handler = Handler(Looper.getMainLooper())

    private var active = false
    private var ready = false
    private var greeted = false

    private var languageCode = "ur-PK"

    companion object {
        const val CHANNEL_ID = "friday_voice"
        const val NOTIFICATION_ID = 1
    }

    override fun onCreate() {
        super.onCreate()

        languageCode = FridaySettings.getLanguage(this)

        startFridayForeground()

        tts = TextToSpeech(this, this)

        if (SpeechRecognizer.isRecognitionAvailable(this)) {
            recognizer =
                SpeechRecognizer.createSpeechRecognizer(this)

            recognizer?.setRecognitionListener(this)
        }
    }

    private fun startFridayForeground() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "FRIDAY Voice Assistant",
                NotificationManager.IMPORTANCE_LOW
            )

            getSystemService(NotificationManager::class.java)
                .createNotificationChannel(channel)
        }

        val builder =
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                Notification.Builder(this, CHANNEL_ID)
            } else {
                Notification.Builder(this)
                    .setPriority(Notification.PRIORITY_LOW)
            }

        val notification = builder
            .setContentTitle("FRIDAY AI")
            .setContentText("Voice assistant is active")
            .setSmallIcon(android.R.drawable.ic_btn_speak_now)
            .setOngoing(true)
            .build()

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(
                NOTIFICATION_ID,
                notification,
                ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE
            )
        } else {
            startForeground(NOTIFICATION_ID, notification)
        }
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {

            val selectedLocale =
                Locale.forLanguageTag(languageCode)

            var result = tts?.setLanguage(selectedLocale)

            if (result == TextToSpeech.LANG_MISSING_DATA ||
                result == TextToSpeech.LANG_NOT_SUPPORTED) {
                result = tts?.setLanguage(Locale.US)
            }

            ready =
                result != TextToSpeech.LANG_MISSING_DATA &&
                result != TextToSpeech.LANG_NOT_SUPPORTED

            if (active && ready) {
                startAssistant()
            }
        }
    }

    override fun onStartCommand(
        intent: Intent?,
        flags: Int,
        startId: Int
    ): Int {

        if (intent?.action == "STOP") {
            sleep()
        } else {
            active = true

            if (ready) {
                startAssistant()
            }
        }

        return START_NOT_STICKY
    }

    private fun startAssistant() {
        if (!active || !ready) return

        if (!greeted) {
            greeted = true
            speak("Yes, I am online")
        }

        scheduleListen(1800)
    }

    private fun scheduleListen(delay: Long) {
        handler.removeCallbacks(listenRunnable)
        handler.postDelayed(listenRunnable, delay)
    }

    private val listenRunnable = Runnable {
        listen()
    }

    private fun listen() {
        if (!active || !ready || recognizer == null) return

        val speechIntent = Intent(
            RecognizerIntent.ACTION_RECOGNIZE_SPEECH
        ).apply {
            putExtra(
                RecognizerIntent.EXTRA_LANGUAGE_MODEL,
                RecognizerIntent.LANGUAGE_MODEL_FREE_FORM
            )

            putExtra(
                RecognizerIntent.EXTRA_LANGUAGE,
                languageCode
            )

            putExtra(
                RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE,
                languageCode
            )

            putExtra(
                RecognizerIntent.EXTRA_PARTIAL_RESULTS,
                false
            )
        }

        try {
            recognizer?.startListening(speechIntent)
        } catch (e: Exception) {
            scheduleListen(2000)
        }
    }

    override fun onResults(results: Bundle?) {

        val words = results
            ?.getStringArrayList(
                SpeechRecognizer.RESULTS_RECOGNITION
            )
            ?.firstOrNull()
            ?.lowercase(Locale.ROOT)
            ?: ""

        if (words.isBlank()) {
            scheduleListen(1500)
            return
        }

        if (words.contains("friday sleep")) {
            sleep()
            return
        }

        val response = when {
            words.contains("hey friday") ||
            words.contains("hi friday") ->
                "Yes, I am online. How can I help you?"

            else ->
                FridayBrain.reply(words)
        }

        speak(response)

        if (active) {
            scheduleListen(2500)
        }
    }

    private fun speak(message: String) {
        if (ready) {
            tts?.speak(
                message,
                TextToSpeech.QUEUE_FLUSH,
                null,
                "FRIDAY_RESPONSE"
            )
        }
    }

    private fun sleep() {
        active = false

        handler.removeCallbacksAndMessages(null)
        recognizer?.cancel()

        speak("Going to sleep")

        handler.postDelayed({
            stopSelf()
        }, 1500)
    }

    override fun onError(error: Int) {
        if (active) {
            scheduleListen(2000)
        }
    }

    override fun onReadyForSpeech(params: Bundle?) {}
    override fun onBeginningOfSpeech() {}
    override fun onRmsChanged(rmsdB: Float) {}
    override fun onBufferReceived(buffer: ByteArray?) {}
    override fun onEndOfSpeech() {}
    override fun onPartialResults(partialResults: Bundle?) {}
    override fun onEvent(eventType: Int, params: Bundle?) {}

    override fun onDestroy() {
        active = false

        handler.removeCallbacksAndMessages(null)

        recognizer?.cancel()
        recognizer?.destroy()
        recognizer = null

        tts?.stop()
        tts?.shutdown()
        tts = null

        stopForeground(true)

        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? {
        return null
    }
}
