let firstimg = document.querySelector("#first-img");   
let secondimg = document.querySelector("#second-img"); 
let thirdimg = document.querySelector("#third-img");  
let backw = document.querySelector("#fifth-img");  
let frontw = document.querySelector(".front-wheel");
let gameRunning = false;
let intervalId = null;
let angle = 0

let bgX = 0;


let carX = 200; 


firstimg.style.left = carX + "px";


let imagArr = ["https://i.pinimg.com/originals/b7/2a/36/b72a36cd7b88ba67875f4f71d8deb1a7.jpg",
    "https://static.vecteezy.com/system/resources/previews/008/888/451/original/horizontal-view-of-asphalt-road-with-bike-lense-background-of-trees-and-green-grass-with-puddle-and-mountain-under-the-blue-sky-vector.jpg"
    , "./img/Copilot_20260111_225601.png", "./img/Copilot_20260111_230739.png"
]




function gameLoop() {
    
    bgX -= 4;
    document.body.style.backgroundPositionX = bgX + "px";

    angle += 10
    frontw.style.transform = `rotate(${angle}deg)`
    backw.style.transform = `rotate(${angle}deg)`
}

// START BUTTON
secondimg.addEventListener("click", () => {
    if (gameRunning) return;

    gameRunning = true;
    intervalId = setInterval(gameLoop, 16);
    setInterval(() => {
        if (gameRunning) {
            let b = Math.round(Math.random() * 3)
            console.log(b)
            document.body.style.backgroundImage = `URL(${imagArr[b]})`
        }
    }, 5000);
});

// STOP BUTTON
thirdimg.addEventListener("click", () => {
    clearInterval(intervalId);
    gameRunning = false;
});
window.addEventListener("click", (e) => {
    console.log(e.x)
    console.log(e.y)
    if (e.x <= 904 && (e.y <= 110)) {
        if (gameRunning) return;

        gameRunning = true;
        intervalId = setInterval(gameLoop, 16);
    }
    if ((e.x <= 904) && (e.y > 160 && e.y <= 193)) {
        clearInterval(intervalId);
        gameRunning = false;
    }
})