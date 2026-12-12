function task1() {
    let title = document.getElementsByTagName('h1')[0].innerHTML;
    console.log(title);
}

function task2() {
    document.getElementById('btnTime').onclick = function () {
        let now = new Date();
        alert('Текущие дата и время: ' + now.toLocaleString('ru-RU'));
    };
}

function task3() {
    let form = document.getElementById('contactForm');
    let nameInput = document.getElementById('userName');
    let reviewInput = document.getElementById('review');
    let greeting = document.getElementById('greeting');
    let done = document.getElementById('formDone');

    // при загрузке смотрим, есть ли сохранённые данные
    let savedName = localStorage.getItem('userName');
    let savedReview = localStorage.getItem('userReview');
    if (savedName != null) {
        greeting.innerHTML = 'Добрый день, ' + savedName;
        reviewInput.value = savedReview;
    }

    // при отправке формы сохраняем данные
    form.onsubmit = function (event) {
        event.preventDefault();
        localStorage.setItem('userName', nameInput.value);
        localStorage.setItem('userReview', reviewInput.value);
        form.style.display = 'none';
        done.style.display = 'block';
    };

    // кнопка для проверки: стереть данные и обновить страницу
    document.getElementById('btnReset').onclick = function () {
        localStorage.clear();
        location.reload();
    };
}

function task4() {
    let footerText = document.getElementById('distance');
    // координаты 1 корпуса НГТУ (ул. Минина, 24), примерные
    let ngtuLat = 56.2994;
    let ngtuLon = 43.9390;
    footerText.innerHTML = 'Определяем местоположение...';
    navigator.geolocation.getCurrentPosition(function (position) {
        let lat = position.coords.latitude;
        let lon = position.coords.longitude;
        // формула гаверсинусов
        let r = 6371;
        let dLat = (ngtuLat - lat) * Math.PI / 180;
        let dLon = (ngtuLon - lon) * Math.PI / 180;
        let a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat * Math.PI / 180) * Math.cos(ngtuLat * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        let c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        let distance = r * c;
        footerText.innerHTML = 'До 1 корпуса НГТУ: ' + distance.toFixed(1) + ' км';
    }, function () {
        footerText.innerHTML = 'Не удалось определить местоположение';
    });
}

function task5() {
    let video = document.getElementById('video');
    let audio = document.getElementById('audio');

    document.getElementById('videoPlay').onclick = function () { video.play(); };
    document.getElementById('videoPause').onclick = function () { video.pause(); };
    document.getElementById('videoForward').onclick = function () { video.currentTime += 15; };
    document.getElementById('videoBack').onclick = function () { video.currentTime -= 15; };

    document.getElementById('audioPlay').onclick = function () { audio.play(); };
    document.getElementById('audioPause').onclick = function () { audio.pause(); };
    document.getElementById('audioForward').onclick = function () { audio.currentTime += 15; };
    document.getElementById('audioBack').onclick = function () { audio.currentTime -= 15; };
}

function task7() {
    let result = document.getElementById('res7');
    let xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts/1');
    xhr.onload = function () {
        if (xhr.status == 200) {
            let data = JSON.parse(xhr.responseText);
            result.innerHTML = '<b>' + data.title + '</b><br>' + data.body;
        } else {
            result.innerHTML = 'Ошибка: ' + xhr.status;
        }
    };
    xhr.onerror = function () {
        result.innerHTML = 'Не удалось выполнить запрос';
    };
    xhr.send();
}

// показывает код функции на странице
function showCode(id, func) {
    let lines = func.toString().split('\n');
    lines = lines.slice(1, lines.length - 1);
    let result = '';
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].slice(4);
        let spaces = 0;
        while (line[spaces] == ' ') {
            spaces++;
        }
        line = line.slice(spaces);
        line = line.replaceAll('&', '&amp;');
        line = line.replaceAll('<', '&lt;');
        line = line.replaceAll('>', '&gt;');
        result += '&nbsp;'.repeat(spaces) + line + '<br>';
    }
    document.getElementById(id).innerHTML = result;
}

window.onload = function () {
    showCode('code1', task1);
    showCode('code2', task2);
    showCode('code3', task3);
    showCode('code4', task4);
    showCode('code5', task5);
    showCode('code6', task6);
    showCode('code7', task7);

    document.getElementById('btn1').onclick = task1;
    document.getElementById('btn7').onclick = task7;

    task2();
    task3();
    task4();
    task5();
};
