/* =========================================
   ОТКРЫТИЕ СЮРПРИЗА
========================================= */

function openSurprise() {

    const startScreen =
        document.getElementById("startScreen");

    const music =
        document.getElementById("bgMusic");


    /* Запускаем музыку */

    if (music) {

        music.play()
            .then(function () {

                console.log(
                    "Музыка запущена"
                );

            })
            .catch(function (error) {

                console.log(
                    "Музыка не запустилась:",
                    error
                );

            });

    }


    /* Плавно убираем стартовый экран */

    startScreen.style.opacity = "0";

    startScreen.style.visibility =
        "hidden";


    /* Полностью удаляем стартовый экран */

    setTimeout(function () {

        startScreen.style.display =
            "none";

    }, 800);

}


/* =========================================
   ОТКРЫТИЕ ВИДЕО
========================================= */

function video() {

    document.body.style.transition =
        "opacity 1s ease";

    document.body.style.opacity =
        "0";


    setTimeout(function () {

        location.href =
            "https://youtube.com/shorts/IhY8EZv_9-o?si=hHh6wqVecHOnFQOe";

    }, 900);

}


/* =========================================
   СОЗДАНИЕ ЛЕПЕСТКОВ
========================================= */

for (
    let i = 0;
    i < 45;
    i++
) {

    let petal =
        document.createElement("div");


    petal.className =
        "petal";


    petal.style.left =
        Math.random() * 100 + "vw";


    petal.style.animationDuration =
        (6 + Math.random() * 7) + "s";


    petal.style.animationDelay =
        Math.random() * 6 + "s";


    petal.style.transform =
        "scale(" +
        (0.7 + Math.random()) +
        ")";


    document.body.appendChild(
        petal
    );

}