
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. ELEMENTOS HTML
    // =====================================

    const inicio = document.getElementById("inicio");
    const carta = document.getElementById("carta");

    const btnAbrir = document.getElementById("btnAbrir");
    const btnVolver = document.getElementById("btnVolver");

    const musica = document.getElementById("musica");
    const controlMusica = document.getElementById("controlMusica");


    // =====================================
    // 2. MÚSICA
    // =====================================

    musica.volume = 0.4;

    function actualizarControl() {

        controlMusica.textContent = musica.paused ? "♫" : "Ⅱ";

        controlMusica.setAttribute(
            "aria-label",
            musica.paused
                ? "Reproducir música"
                : "Pausar música"
        );
    }

    async function reproducirMusica() {

        try {
            await musica.play();
        } catch (error) {
            console.log("La música necesita una interacción del usuario.");
        }

        actualizarControl();
    }

    controlMusica.addEventListener("click", async () => {

        if (musica.paused) {
            await reproducirMusica();
        } else {
            musica.pause();
        }

        actualizarControl();
    });

    musica.addEventListener("play", actualizarControl);
    musica.addEventListener("pause", actualizarControl);


    // =====================================
    // 3. ABRIR LA CARTA
    // =====================================

    btnAbrir.addEventListener("click", async () => {

        inicio.classList.add("oculto");
        carta.classList.remove("oculto");

        window.scrollTo(0, 0);

        await reproducirMusica();
    });


    // =====================================
    // 4. VOLVER A LA PORTADA
    // =====================================

    btnVolver.addEventListener("click", () => {

        carta.classList.add("oculto");
        inicio.classList.remove("oculto");

        window.scrollTo(0, 0);
    });


    // =====================================
    // 5. FUEGOS ARTIFICIALES
    // =====================================

    const canvas = document.getElementById("fuegos");
    const ctx = canvas.getContext("2d");

    const colores = [
        "#d8b979",
        "#f1dfb8",
        "#fff0d0",
        "#c9a66b",
        "#ffffff"
    ];

    let ancho;
    let alto;

    let cohetes = [];
    let particulas = [];

    function ajustarCanvas() {

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        ancho = window.innerWidth;
        alto = window.innerHeight;

        canvas.width = ancho * dpr;
        canvas.height = alto * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    ajustarCanvas();

    window.addEventListener("resize", ajustarCanvas);


    // =====================================
    // 6. CLASE COHETE
    // =====================================

    class Cohete {

        constructor() {

            this.x = Math.random() * ancho;
            this.y = alto + 10;

            this.destinoX = ancho * (
                0.1 + Math.random() * 0.8
            );

            this.destinoY = alto * (
                0.12 + Math.random() * 0.4
            );

            this.velocidad = 4 + Math.random() * 2;

            this.color = colores[
                Math.floor(Math.random() * colores.length)
            ];
        }

        actualizar() {

            const dx = this.destinoX - this.x;
            const dy = this.destinoY - this.y;

            const distancia = Math.hypot(dx, dy);

            if (distancia < this.velocidad) {

                explotar(
                    this.destinoX,
                    this.destinoY,
                    this.color
                );

                return false;
            }

            this.x += dx / distancia * this.velocidad;
            this.y += dy / distancia * this.velocidad;

            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);

            ctx.fillStyle = this.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = this.color;

            ctx.fill();

            ctx.shadowBlur = 0;

            return true;
        }
    }


    // =====================================
    // 7. CLASE PARTÍCULA
    // =====================================

    class Particula {

        constructor(x, y, color) {

            this.x = x;
            this.y = y;

            const angulo = Math.random() * Math.PI * 2;
            const velocidad = 1 + Math.random() * 4;

            this.vx = Math.cos(angulo) * velocidad;
            this.vy = Math.sin(angulo) * velocidad;

            this.color = color;
            this.alpha = 1;

            this.tamano = 1 + Math.random() * 2.5;
        }

        actualizar() {

            this.vx *= 0.985;
            this.vy *= 0.985;

            this.vy += 0.035;

            this.x += this.vx;
            this.y += this.vy;

            this.alpha -= 0.012;

            if (this.alpha <= 0) {
                return false;
            }

            ctx.globalAlpha = this.alpha;

            ctx.beginPath();
            ctx.arc(
                this.x,
                this.y,
                this.tamano,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;

            ctx.fill();

            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;

            return true;
        }
    }


    // =====================================
    // 8. CREAR EXPLOSIONES
    // =====================================

    function explotar(x, y, color) {

        const cantidad = 55 + Math.floor(
            Math.random() * 35
        );

        for (let i = 0; i < cantidad; i++) {

            particulas.push(
                new Particula(x, y, color)
            );
        }
    }


    // =====================================
    // 9. ANIMACIÓN
    // =====================================

    let ultimoLanzamiento = 0;

    function animar(tiempo) {

        ctx.clearRect(0, 0, ancho, alto);

        if (tiempo - ultimoLanzamiento > 1400) {

            cohetes.push(new Cohete());

            ultimoLanzamiento = tiempo;
        }

        cohetes = cohetes.filter(
            cohete => cohete.actualizar()
        );

        particulas = particulas.filter(
            particula => particula.actualizar()
        );

        requestAnimationFrame(animar);
    }

    requestAnimationFrame(animar);

    actualizarControl();

});
