function task6() {
    let articles = [
        {title: 'Азовские походы', text: 'Два похода 1695 и 1696 годов, в результате которых была взята турецкая крепость Азов.'},
        {title: 'Ботик Петра I', text: 'Небольшое парусное судно, которое называют дедушкой русского флота.'},
        {title: 'Великое посольство', text: 'Поездка Петра I по Европе в 1697–1698 годах: царь изучал кораблестроение и ремёсла.'},
        {title: 'Северная война', text: 'Война со Швецией 1700–1721 годов, закончившаяся Ништадтским миром.'},
        {title: 'Основание Санкт-Петербурга', text: 'Город заложен в 1703 году на берегу Невы, с 1712 года он стал столицей России.'},
        {title: 'Полтавская битва', text: 'Решающее сражение Северной войны, состоявшееся в 1709 году.'},
        {title: 'Петровские реформы', text: 'Преобразования в управлении, армии, образовании и быту, создание регулярной армии и Сената.'}
    ];
    let list = document.getElementById('articleList');
    let input = document.getElementById('filter');

    function show(filterText) {
        let html = '';
        for (let i = 0; i < articles.length; i++) {
            if (articles[i].title.toLowerCase().includes(filterText.toLowerCase())) {
                html += '<h3>' + articles[i].title + '</h3>';
                html += '<p>' + articles[i].text + '</p>';
            }
        }
        if (html == '') {
            html = '<p>Ничего не найдено</p>';
        }
        list.innerHTML = html;
    }

    show('');
    input.oninput = function () {
        show(input.value);
    };
}
