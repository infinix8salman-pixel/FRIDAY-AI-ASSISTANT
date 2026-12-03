
package com.friday.ai

import android.app.Activity
import android.content.Intent
import android.provider.MediaStore

object FridayMediaTools {

    // Open phone camera
    fun openCamera(activity: Activity) {
        val intent = Intent(MediaStore.ACTION_IMAGE_CAPTURE)
        if (intent.resolveActivity(activity.packageManager) != null) {
            activity.startActivityForResult(intent, 101)
        }
    }

    // Open phone gallery
    fun openGallery(activity: Activity) {
        val intent = Intent(Intent.ACTION_PICK).apply {
            type = "image/*"
        }
        activity.startActivityForResult(intent, 102)
    }

    // Open video gallery
    fun openVideos(activity: Activity) {
        val intent = Intent(Intent.ACTION_PICK).apply {
            type = "video/*"
        }
        activity.startActivityForResult(intent, 103)
    }

    // Open video camera
    fun recordVideo(activity: Activity) {
        val intent = Intent(MediaStore.ACTION_VIDEO_CAPTURE)
        if (intent.resolveActivity(activity.packageManager) != null) {
            activity.startActivityForResult(intent, 104)
        }
    }
}
