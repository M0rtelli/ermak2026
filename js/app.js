/* ============================================================
   МУЗЕЙ НАШИХ ВОСПОМИНАНИЙ
   ------------------------------------------------------------
   Типы загадок:
     - текстовая (по умолчанию): { question, image?, answers, successText? }
     - мелодия: { type: 'melody', question, audio, poster, answers,
                  trackName?, successOffset?, successPlayDuration?, successText? }
   ============================================================ */

(function () {
    'use strict';

    // ================= CONFIG =================
    const CONFIG = {
        friendName: "Артём",

        startTitle: "Музей воспоминаний",
        startIntro: "Привет, {name}!<br>Три зала - в каждом свои вопросы. Пройди их все и собери свой сертификат.<br><br>p.s. по лесу ходить не будем ночью :(",
        startButton: "Войти в музей",

        certificate: {
            promocodeLabel: "Сертификат",
            promocode: "ENKVQDKHPZJ",
            message: "Вот и всё! С днём рождения, чувачок.",
            shopUrl: "https://21vek.by",
            shopButton: "Перейти в магазин"
        },

        halls: [
            {
                title: "Зал I. Воспоминания",
                intro: "С чего всё начиналось.",
                successText: "+1 вопрос у тебя в кармане.",
                riddles: [
                    { question: "Как меня зовут? (ФИО)", answers: ["Землянский Никита Валерьевич"] },
                    { question: "Где мы познакомились?", answers: ["в лагере", "в мечте", "мечта", "лагерь"] },
                    { question: "На чём ТЫ ехал на нашу первую рыбалку?", answers: ["самокат", "самокате", "на самокате"] },
                    { question: "6 и 7 слово в пункте 3.4 моего тебе письма", answers: ["день рождения"] }
                ]
            },
            {
                title: "Зал II. Приключения",
                intro: "То, что мы точно не забудем.",
                successText: "Ещё один вопрос.",
                riddles: [
                    {
                        question: "Что здесь изображено / что скрывается за стикером?",
                        image: 'img/riddle-1-before.jpg',        // изначальное фото — в вопросе
                        answers: ['черный зуб', 'маршмэллоу', 'маршмэлло', 'маршмэло', 'маршмэлоу'],
                        successImage: 'img/riddle-1-after.jpg',  // новое фото — на экране успеха
                        successImageCaption: 'А вот что было дальше.', // опционально
                        successText: 'Точно!'       // опционально
                    },
                    {
                        question: "Что мы делаем на этом кадре?",
                        image: 'img/riddle-2-before.jpg',        // изначальное фото — в вопросе
                        answers: ['перегоняем сценника', "перегоняем авто", "перепарковываем сценник", "перегоняем сценик", "перепарковываем сценик", "прячем машину", "прячем сценник", "перегоняем федора"],
                        successImage: 'img/riddle-2-before.jpg',  // новое фото — на экране успеха

                        successVideo: 'video/riddle-2-after.mp4',

                        // Необязательно:
                        successVideoAutoplay: true,   // по умолчанию true
                        successVideoLoop: false,      // по умолчанию false
                        successVideoMuted: true,      // по умолчанию true — иначе iOS не запустит автоплей

                        successImageCaption: 'А вот что было дальше.', // опционально
                        successText: 'Точно! Перегоняем Фёдора :)'       // опционально
                    },
                    {
                        question: "Что мы пытаемся сделать на этом кадре?",
                        image: 'img/riddle-3-before.jpg',        // изначальное фото — в вопросе
                        answers: ['растопить баню'],
                        successVideo: 'video/riddle-3-after.mp4',

                        // Необязательно:
                        successVideoAutoplay: true,   // по умолчанию true
                        successVideoLoop: false,      // по умолчанию false
                        successVideoMuted: true,      // по умолчанию true — иначе iOS не запустит автоплей

                        successImageCaption: 'А вот что было дальше.', // опционально
                        successText: 'Точно! Так и не получилось.'       // опционально
                        
                    },
                    {
                        question: "Какую песню ты поешь в этом видео? (точное название песни)",
                        image: 'img/riddle-4-before.jpg',        // изначальное фото — в вопросе
                        answers: ['Alors On Danse'],
                        successVideo: 'video/riddle-4-after.mp4',

                        // Необязательно:
                        successVideoAutoplay: true,   // по умолчанию true
                        successVideoLoop: false,      // по умолчанию false
                        successVideoMuted: true,      // по умолчанию true — иначе iOS не запустит автоплей
                        successImageCaption: 'А вот что было дальше.', // опционально
                        successText: 'Alors on danse\nAlors on danse\nAlors on danse'       // опционально
                    }
                ]
            },
            {
                title: "Зал III. Музыка",
                intro: "Осталось угадать трек.",
                successText: "Почти победа!",
                riddles: [
                    {
                        type: 'melody',
                        question: 'Что это за трек?',
                        audio: 'audio/Crystal Castles - Kerosene.mp3',
                        poster: 'img/poster-1.jpg',
                        answers: ['Kerosene', 'Crystal Castles - Kerosene', 'Crystal Castles Kerosene'],
                        trackName: 'Crystal Castles - Kerosene',
                        // С какой секунды играть отрывок при правильном ответе.
                        // Например, 42.5 — начнёт с 42,5-й секунды.
                        // Если поставить null — возьмётся середина трека.
                        successFromSeconds: 46,

                        // Сколько секунд играть на финале (по умолчанию 5).
                        successPlayDuration: 5
                    },
                    {
                        type: 'melody',
                        question: 'Что это за трек?',
                        audio: 'audio/Xxxtentacion - HOPE.mp3',
                        poster: 'img/poster-2.jpg',
                        answers: ['HOPE', 'xxxtentacion'],
                        trackName: 'XXXTENTACION - HOPE',
                        // С какой секунды играть отрывок при правильном ответе.
                        // Например, 42.5 — начнёт с 42,5-й секунды.
                        // Если поставить null — возьмётся середина трека.
                        successFromSeconds: 25.5,

                        // Сколько секунд играть на финале (по умолчанию 5).
                        successPlayDuration: 5
                    },
                    {
                        type: 'melody',
                        question: 'Что это за трек?',
                        audio: 'audio/N1nt3nd0 - BYE BYE.mp3',
                        poster: 'img/poster-3.jpg',
                        answers: ['BYE BYE', 'nintendo bye bye', 'n1nt3nd0', 'nintendo - bye bye', 'n1nt3nd0 - bye bye'],
                        trackName: 'Название трека',
                        // С какой секунды играть отрывок при правильном ответе.
                        // Например, 42.5 — начнёт с 42,5-й секунды.
                        // Если поставить null — возьмётся середина трека.
                        successFromSeconds: 48,

                        // Сколько секунд играть на финале (по умолчанию 5).
                        successPlayDuration: 10
                    },
                    {
                        type: 'melody',
                        question: 'Что это за трек?',
                        audio: 'audio/Сектор Газа - Туман.mp3',
                        poster: 'img/poster-4.jpg',
                        answers: ['Сектор Газа - Туман', 'туман'],
                        trackName: 'Сектор Газа - Туман',
                        // С какой секунды играть отрывок при правильном ответе.
                        // Например, 42.5 — начнёт с 42,5-й секунды.
                        // Если поставить null — возьмётся середина трека.
                        successFromSeconds: 42,

                        // Сколько секунд играть на финале (по умолчанию 5).
                        successPlayDuration: 10
                    }
                ]
            }
        ]
    };

    // ================= STATE =================
    const STORAGE_KEY = 'museum_progress_v1';
    const ASK_FRIEND_LIMIT = 3;

    function defaultState() {
        return {
            screen: 'start',
            currentHall: 0,
            solved: CONFIG.halls.map(() => []),
            askFriendUsed: 0,
            melodyStages: {} // { '2-0': 1|2|3 }
        };
    }

    let state = loadState();
    let justSolved = null;

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaultState();
            const parsed = JSON.parse(raw);
            const merged = defaultState();

            if (['start', 'hall', 'final'].includes(parsed.screen)) merged.screen = parsed.screen;
            if (Number.isInteger(parsed.currentHall) &&
                parsed.currentHall >= 0 && parsed.currentHall < CONFIG.halls.length) {
                merged.currentHall = parsed.currentHall;
            }
            if (Array.isArray(parsed.solved)) {
                merged.solved = CONFIG.halls.map((hall, i) => {
                    const arr = parsed.solved[i];
                    if (!Array.isArray(arr)) return [];
                    return arr.filter(n => Number.isInteger(n) && n >= 0 && n < hall.riddles.length);
                });
            }
            if (Number.isInteger(parsed.askFriendUsed)) {
                merged.askFriendUsed = Math.max(0, Math.min(ASK_FRIEND_LIMIT, parsed.askFriendUsed));
            }
            if (parsed.melodyStages && typeof parsed.melodyStages === 'object') {
                for (const [k, v] of Object.entries(parsed.melodyStages)) {
                    if (typeof k === 'string' && Number.isInteger(v) && v >= 1 && v <= 3) {
                        merged.melodyStages[k] = v;
                    }
                }
            }
            return merged;
        } catch (e) { return defaultState(); }
    }

    function saveState() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { }
    }

    // ================= HELPERS =================
    function normalize(s) {
        return String(s || '').trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
    }
    function withName(str) { return String(str || '').replace(/\{name\}/g, CONFIG.friendName); }
    function escapeHtml(str) {
        return String(str == null ? '' : str).replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }
    function isRiddleSolved(hallIdx, rIdx) { return state.solved[hallIdx].includes(rIdx); }
    function isHallSolved(hallIdx) {
        return CONFIG.halls[hallIdx].riddles.every((_, i) => isRiddleSolved(hallIdx, i));
    }
    function hallsCompleted() {
        return CONFIG.halls.filter((_, i) => isHallSolved(i)).length;
    }
    function currentRiddleIndex(hallIdx) {
        const riddles = CONFIG.halls[hallIdx].riddles;
        for (let i = 0; i < riddles.length; i++) if (!isRiddleSolved(hallIdx, i)) return i;
        return -1;
    }
    function stageKey(hallIdx, rIdx) { return `${hallIdx}-${rIdx}`; }
    function getStage(hallIdx, rIdx) { return state.melodyStages[stageKey(hallIdx, rIdx)] || 1; }

    // ================= AUDIO =================
    let currentAudio = null;
    let currentStopTimer = null;

    function stopAllAudio() {
        if (currentAudio) { try { currentAudio.pause(); } catch (e) { } currentAudio = null; }
        clearTimeout(currentStopTimer);
        document.querySelectorAll('video.success-video').forEach(v => {
            try { v.pause(); } catch (e) { }
        });
        document.querySelectorAll('.is-playing').forEach(el => el.classList.remove('is-playing'));
    }

    function playSegment(src, offset, duration, btnEl) {
        stopAllAudio();
        const audio = new Audio();
        audio.src = src;
        audio.preload = 'auto';
        currentAudio = audio;

        const start = () => {
            try { audio.currentTime = offset || 0; } catch (e) { }
            audio.play().catch(e => console.warn('play failed:', e));
            if (btnEl) btnEl.classList.add('is-playing');
            currentStopTimer = setTimeout(() => {
                try { audio.pause(); } catch (e) { }
                if (btnEl) btnEl.classList.remove('is-playing');
            }, duration * 1000);
        };

        if (audio.readyState >= 1) start();
        else audio.addEventListener('loadedmetadata', start, { once: true });
    }

    function playSuccessSegment(src, fromSeconds, duration) {
        stopAllAudio();
        const audio = new Audio();
        audio.src = src;
        audio.preload = 'auto';
        currentAudio = audio;

        const start = () => {
            const pos = (fromSeconds !== null && fromSeconds !== undefined)
                ? fromSeconds
                : (audio.duration || 0) / 2;
            try { audio.currentTime = pos; } catch (e) { }
            audio.play().catch(e => console.warn('play failed:', e));
            currentStopTimer = setTimeout(() => { try { audio.pause(); } catch (e) { } }, duration * 1000);
        };

        if (audio.readyState >= 1) start();
        else audio.addEventListener('loadedmetadata', start, { once: true });
    }

    // ================= RENDER =================
    const app = document.getElementById('app');

    function render() {
        if (state.screen === 'start') app.innerHTML = renderStart();
        else if (state.screen === 'hall') app.innerHTML = renderHall();
        else app.innerHTML = renderFinal();

        // Пост-рендер-хук для мелодии на экране успеха
        if (state.screen === 'hall' && justSolved) {
            const riddle = CONFIG.halls[justSolved.hall].riddles[justSolved.riddle];
            if (riddle && riddle.type === 'melody') {
                const dur = riddle.successPlayDuration || 5;
                playSuccessSegment(riddle.audio, riddle.successFromSeconds, dur);
                setTimeout(() => {
                    const btn = document.getElementById('melody-continue');
                    if (btn) { btn.classList.remove('is-hidden'); btn.classList.add('is-revealing'); }
                }, dur * 1000 + 250);
            }
        }

        window.scrollTo(0, 0);
    }

    function renderStart() {
        return `
      <div class="screen screen--start">
        <div>
          <div class="museum-icon" aria-hidden="true">🏛️</div>
          <h1>${escapeHtml(CONFIG.startTitle)}</h1>
          <p class="greeting">${withName(CONFIG.startIntro)}</p>
        </div>
        <button class="btn btn--primary" data-action="start">
          ${escapeHtml(CONFIG.startButton)}
        </button>
      </div>`;
    }

    function renderProgress() {
        const done = hallsCompleted();
        const total = CONFIG.halls.length;
        const pct = Math.round((done / total) * 100);
        const label = `Зал ${Math.min(state.currentHall + 1, total)} из ${total}`;
        return `
      <div class="progress">
        <span class="progress__label">${label}</span>
        <div class="progress__bar"><span style="width:${pct}%"></span></div>
      </div>`;
    }

    function renderHall() {
        if (state.currentHall >= CONFIG.halls.length) state.currentHall = 0;
        const hallIdx = state.currentHall;
        const hall = CONFIG.halls[hallIdx];

        // Экран успеха
        if (justSolved && justSolved.hall === hallIdx) {
            const riddle = hall.riddles[justSolved.riddle] || {};
            if (riddle.type === 'melody') return renderMelodySuccess(hallIdx, justSolved.riddle, riddle);
            return renderTextSuccess(riddle, hall);
        }

        // Зал пройден
        if (isHallSolved(hallIdx)) return renderHallComplete(hallIdx);

        // Текущая загадка
        const rIdx = currentRiddleIndex(hallIdx);
        const riddle = hall.riddles[rIdx];
        const askLeft = ASK_FRIEND_LIMIT - state.askFriendUsed;
        const askDisabled = askLeft <= 0 ? 'disabled' : '';
        const askLabel = askLeft > 0
            ? `Спросить друга (${askLeft} из ${ASK_FRIEND_LIMIT})`
            : 'Попытки спросить друга закончились';

        const riddleContent = riddle.type === 'melody'
            ? renderMelodyRiddle(hallIdx, rIdx, riddle)
            : renderTextRiddle(rIdx, riddle);

        return `
      <div class="screen screen--hall">
        <header class="hall-header">
          ${renderProgress()}
          <h2>${escapeHtml(hall.title)}</h2>
          ${hall.intro ? `<p class="hall-intro">${withName(hall.intro)}</p>` : ''}
        </header>

        <div class="card">
          ${hall.riddles.length > 1
                ? `<div class="riddle__counter">Загадка ${rIdx + 1} из ${hall.riddles.length}</div>`
                : ''}
          ${riddleContent}

          <form data-form="riddle" data-riddle="${rIdx}" novalidate>
            <input class="input" type="text" name="answer"
                   placeholder="${riddle.type === 'melody' ? 'Название трека' : 'Твой ответ'}"
                   autocomplete="off" autocapitalize="off" autocorrect="off"
                   spellcheck="false" inputmode="text" enterkeyhint="done">
            <div class="error" role="alert"></div>
            <button class="btn btn--primary" type="submit">Проверить</button>
          </form>

          <button class="btn btn--ghost" data-action="ask-friend" ${askDisabled}>
            ${askLabel}
          </button>
        </div>
      </div>`;
    }

    function renderTextRiddle(rIdx, riddle) {
        return `
      ${riddle.image ? `<img class="riddle__image" src="${escapeHtml(riddle.image)}" alt="">` : ''}
      <p class="riddle__question">${withName(riddle.question)}</p>`;
    }

    function renderMelodyRiddle(hallIdx, rIdx, riddle) {
        const stage = getStage(hallIdx, rIdx);
        return `
      <p class="riddle__question">${withName(riddle.question)}</p>
      <div class="melody-controls">
        <div class="melody-controls__label">Послушать отрывок</div>
        <button class="btn melody-btn" data-action="play-melody"
                data-stage="1" data-seconds="1">
          <span class="melody-btn__icon">▶</span>1 секунда
        </button>
        <button class="btn melody-btn" data-action="play-melody"
                data-stage="2" data-seconds="3"
                ${stage < 2 ? 'style="display:none"' : ''}>
          <span class="melody-btn__icon">▶</span>+2 секунды <small>(всего 3)</small>
        </button>
        <button class="btn melody-btn" data-action="play-melody"
                data-stage="3" data-seconds="5"
                ${stage < 3 ? 'style="display:none"' : ''}>
          <span class="melody-btn__icon">▶</span>+2 секунды <small>(всего 5)</small>
        </button>
      </div>`;
    }

    function renderTextSuccess(riddle, hall) {
        const caption = riddle.successImageCaption;
        const text = riddle.successText || hall.successText || 'Ты на шаг ближе.';

        let media = '';
        if (riddle.successVideo) {
            const autoplay = riddle.successVideoAutoplay !== false; // default true
            const loop = riddle.successVideoLoop === true;      // default false
            const muted = riddle.successVideoMuted !== false;    // default true
            media = `
      <video class="success-video"
             src="${escapeHtml(riddle.successVideo)}"
             ${riddle.successVideoPoster ? `poster="${escapeHtml(riddle.successVideoPoster)}"` : ''}
             controls playsinline preload="metadata"
             ${autoplay ? 'autoplay' : ''}
             ${loop ? 'loop' : ''}
             ${muted ? 'muted' : ''}></video>`;
        } else if (riddle.successImage) {
            media = `<img class="success-image" src="${escapeHtml(riddle.successImage)}" alt="">`;
        }

        return `
    <div class="screen screen--success">
      <div class="success-card">
        <div class="success-icon" aria-hidden="true">✓</div>
        <h2>Верно!</h2>
        ${media}
        ${caption ? `<p class="success-image-caption">${withName(caption)}</p>` : ''}
        <p>${withName(text)}</p>
      </div>
      <button class="btn btn--primary" data-action="continue">Далее</button>
    </div>`;
    }

    function renderMelodySuccess(hallIdx, rIdx, riddle) {
        const name = riddle.trackName || (riddle.answers && riddle.answers[0]) || '';
        return `
      <div class="screen screen--success">
        <div class="melody-success">
          <div class="success-icon" aria-hidden="true">✓</div>
          <h2>Угадал!</h2>
          ${riddle.poster
                ? `<img class="melody-poster" src="${escapeHtml(riddle.poster)}" alt="Обложка трека">`
                : ''}
          <div>
            <div class="melody-reveal-label">Это был трек</div>
            <div class="melody-track-name">${escapeHtml(name)}</div>
          </div>
          <button class="btn btn--ghost" data-action="replay-success">
            ▶ Послушать ещё раз
          </button>
        </div>
        <button class="btn btn--primary is-hidden" data-action="continue" id="melody-continue">
          Далее
        </button>
      </div>`;
    }

    function renderHallComplete(hallIdx) {
        const isLast = hallIdx === CONFIG.halls.length - 1;
        const action = isLast ? 'to-final' : 'next-hall';
        const label = isLast ? 'Собрать сертификат' : 'В следующий зал';
        return `
      <div class="screen screen--hall-complete">
        <header class="hall-header">
          ${renderProgress()}
          <h2>${escapeHtml(CONFIG.halls[hallIdx].title)}</h2>
        </header>
        <div class="card">
          <div class="fragment-label">Зал пройден</div>
          <p class="fragment-text">Ты получил фрагмент сертификата:</p>
          <div class="puzzle">
            <img class="cert-strip" src="img/cert-${hallIdx + 1}.png" alt="Фрагмент ${hallIdx + 1}">
          </div>
        </div>
        <button class="btn btn--primary" data-action="${action}">${label}</button>
      </div>`;
    }

    function renderFinal() {
        return `
      <div class="screen screen--final">
        <header>
          <div class="museum-icon" aria-hidden="true">🎉</div>
          <h1>Сертификат собран</h1>
          <p class="greeting">Все три фрагмента на месте.</p>
        </header>
        <div class="puzzle puzzle--full">
          <img class="cert-strip" src="img/cert-1.png" alt="">
          <img class="cert-strip" src="img/cert-2.png" alt="">
          <img class="cert-strip" src="img/cert-3.png" alt="">
        </div>
        <div class="promo">
          <div class="promo__label">${escapeHtml(CONFIG.certificate.promocodeLabel)}</div>
          <div class="promo__code" data-action="copy">
            ${escapeHtml(CONFIG.certificate.promocode)}
          </div>
        </div>
        <p class="final-message">${withName(CONFIG.certificate.message)}</p>
        <a class="btn btn--primary" href="${escapeHtml(CONFIG.certificate.shopUrl)}"
           target="_blank" rel="noopener">
          ${escapeHtml(CONFIG.certificate.shopButton)}
        </a>
        <button class="btn btn--ghost" data-action="reset">Пройти заново</button>
      </div>`;
    }

    // ================= EVENTS =================
    app.addEventListener('click', function (e) {
        const target = e.target.closest('[data-action]');
        if (!target) return;
        const action = target.dataset.action;

        switch (action) {
            case 'start':
                stopAllAudio();
                state.screen = 'hall';
                state.currentHall = 0;
                saveState();
                render();
                break;

            case 'continue':
                stopAllAudio();
                justSolved = null;
                render();
                break;

            case 'next-hall':
                stopAllAudio();
                if (state.currentHall < CONFIG.halls.length - 1) {
                    state.currentHall++;
                    saveState();
                    render();
                }
                break;

            case 'to-final':
                stopAllAudio();
                state.screen = 'final';
                saveState();
                render();
                break;

            case 'ask-friend':
                if (state.askFriendUsed >= ASK_FRIEND_LIMIT) return;
                state.askFriendUsed++;
                saveState();
                render();
                showToast(`Осталось попыток спросить друга: ${ASK_FRIEND_LIMIT - state.askFriendUsed}`);
                break;

            case 'reset':
                if (!confirm('Сбросить прогресс и начать заново?')) return;
                stopAllAudio();
                state = defaultState();
                justSolved = null;
                saveState();
                render();
                break;

            case 'copy':
                copyToClipboard(CONFIG.certificate.promocode);
                break;

            case 'play-melody': {
                if (state.screen !== 'hall') return;
                const form = document.querySelector('form[data-form="riddle"]');
                if (!form) return;
                const hallIdx = state.currentHall;
                const rIdx = parseInt(form.dataset.riddle, 10);
                const riddle = CONFIG.halls[hallIdx].riddles[rIdx];
                if (!riddle || riddle.type !== 'melody') return;

                const seconds = parseFloat(target.dataset.seconds);
                const btnStage = parseInt(target.dataset.stage, 10);
                playSegment(riddle.audio, 0, seconds, target);

                // Прогресс кнопок
                const key = stageKey(hallIdx, rIdx);
                const currentMax = state.melodyStages[key] || 1;
                if (btnStage + 1 > currentMax) {
                    state.melodyStages[key] = Math.min(3, btnStage + 1);
                    saveState();
                }
                const nextBtn = document.querySelector(
                    `[data-action="play-melody"][data-stage="${btnStage + 1}"]`
                );
                if (nextBtn) nextBtn.style.display = '';
                break;
            }

            case 'replay-success': {
                if (!justSolved) return;
                const riddle = CONFIG.halls[justSolved.hall].riddles[justSolved.riddle];
                if (riddle && riddle.type === 'melody') {
                    playSuccessSegment(riddle.audio, riddle.successFromSeconds, riddle.successPlayDuration || 5);
                }
                break;
            }
        }
    });

    app.addEventListener('submit', function (e) {
        const form = e.target.closest('form[data-form="riddle"]');
        if (!form) return;
        e.preventDefault();

        const hallIdx = state.currentHall;
        const rIdx = parseInt(form.dataset.riddle, 10);
        const riddle = CONFIG.halls[hallIdx].riddles[rIdx];
        const input = form.querySelector('input');
        const errorEl = form.querySelector('.error');
        const value = normalize(input.value);

        if (!value) { errorEl.textContent = 'Введи ответ.'; return; }

        const ok = (riddle.answers || []).some(a => normalize(a) === value);

        if (ok) {
            stopAllAudio();
            if (!isRiddleSolved(hallIdx, rIdx)) state.solved[hallIdx].push(rIdx);
            saveState();
            justSolved = { hall: hallIdx, riddle: rIdx };
            render();
        } else {
            errorEl.textContent = 'Не совсем. Попробуй ещё раз.';
            input.classList.remove('shake');
            void input.offsetWidth;
            input.classList.add('shake');
            input.select();
        }
    });

    // ================= UTILS =================
    let toastEl = null;
    let toastTimer = null;

    function showToast(text) {
        if (!toastEl) {
            toastEl = document.createElement('div');
            toastEl.id = 'toast';
            document.body.appendChild(toastEl);
        }
        toastEl.textContent = text;
        toastEl.classList.add('toast--visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('toast--visible'), 2800);
    }

    function copyToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(
                () => showToast('Сертификат скопирован'),
                () => fallbackCopy(text)
            );
        } else fallbackCopy(text);
    }

    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('Сертификат скопирован'); }
        catch (e) { showToast('Не удалось скопировать. Выдели вручную.'); }
        document.body.removeChild(ta);
    }

    // ================= INIT =================
    render();
})();