# 🎮 Canvas Game – Juego de Partículas Interactivo

Aplicación web interactiva desarrollada con **HTML5 Canvas, JavaScript y Bootstrap**, que simula un juego dinámico donde el usuario debe hacer clic sobre partículas en movimiento para eliminarlas, generar explosiones y avanzar de nivel.

---

## 🚀 Características

* 🎯 Interacción con el mouse (hover y click)
* 💥 Explosiones de partículas al eliminar círculos
* 🎮 Sistema de niveles (cada 10 eliminaciones)
* 📊 Barra de progreso por nivel
* ⚡ Incremento de dificultad (velocidad progresiva)
* 🔄 Reinicio del juego
* 🌌 Fondo con efecto glassmorphism (vidrio)
* 🎨 Interfaz moderna con Bootstrap

---

## 🧠 Lógica del juego

* Cada nivel requiere eliminar **10 círculos**
* Al completar un nivel:

  * Se incrementa el nivel
  * Aumenta la velocidad de los elementos
  * Se regeneran los círculos
* Siempre hay un número constante de partículas en pantalla
* El porcentaje se calcula en base al progreso del nivel actual

---

## 📁 Estructura del proyecto

```bash
/proyecto
│
├── index.html
├── README.md
│
└── assets/
    ├── css/
    │   └── styles.css
    │
    ├── js/
    │   └── main_colision.js
    │
    └── img/
        ├── fondo.jpg
        └── favicon.jpg
```

---

## 🛠️ Tecnologías utilizadas

* HTML5
* CSS3 (Glassmorphism)
* JavaScript (Canvas API)
* Bootstrap 5

---

## ▶️ Cómo ejecutar el proyecto

1. Clona el repositorio o descarga los archivos
2. Abre el archivo `index.html` en tu navegador
3. ¡Empieza a jugar! 🎮

---

## 🎮 Controles

* 🖱️ **Mouse Hover:** cambia el color del círculo
* 🖱️ **Click:** elimina el círculo y genera explosión
* 🔁 **Botón Reiniciar:** reinicia el juego

---

## 🎯 Objetivo

Eliminar la mayor cantidad de círculos posible y avanzar de nivel mientras la dificultad aumenta progresivamente.

---

## ✨ Mejoras futuras

* ❤️ Sistema de vidas
* ⏱ Tiempo límite por nivel
* 🏆 Puntaje máximo (High Score)
* 🔊 Sonidos y efectos
* 🌈 Temas visuales dinámicos

---

## 👩‍💻 Autor

**Aylin Guadalupe Lucas Alvarado**
Proyecto académico – Desarrollo web interactivo

---

## 📌 Notas

Este proyecto fue desarrollado como práctica de:

* Animación con Canvas
* Programación orientada a objetos en JavaScript
* Diseño de interfaces modernas

---

⭐ Si te gustó el proyecto, ¡no olvides darle estrella en GitHub!
