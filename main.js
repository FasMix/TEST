for (let i = 1; i <= 3; i++) {

    let name;

    while (true) {
        name = prompt(`Гость №${i}. Введите возраст или ключ:`);

        if (name === null || name === '') {
            alert('Вы ничего не ввели');
            console.log('Регистрация прервана.');
            break;
        } else if (name === 'Admin') {
            alert('Доступ разрешен! Вы являетесь Админом.');
            console.log('Вы вошли в систему от лица Админа.');
            break;
        } else if (+name >= 18) {
            alert('Доступ разрешен!');
            console.log('Вы вошли в систему от лица User.');
            break;
        } else if (!isNaN(name)) {
            let yearsLeft = 18 - Number(name);
            alert(`Доступ запрещен. Вам осталось ${yearsLeft} лет до 18 лет.`);
            console.log('Не допущен. Возвращайтесь, когда вам исполнится 18 лет.');
            break;
        } else {
            alert('Введите возраст числом или ключ Admin.');
        }
    }

}