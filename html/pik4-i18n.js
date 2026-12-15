// lang.json contains plain translation strings; never evaluate them as code or HTML.
(function () {
    'use strict';

    let dictionary = null;
    let language = (navigator.language || 'ja').split('-')[0];
    if (language !== 'ja' && language !== 'en') language = 'ja';

    function render() {
        if (!dictionary) return;
        document.querySelectorAll('[glot-model]').forEach(function (element) {
            const key = element.getAttribute('glot-model');
            if (!Object.prototype.hasOwnProperty.call(dictionary, key)) return;
            const entry = dictionary[key];
            if (!entry || typeof entry !== 'object') return;
            const text = Object.prototype.hasOwnProperty.call(entry, language)
                ? entry[language] : entry.ja;
            if (typeof text === 'string') element.textContent = text;
        });
        document.documentElement.lang = language;
    }

    ['ja', 'en'].forEach(function (locale) {
        const button = document.getElementById(locale);
        if (!button) return;
        button.addEventListener('click', function (event) {
            event.preventDefault();
            language = locale;
            render();
        });
    });

    fetch('lang.json').then(function (response) {
        if (!response.ok) throw new Error('Unable to load translations');
        return response.json();
    }).then(function (data) {
        dictionary = data;
        render();
    }).catch(function () {
        // Keep the original page text when the dictionary cannot be loaded.
        console.error('Unable to load translations');
    });
}());
