function logHeading() {
    let headings = document.getElementsByTagName('h1');
    if (headings.length > 0) {
        console.log('Заголовок страницы:', headings[0].innerHTML);
    }
}
function initTimeButton() {
    let btnTime = document.getElementById('btnTime');
    if (btnTime) {
        btnTime.onclick = function () {
            let now = new Date();
            alert('Текущие дата и время: ' + now.toLocaleString('ru-RU'));
        };
    }
}
function initContactForm() {
    let form = document.getElementById('contactForm');
    if (!form) {
        return;
    }

    let nameInput = document.getElementById('userName');
    let emailInput = document.getElementById('userEmail');
    let reviewInput = document.getElementById('review');
    let greeting = document.getElementById('greeting');
    let done = document.getElementById('formDone');
    let btnReset = document.getElementById('btnReset');

    let savedName = localStorage.getItem('peterUserName');
    let savedReview = localStorage.getItem('peterUserReview');
    if (savedName != null) {
        greeting.innerHTML = 'Добрый день, ' + savedName + '!';
        if (savedReview != null) {
            reviewInput.value = savedReview;
        }
    }

    form.onsubmit = function (event) {
        event.preventDefault();
        localStorage.setItem('peterUserName', nameInput.value);
        localStorage.setItem('peterUserEmail', emailInput.value);
        localStorage.setItem('peterUserReview', reviewInput.value);
        form.style.display = 'none';
        done.style.display = 'block';
    };

    if (btnReset) {
        btnReset.onclick = function () {
            localStorage.removeItem('peterUserName');
            localStorage.removeItem('peterUserEmail');
            localStorage.removeItem('peterUserReview');
            location.reload();
        };
    }
}
function initMediaControls() {
    let video = document.getElementById('peterVideo');
    if (video) {
        document.getElementById('videoPlay').onclick = function () { video.play(); };
        document.getElementById('videoPause').onclick = function () { video.pause(); };
        document.getElementById('videoForward').onclick = function () { video.currentTime += 15; };
        document.getElementById('videoBack').onclick = function () { video.currentTime -= 15; };
    }

    let botikVideo = document.getElementById('botikVideo');
    if (botikVideo) {
        document.getElementById('botikPlay').onclick = function () { botikVideo.play(); };
        document.getElementById('botikPause').onclick = function () { botikVideo.pause(); };
        document.getElementById('botikForward').onclick = function () { botikVideo.currentTime += 15; };
        document.getElementById('botikBack').onclick = function () { botikVideo.currentTime -= 15; };
    }

    let audio = document.getElementById('peterAudio');
    if (audio) {
        document.getElementById('audioPlay').onclick = function () { audio.play(); };
        document.getElementById('audioPause').onclick = function () { audio.pause(); };
        document.getElementById('audioForward').onclick = function () { audio.currentTime += 15; };
        document.getElementById('audioBack').onclick = function () { audio.currentTime -= 15; };
    }
}
function initArticlesFilter() {
    let list = document.getElementById('articleList');
    let input = document.getElementById('filterInput');
    if (!list || !input) {
        return;
    }

    let articles = [
        {
            title: 'Детство Петра I и потешные полки',
            text: 'Пётр родился в 1672 году. В селе Преображенском он собрал потешные полки, из которых позже выросли Преображенский и Семёновский гвардейские полки.'
        },
        {
            title: 'Ботик Петра I — дедушка русского флота',
            text: 'Найденный в Измайлове небольшой английский бот стал первым парусным судном, на котором юный Пётр учился ходить под парусом.'
        },
        {
            title: 'Азовские походы (1695–1696)',
            text: 'Первые крупные военные походы Петра I. После строительства флота в Воронеже русские войска взяли турецкую крепость Азов.'
        },
        {
            title: 'Великое посольство (1697–1698)',
            text: 'Поездка русского посольства в Европу, в ходе которой Пётр I под именем Петра Михайлова изучал корабельное дело в Голландии и Англии.'
        },
        {
            title: 'Новый календарь и преобразования быта',
            text: 'С 1700 года Россия перешла на летоисчисление от Рождества Христова и начала отмечать Новый год 1 января. Также появились ассамблеи и европейское платье.'
        },
        {
            title: 'Основание Санкт-Петербурга (1703)',
            text: '16 (27) мая 1703 года на Заячьем острове была заложена Петропавловская крепость. В 1712 году город стал столицей России.'
        },
        {
            title: 'Полтавская битва (1709)',
            text: 'Решающее сражение Северной войны, в котором русская армия разгромила войско шведского короля Карла XII.'
        },
        {
            title: 'Гангутское сражение (1714)',
            text: 'Первая крупная морская победа молодого российского флота над шведской эскадрой у мыса Гангут.'
        },
        {
            title: 'Государственные реформы: Сенат и коллегии',
            text: 'Вместо Боярской думы был создан Правительствующий сенат, а на смену приказам пришли коллегии с чётким разделением обязанностей.'
        },
        {
            title: 'Кунсткамера и Академия наук',
            text: 'Пётр I основал первый общедоступный музей в России — Кунсткамеру (1714) и подписал указ об учреждении Академии наук (1724).'
        }
    ];

    function showArticles(filterText) {
        let html = '';
        for (let i = 0; i < articles.length; i++) {
            if (articles[i].title.toLowerCase().includes(filterText.toLowerCase())) {
                html += '<div class="article-item">';
                html += '<h3>' + articles[i].title + '</h3>';
                html += '<p>' + articles[i].text + '</p>';
                html += '</div>';
            }
        }
        if (html == '') {
            html = '<p>По вашему запросу ничего не найдено.</p>';
        }
        list.innerHTML = html;
    }

    showArticles('');
    input.oninput = function () {
        showArticles(input.value);
    };
}

window.onload = function () {
    logHeading();
    initTimeButton();
    initContactForm();
    initMediaControls();
    initArticlesFilter();
};
