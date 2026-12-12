package com.example.evaluationsommative01_2757539

import android.os.Bundle
import android.widget.ImageView
import android.widget.TextView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class MainActivity : AppCompatActivity() {

    private val isVisible = BooleanArray(6) { false }
    private val names = arrayOf("Adem", "Halim", "Massi", "Tassadit", "Kenza", "Amir")

    private lateinit var textViewsNom: Array<TextView>
    private lateinit var imageViewsChiffre: Array<ImageView>

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_main)

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }

        textViewsNom = arrayOf(
            findViewById(R.id.tv_nom_1),
            findViewById(R.id.tv_nom_2),
            findViewById(R.id.tv_nom_3),
            findViewById(R.id.tv_nom_4),
            findViewById(R.id.tv_nom_5),
            findViewById(R.id.tv_nom_6)
        )

        imageViewsChiffre = arrayOf(
            findViewById(R.id.iv_chiffre_1),
            findViewById(R.id.iv_chiffre_2),
            findViewById(R.id.iv_chiffre_3),
            findViewById(R.id.iv_chiffre_4),
            findViewById(R.id.iv_chiffre_5),
            findViewById(R.id.iv_chiffre_6)
        )

        if (savedInstanceState != null) {
            val savedVisibility = savedInstanceState.getBooleanArray("KEY_VISIBILITY")
            if (savedVisibility != null) {
                for (i in savedVisibility.indices) {
                    if (i < isVisible.size) {
                        isVisible[i] = savedVisibility[i]
                    }
                }
            }
        }

        for (i in textViewsNom.indices) {
            updateNomDisplay(i)
            val index = i
            imageViewsChiffre[i].setOnClickListener {
                isVisible[index] = !isVisible[index]
                updateNomDisplay(index)
            }
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        outState.putBooleanArray("KEY_VISIBILITY", isVisible)
    }

    private fun updateNomDisplay(index: Int) {
        if (isVisible[index]) {
            textViewsNom[index].text = names[index]
        } else {
            textViewsNom[index].text = ""
        }
    }
}
