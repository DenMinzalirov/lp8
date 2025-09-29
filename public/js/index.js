// id
window.addEventListener('DOMContentLoaded', () => {

    const html = document.querySelector('html'),
        currLangDom = document.querySelector('.curr_lang'),
        langSwitcher = document.querySelector('.lang_switcher_outer'),
        langListItem = [...document.querySelectorAll('.lang_list_item')],
        userLangBrowser = navigator.language || navigator.userLanguage,
        languageParts = userLangBrowser.split('-'),
        userLang = languageParts[0],
        country = html.getAttribute('data-country');

    const listOfLang = ['en', 'pl', 'de', 'ru', 'fi', 'pt', 'cz', 'es', 'hu', 'fr', 'ph', 'vn', 'th', 'jp', 'dk', 'no', 'gr', 'lt', 'lv', 'ee', 'sk'];

    const countryToLang = {
        en: 'en',
        pl: 'pl',
        de: 'de',
        ru: 'ru',
        fi: 'fi',
        pt: 'pt',
        cs: 'cz',
        es: 'es',
        hu: 'hu',
        fr: 'fr',
        fil: 'ph',
        vi: 'vn',
        th: 'th',
        ja: 'jp',
        da: 'dk',
        nb: 'no',
        nn: 'no',
        no: 'no',
        el: 'gr',
        lt: 'lt',
        lv: 'lv',
        et: 'ee',
        sk: 'sk',
        default: 'en',
    };



    const data = {
        'en': {
            countWB: "450 €"
        },
        "by": {
            countWB: "450 €"
        },
        "am": {
            countWB: "450 €"
        },
        "ge": {
            countWB: "450 €"
        },
        "md": {
            countWB: "450 €"
        },
        "mn": {
            countWB: "450 €"
        },
        "tm": {
            countWB: "450 €"
        },
        "kg": {
            countWB: "450 €"
        },
        "tj": {
            countWB: "450 €"
        },
        "nz": {
            countWB: "450 €"
        },
        "ck": {
            countWB: "450 €"
        },
        "nu": {
            countWB: "450 €"
        },
        "pn": {
            countWB: "450 €"
        },
        "tk": {
            countWB: "450 €"
        },
        "dk": {
            countWB: "450 €"
        },
        "fo": {
            countWB: "450 €"
        },
        "gl": {
            countWB: "450 €"
        },
        "in": {
            countWB: "450 €"
        },
        "bt": {
            countWB: "450 €"
        },
        "np": {
            countWB: "450 €"
        },
        "ca": {
            countWB: "450 €"
        },
        "pm": {
            countWB: "450 €"
        },
        "no": {
            countWB: "450 €"
        },
        "sj": {
            countWB: "450 €"
        },
        "cl": {
            countWB: "450 €"
        },
        "pl": {
            countWB: "450 €"
        },
        "mx": {
            countWB: "450 €"
        },
        "co": {
            countWB: "450 €"
        },
        "ar": {
            countWB: "450 €"
        },
        "br": {
            countWB: "450 €"
        },
        "cz": {
            countWB: "450 €"
        },
        "hu": {
            countWB: "450 €"
        },
        "jp": {
            countWB: "450 €"
        },
        "kz": {
            countWB: "450 €"
        },
        "pe": {
            countWB: "450 €"
        },
        "ph": {
            countWB: "450 €"
        },
        "th": {
            countWB: "4500 €"
        },
        "vn": {
            countWB: "450 €"
        },
        "az": {
            countWB: "450 €"
        },
        default: {
            countWB: "450 €"
        }
    };


    /** automatically add values from max (wheel sectors, etc) **/
    const inputValue = data[country] ? data[country].countWB : data.default.countWB;
    const result = processValue(inputValue);

    function processValue(inputValue) {
        const [numbers, currencyIndex] = inputValue.match(/\d+(\s+\d+)*|\D+/g);
        if (numbers && currencyIndex) {
            const numericValue = numbers.replace(/ /g, '');
            return {
                fullBonus: numericValue + ' ' + currencyIndex,
                bonusHalf: Math.round(numericValue / 2) + currencyIndex,
                isoBonus: currencyIndex,
                currencyIndex
            };
        }
        return [];
    }

    function changeBonusContent(bonusWrapper, bonus) {
        let formattedNumber;
        bonusWrapper.forEach(item => {
            if (result[bonus].length > 4) {
                formattedNumber = result[bonus].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
            } else {
                formattedNumber = result[bonus];
            }
            item.textContent = formattedNumber;
            item.setAttribute('data-text', formattedNumber);
        });
    }

    const fullBonus = [...document.querySelectorAll('.bonus-full')];
    const halfBonus = [...document.querySelectorAll('.bonus-half')];
    const isoBonus = [...document.querySelectorAll('.bonus-iso')];

    changeBonusContent(fullBonus, 'fullBonus');
    changeBonusContent(halfBonus, 'bonusHalf');
    changeBonusContent(isoBonus, 'isoBonus');
    /** END of automatically add values from max (wheel sectors, etc) **/

    //add class curr_lang
    if (country) {
        Object.keys(data).forEach(item => {
            if (item === country) {
                html.classList.add(`curr_${country}`);
            }
        });
    }

    const dataCurrency = [
        "en", "by", "am", "ge", "md", "mn", "tm", "kg", "tj", "nz", "ck", "nu", "pn", "tk",
        "dk", "fo", "gl", "in", "bt", "np", "ca", "pm", "no", "sj", "cl", "pl", "mx",
        "co", "ar", "br", "cz", "hu", "jp", "kz", "pe", "ph", "th", "vn", "az"
    ];

    for (let i = 0; i < dataCurrency.length; i++) {
        if (country === dataCurrency[i]) {
            html.classList.add('curr_' + dataCurrency[i]);
        }
    }

    let lang = countryToLang[userLang] || countryToLang.default;

    listOfLang.forEach(item => {
        html.classList.remove(item);
        html.classList.add(lang);
        html.setAttribute('data-lang', lang);
    });

    const changeLanguage = item => {
        hidePreloader();

        const lang = item.getAttribute('data-lang');

        listOfLang.forEach(item => {
            html.classList.contains(item) && html.classList.remove(item);
        });

        html.classList.add(lang);

        html.setAttribute('data-lang', lang);

        langListItem.forEach(item => {
            item.classList.remove('curr');
        });
        item.classList.add('curr');

        currLangDom.innerHTML = item.innerHTML;
    };

    langListItem.forEach(item => {
        item.classList.remove('curr');
        item.addEventListener('click', () => {
            changeLanguage(item);
        });
    });

    const currLangItem = langListItem.find(
        item => item.getAttribute('data-lang') === lang
    );

    if (currLangItem) {
        currLangItem.classList.add('curr');
        currLangDom.innerHTML = currLangItem.innerHTML;
    } else {
        currLangDom.innerHTML = `<span>${countryToLang.default}</span>`;
    }

    langSwitcher.addEventListener('click', () => {
        langSwitcher.classList.toggle('act');
    });

    document.addEventListener('click', e => {
        !e.target.closest('.lang_switcher_outer') &&
        langSwitcher.classList.remove('act');
    });


    document.querySelector('#year').innerText = (new Date().getFullYear());

    const hidePreloader = () => {
        html.classList.remove('hide');
        setTimeout(function () {
            html.classList.add('hide');
        }, 1000);
    };

    hidePreloader();


    const wheelSpinner = document.querySelector('.wheel__spinner'),
        wheelButton = document.querySelectorAll('.wheel-btn'),
        gameWheel = document.querySelector('.game__wheel'),
        gameCards = document.querySelector('.game__cards'),
        popup = document.querySelector('.popup'),
        popupBtn = document.querySelector('.popup-btn'),
        popupWindow1 = document.querySelector('.popup__window_1'),
        popupWindow2 = document.querySelector('.popup__window_2');


    wheelButton.forEach(item => {
        item.addEventListener('click', () => {
            for (let i = 0; i < wheelButton.length; i++) {
                wheelButton[i].disabled = true;
                wheelButton[i].classList.add('disabled');
            }
            wheelSpinner.classList.add('wheel__spinner_animated_1');
            wheelSpinner.classList.remove('wheel__spinner_animated');
            setTimeout(function () {
                popup.classList.add('popup__show');
                popupWindow1.classList.add('popup__window_show');
                localStorage.status_3468_2 = 'wheel';
            }, 4000);
        })

    });

    popupBtn.addEventListener('click', () => {
        popup.classList.remove('popup__show');
        popupWindow1.classList.remove('popup__window_show');
        gameWheel.classList.add('content__hidden');
        gameCards.classList.remove('content__hidden');
        localStorage.status_3468_2 = 'cards';
    })

    let counter = 0;

    const gif1 = new SuperGif({
        gif: document
            .querySelector('.card_1')
            .getElementsByClassName('card__action')[0],
        progressbar_height: 0,
        on_end: function () {
            gif1.pause();
        },
    });

    const gif2 = new SuperGif({
        gif: document
            .querySelector('.card_2')
            .getElementsByClassName('card__action')[0],
        progressbar_height: 0,
        on_end: function () {
            gif2.pause();
        },
    });

    const gif3 = new SuperGif({
        gif: document
            .querySelector('.card_3')
            .getElementsByClassName('card__action')[0],
        progressbar_height: 0,
        on_end: function () {
            gif3.pause();
        },
    });

    gif1.load();
    gif2.load();
    gif3.load();

    const startGifPlay = {
        1: gif1.play,
        2: gif2.play,
        3: gif3.play,
    };

    const cards = document.querySelectorAll('.card');

    let index = 0;

    let interval = setInterval(function () {
        cards[index].classList.remove('card__effects');
        index = (index + 1) % cards.length;
        cards[index].classList.add('card__effects');
    }, 1000);

    cards.forEach((item, i) => {

        item.addEventListener('click', () => {
            const cardItem = item.getAttribute('data-attr');
            const cardIndex = cardItem.split('_')[1];

            if (counter === 0) {
                item.classList.add('card__animation');

                startGifPlay[cardIndex]();

                localStorage.card_win1_3468_2 = cardItem;
                localStorage.status_3468_2 = 'cards__active';
                counter++;
                for (let j = 0; j < cards.length; j++) {
                    if (j !== i) {
                        cards[j].classList.add('card__disabled');
                        setTimeout(function () {
                            cards[j].classList.remove('card__disabled');
                        }, 1100);
                    }
                }
            } else if (counter === 1) {
                item.classList.add('card__animation');
                startGifPlay[cardIndex]();
                counter = 2;
                localStorage.card_win2_3468_2 = cardItem;
                localStorage.status_3468_2 = 'final';
                for (let j = 0; j < cards.length; j++) {
                    if (j !== i) {
                        cards[j].classList.add('card__disabled');
                    }
                }

                setTimeout(function () {
                    popup.classList.add('popup__show');
                    popupWindow2.classList.add('popup__window_show');
                }, 2000);
                clearInterval(interval);
                for (let j = 0; j < cards.length; j++) {
                    cards[j].classList.remove('card__effects')
                }
            }
        });
    });

    if (localStorage.status_3468_2) {
        if (localStorage.status_3468_2 === 'wheel') {
            for (let i = 0; i < wheelButton.length; i++) {
                wheelButton[i].disabled = true;
                wheelButton[i].classList.add('disabled');
            }
            wheelSpinner.classList.remove('wheel__spinner_animated');
            wheelSpinner.style.transform = 'rotate(810deg)'
            popup.classList.add('popup__show');
            popupWindow1.classList.add('popup__window_show');
        } else if (localStorage.status_3468_2 === 'cards') {
            popup.classList.add('popup__show');
            popupWindow1.classList.add('popup__window_show');
            gameWheel.classList.add('content__hidden');
            gameCards.classList.remove('content__hidden');
        } else if (localStorage.status_3468_2 === 'cards__active') {
            gameWheel.classList.add('content__hidden');
            gameCards.classList.remove('content__hidden');
        } else if (localStorage.status_3468_2 === 'final') {
            gameWheel.classList.add('content__hidden');
            gameCards.classList.remove('content__hidden');
            popup.classList.add('popup__show');
            clearInterval(interval);
            for (let j = 0; j < cards.length; j++) {
                cards[j].classList.remove('card__effects')
            }
            popupWindow2.classList.add('popup__window_show');
        }
        for (let i = 0; i < cards.length; i++) {
            if (localStorage.card_win1_3468_2 === cards[i].getAttribute('data-attr')) {
                cards[i].classList.add('card__final');
                counter = 1;
            }
            if (localStorage.card_win2_3468_2 === cards[i].getAttribute('data-attr')) {
                cards[i].classList.add('card__final');
                counter = 2;
                for (let j = 0; j < cards.length; j++) {
                    cards[j].classList.add('card__disabled');
                }
            }
        }
    }

});
