function task1() {
    let obj = {a: 1, b: 2, c: 3};
    alert(obj['c']);
    alert(obj.c);
}

function task2() {
    let days = {
        1: 'Понедельник',
        2: 'Вторник',
        3: 'Среда',
        4: 'Четверг',
        5: 'Пятница',
        6: 'Суббота',
        7: 'Воскресенье'
    };
    let today = new Date().getDay();
    if (today == 0) {
        today = 7;
    }
    alert(days[today]);
}

function task3() {
    let arr = [];
    for (let i = 0; i < 20; i++) {
        arr.push(Math.floor(Math.random() * 100));
    }
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    alert(arr);
    alert('Среднее арифметическое: ' + sum / arr.length);
}

function task4() {
    let arr1 = ['a', 'b', 'c'];
    let arr2 = [1, 2, 3];
    let arr3 = arr1.concat(arr2);
    alert(arr3);
}

function task5() {
    let arr = ['a', 'b', 'c'];
    arr.push(1, 2, 3);
    alert(arr);
}

function task6() {
    let arr = [1, 2, 3];
    arr.reverse();
    alert(arr);
}

function task7() {
    let arr = [1, 2, 3];
    arr.unshift(4, 5, 6);
    alert(arr);
}

function task8() {
    let arr = ['js', 'css', 'jq'];
    alert(arr[0]);
    alert(arr[arr.length - 1]);
}

function task9() {
    let arr = [1, 2, 3, 4, 5];
    let newArr = arr.slice(3);
    alert(newArr);
}

function task10() {
    let arr = [1, 2, 3, 4, 5];
    arr.splice(3, 0, 'a', 'b', 'c');
    alert(arr);
}

function task11() {
    let arr = [3, 4, 1, 2, 7];
    arr.sort();
    alert(arr);
}

function task12() {
    let obj = {js: 'test', jq: 'hello', css: 'world'};
    let keys = Object.keys(obj);
    alert(keys);
}

function task13() {
    let arr = [];
    for (let i = 0; i < 10; i++) {
        arr.push(Math.floor(Math.random() * 21));
    }
    alert(arr);
    if (arr.includes(5)) {
        alert('да');
    } else {
        alert('нет');
    }
}

function task14() {
    let arr = [];
    for (let i = 0; i < 20; i++) {
        arr.push(Math.floor(Math.random() * 101) - 50);
    }
    let newArr = arr.filter(function (n) {
        return n > 0 && n < 10;
    });
    alert(arr);
    alert(newArr);
}

function task15() {
    let arr = [23, 34, 22, 9, 11];
    let newArr = arr.map(function (n) {
        return n * n;
    });
    alert(newArr);
}

function task16() {
    let person = {
        name: 'Иван',
        sayHello: function () {
            alert('Привет, меня зовут ' + this.name);
        }
    };
    person.sayHello();
}

function task17() {
    let list = [];
    for (let i = 0; i <= 20; i++) {
        list.push(i);
    }
    let obj = {
        numbers: list,
        check: function (n) {
            if (this.numbers.includes(n)) {
                return n;
            } else {
                alert('Числа ' + n + ' нет в массиве, добавляем');
                this.numbers.push(n);
            }
        }
    };
    alert(obj.check(5));
    obj.check(25);
    alert(obj.numbers);
}

function task18() {
    function Student(name, surname) {
        this.name = name;
        this.surname = surname;
        this.sayHello = function () {
            alert('Привет, меня зовут ' + this.name);
        };
    }
    let student1 = new Student('Иван', 'Петров');
    let student2 = new Student('Анна', 'Смирнова');
    student1.sayHello();
    student2.sayHello();
}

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
    showCode('code8', task8);
    showCode('code9', task9);
    showCode('code10', task10);
    showCode('code11', task11);
    showCode('code12', task12);
    showCode('code13', task13);
    showCode('code14', task14);
    showCode('code15', task15);
    showCode('code16', task16);
    showCode('code17', task17);
    showCode('code18', task18);

    document.getElementById('btn1').onclick = task1;
    document.getElementById('btn2').onclick = task2;
    document.getElementById('btn3').onclick = task3;
    document.getElementById('btn4').onclick = task4;
    document.getElementById('btn5').onclick = task5;
    document.getElementById('btn6').onclick = task6;
    document.getElementById('btn7').onclick = task7;
    document.getElementById('btn8').onclick = task8;
    document.getElementById('btn9').onclick = task9;
    document.getElementById('btn10').onclick = task10;
    document.getElementById('btn11').onclick = task11;
    document.getElementById('btn12').onclick = task12;
    document.getElementById('btn13').onclick = task13;
    document.getElementById('btn14').onclick = task14;
    document.getElementById('btn15').onclick = task15;
    document.getElementById('btn16').onclick = task16;
    document.getElementById('btn17').onclick = task17;
    document.getElementById('btn18').onclick = task18;
};
