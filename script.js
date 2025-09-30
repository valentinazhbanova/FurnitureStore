const items = document.querySelectorAll('.item');

items.forEach(item => {
    item.addEventListener('mouseover', () => {
    removeFocus();
    item.classList.add('selected');
    })

    removeFocus = () => {
        items.forEach (item => {
        item.classList.remove('selected');
        })
    }
})

function saleCoutdown() {
    const saleDate = new Date('November 10, 2025 00:00');
    const now = new Date();
    const diff = saleDate - now;
    
    const msInSecond = 1000;
    const msInMinute = 60*1000;
    const msInHour = 60*60*1000;
    const msInDay = 24*60*60*1000;

    const displayDay = Math.floor(diff/msInDay);
    document.querySelector('.days').textContent = displayDay;

    const displayHour = Math.floor((diff%msInDay)/msInHour);
    document.querySelector('.hours').textContent = displayHour;

    const displayMinute = Math.floor((diff%msInHour)/msInMinute);
    document.querySelector('.minutes').textContent = displayMinute;

    const displaySecond = Math.floor((diff%msInMinute)/msInSecond);
    document.querySelector('.seconds').textContent = displaySecond;
    
    if(diff <= 0){
        document.querySelector('.days').textContent = 0;
        document.querySelector('.hours').textContent = 0;
        document.querySelector('.minutes').textContent = 0;
        document.querySelector('.seconds').textContent = 0;
        clearInterval(timerID);
        stopSale();
    }
}

let timerID = setInterval(saleCoutdown, 1000);

function stopSale() {
    const heading = document.querySelector('h2');
    heading.textContent = "STOP SALE!";
    heading.classList.add('color');
}

const button = document.querySelector('#myButton');
const audio = document.querySelector('#myAudio');
button.addEventListener('click', function() {
    if(audio.paused) {
        audio.play();
    }
    else {
        audio.pause();
    }
})




