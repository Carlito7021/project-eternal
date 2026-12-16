
/* =========================
   PROJECT ETERNAL SCRIPT
========================= */


/* =========================
   BACKGROUND SLIDESHOW
========================= */

const hero = document.querySelector(".hero") ||
             document.querySelector(".background");

const imagens = [
    "background.png",
    "mtl background1.png",
    "mtl background2.png",
    "mtl background4.png",
];

let imagemAtual = 0;
let slideshowInterval = null;


/* PRELOAD IMAGES */

const imagensCarregadas = imagens.map((src) => {
    const img = new Image();
    img.src = src;
    return img;
});


/* INITIAL BACKGROUND */

if (hero && imagens.length > 0) {
    hero.style.backgroundImage = `url("${imagens[0]}")`;
}


/* CHANGE BACKGROUND */

function trocarBackground() {
    if (!hero || imagens.length < 2) return;

    const proximaImagem = (imagemAtual + 1) % imagens.length;

    const img = imagensCarregadas[proximaImagem];

    if (img.complete && img.naturalWidth > 0) {
        imagemAtual = proximaImagem;

        hero.style.backgroundImage =
            `url("${imagens[imagemAtual]}")`;
    }
}


/* AUTOMATIC SLIDESHOW */

if (hero && imagens.length > 1) {
    slideshowInterval = window.setInterval(
        trocarBackground,
        5000
    );
}


/* =========================
   DOWNLOAD BUTTON
========================= */

const button = document.querySelector("#downloadButton");


/* MOUSE MOVEMENT */

if (button) {

    const movimentoPermitido = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (movimentoPermitido.matches) {

        button.addEventListener("pointermove", (event) => {

            const rect = button.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centroX = rect.width / 2;
            const centroY = rect.height / 2;


            /* MAGNETIC EFFECT */

            const moveX = (x - centroX) * 0.035;
            const moveY = (y - centroY) * 0.035 - 2;

            button.style.setProperty("--move-x", `${moveX}px`);
            button.style.setProperty("--move-y", `${moveY}px`);


            /* DYNAMIC SHINE */

            const shinePosition = (x / rect.width) * 200 - 100;

            button.style.setProperty(
                "--shine-position",
                `${shinePosition}%`
            );

        });


        /* RESET WHEN MOUSE LEAVES */

        button.addEventListener("pointerleave", () => {

            button.style.setProperty("--move-x", "0px");
            button.style.setProperty("--move-y", "0px");

            button.style.setProperty(
                "--shine-position",
                "-120%"
            );

        });

    }


    /* CLICK ANIMATION */

    button.addEventListener("click", () => {

        button.classList.add("is-clicked");
        button.classList.add("clicked");

        setTimeout(() => {

            button.classList.remove("is-clicked");
            button.classList.remove("clicked");

        }, 150);

    });

}
