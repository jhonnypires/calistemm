const state = {
    currentStep: 0,
    answers: {},
    totalSteps: 10,
    rulerValue: 180, // Default for height ruler
    isVSLRedirecting: false,
    lastRenderedStep: -1
};

const VSL_URL = 'vsl.html'; // Points to the internal VSL page

const quizData = [
    {
        type: 'landing',
        badge: 'RECLUTAMIENTO ABIERTO',
        title: 'CONSIGUE UN FÍSICO MARCADO EN SOLO 21 DÍAS CON EL<br><span class="accent-text">DESAFÍO DE CALISTENIA<br>MILITAR</span><br>SIN SALIR DE CASA.',
        subtitle: 'Este programa está diseñado para adaptarse a tu nivel de condición física e idade atual.',
        prompt: 'Selecciona tu edad para comenzar',
        autoAdvance: true,
        options: [
            { label: 'Edad: 18 - 29', value: '18-29', img: 'https://i.ibb.co/gbzpy93S/imgi-1-18-29.webp' },
            { label: 'Edad: 30 - 39', value: '30-39', img: 'https://i.ibb.co/Rkbn7zLf/imgi-2-30-39.webp' },
            { label: 'Edad: 40 - 49', value: '40-49', img: 'https://i.ibb.co/5gpDyT7y/imgi-3-40-49.webp' },
            { label: 'Edad: 50+', value: '50+', img: 'https://i.ibb.co/JjMhQSY4/imgi-4-50.webp' }
        ]
    },
    {
        type: 'intro',
        label: 'CUESTIONARIO',
        progress: 10,
        question: '¿CUÁL ES TU OBJETIVO PRINCIPAL?',
        title: 'TU <span class="accent-text">OBJETIVO</span>',
        subtitle: 'Personalizaremos tu entrenamiento según lo que busques lograr.',
        autoAdvance: true,
        options: [
            { label: 'Perder peso', value: 'weight_loss', img: 'https://i.ibb.co/ccM6QJtN/imgi-1-perder-1.jpg' },
            { label: 'Ganar músculo', value: 'muscle_gain', img: 'https://i.ibb.co/B5dt5QxB/imgi-2-ganar-1.jpg' },
            { label: 'Perder grasa y ganar músculo', value: 'recompo', img: 'https://i.ibb.co/0jNWCdzm/imgi-3-ganareperder-2.jpg' },
            { label: 'Mejorar condición física', value: 'fitness', img: 'https://i.ibb.co/nMhMD6Lj/imgi-4-mejorar-2.jpg' }
        ]
    },
    {
        type: 'body-grid',
        label: 'CUESTIONARIO',
        progress: 20,
        question: '¿CUÁL ES TU BIOTIPO ACTUAL?',
        title: 'TU <span class="accent-text">BIOTIPO</span>',
        subtitle: 'Identifica tu estructura física para el protocolo.',
        autoAdvance: true,
        options: [
            { label: 'Delgado', value: 'ectomorph', img: 'https://i.ibb.co/j9J2h0pB/imgi-1-slim.webp' },
            { label: 'Atlético', value: 'mesomorph', img: 'https://i.ibb.co/LhRYB8Kg/imgi-2-athletic.webp' },
            { label: 'Marcado', value: 'lean', img: 'https://i.ibb.co/NddJJpgX/imgi-3-definied.webp' },
            { label: 'Fuerte', value: 'heavy', img: 'https://i.ibb.co/k20GWcwX/imgi-4-fuerte.webp' }
        ]
    },
    {
        type: 'multi-neon',
        label: 'CUESTIONARIO',
        progress: 30,
        question: '¿QUÉ ÁREAS QUIERES ENFATIZAR?',
        title: 'ZONAS DE <span class="accent-text">ENFOQUE</span>',
        subtitle: 'Selecciona todas las que apliquen.',
        options: [
            { label: 'Pectorales', value: 'chest', icon: 'https://i.ibb.co/WpW7ZYzJ/imgi-1-chest.webp' },
            { label: 'Brazos', value: 'arms', icon: 'https://i.ibb.co/B5dt5QxB/imgi-2-ganar-1.jpg' },
            { label: 'Abdomen', value: 'abs', icon: 'https://i.ibb.co/XrT6dZ1p/imgi-3-abdomen.webp' },
            { label: 'Piernas', value: 'legs', icon: 'https://i.ibb.co/qFFnSgJp/imgi-4-piernas.webp' }
        ],
        hasContinue: true
    },
    {
        type: 'list',
        label: 'CUESTIONARIO',
        question: 'PREGUNTA 05',
        progress: 56,
        title: '¿Cuántas veces por semana te gustaría entrenar?',
        autoAdvance: true,
        options: [
            { label: '1-2 veces', value: '1-2', icon: '🗓️' },
            { label: '3-4 veces', value: '3-4', icon: '💪' },
            { label: '5 o más veces', value: '5+', icon: '🔥' }
        ]
    },
    {
        type: 'results',
        label: 'RESULTADOS VERIFICADOS',
        title: 'ESTO VA A PASARTE A TI',
        subtitle: 'Transformaciones reales en <span class="accent-text">21 Días</span> siguiendo el Protocolo Calistenia Militar',
        results: {
            before: 'https://i.ibb.co/6Jfmwjmt/imgi-1-1.jpg',
            after: 'https://i.ibb.co/MkVJVKYP/imgi-2-2.jpg',
            name: 'CARLOS',
            age: '25 AÑOS',
            headline: 'DE CUERPO COMÚN A MÁQUINA DE GUERRA',
            desc: 'Este protocolo activó el modo anabólico natural de su cuerpo. 21 Dias sin gimnasio.',
            tags: 'SIN QUÍMICOS • SIN GIMNASIO • SOLO PROTOCOLO'
        },
        hasContinue: true
    },
    {
        type: 'ruler',
        label: 'CUESTIONARIO',
        question: 'PREGUNTA 07',
        progress: 78,
        title: '¿CUÁL ES TU ALTURA?',
        unit: 'CM',
        min: 140,
        max: 220,
        initial: 180,
        hasContinue: true
    },
    {
        type: 'ruler',
        label: 'CUESTIONARIO',
        question: 'PREGUNTA 08',
        progress: 89,
        title: '¿Cuál es tu peso actual?',
        unit: 'KG',
        min: 40,
        max: 150,
        initial: 75,
        hasContinue: true
    },
    {
        type: 'ruler',
        label: 'CUESTIONARIO',
        question: 'PREGUNTA 09',
        progress: 100,
        title: '¿Cuál es el peso que quieres alcanzar?',
        unit: 'KG',
        min: 40,
        max: 150,
        initial: 70,
        hasContinue: true
    },
    {
        type: 'loading',
        badge: 'PROTOCOLO: 2026',
        title: 'PROCESANDO RECLUTAMIENTO',
        subtitle: 'Verificando compatibilidad operativa...',
        steps: [
            { id: 1, text: 'ANALISANDO PERFIL TÁCTICO', status: 'COMPLETADO' },
            { id: 2, text: 'GENERANDO PROTOCOLO MILITAR', status: 'COMPLETADO' },
            { id: 3, text: 'PREPARANDO TU MISIÓN DE 21 DÍAS', status: 'Ejecutando secuencia...' },
            { id: 4, text: 'FINALIZANDO TU RECLUTAMIENTO', status: '' }
        ],
        footer: 'SISTEMA SEGURO // ACCESO LIMITADO'
    },
    {
        type: 'approval',
        badge: 'PROTOCOLO: 2026',
        title: 'RECLUTA <span class="accent-text-alt">APROBADO</span>',
        subtitle: 'Tu perfil cumple con los requisitos para el <strong>Protocolo de Fuerzas Especiales</strong>.',
        idLabel: 'ID: #8X-299',
        reportLabel: 'INFORME FINAL',
        items: [
            { title: 'Protocolo Generado', desc: 'Plan de entrenamiento adaptado a tu biotipo y objetivos actuales.', icon: '📋' },
            { title: 'Acceso a Videos', desc: 'Biblioteca técnica con ejecución correcta de cada movimiento.', icon: '🎬' },
            { title: 'Garantía de Resultados', desc: 'Método probado en campo con tasa de éxito del 98%.', icon: '🔥' }
        ],
        buttonText: 'ACCEDER AL PROTOCOLO 🔓'
    }
];

// Configure navigation behavior
quizData.forEach((step, index) => {
    if (step.type === 'loading' || step.type === 'approval') return;

    // Steps 1, 2, 3, and 5 (index 0, 1, 2, 4) auto-advance
    const autoAdvanceSteps = [0, 1, 2, 4];
    if (autoAdvanceSteps.includes(index)) {
        step.hasContinue = false;
        step.autoAdvance = true;
    } else {
        step.hasContinue = true;
        step.autoAdvance = false;
    }
});

function renderStep() {
    const step = quizData[state.currentStep];
    const container = document.getElementById('quiz-container');
    container.innerHTML = '';

    // Inject Header & Progress Bar
    let headerHtml = '';
    if (step.label && step.type !== 'intro' && step.type !== 'landing' && step.type !== 'loading' && step.type !== 'approval') {
        headerHtml = `
            <div class="quiz-header">
                <div class="header-top">
                    <div class="cuestionario-label">${step.label}</div>
                    <div class="progress-percentage">${step.progress}%</div>
                </div>
                <div class="pregunta-label">${step.question || ''}</div>
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${step.progress}%"></div>
                </div>
            </div>
        `;
    }

    const isNewStep = state.currentStep !== state.lastRenderedStep;
    state.lastRenderedStep = state.currentStep;

    let contentHtml = `<div class="step-container step-${state.currentStep} ${isNewStep ? 'fade-in' : ''}">`;

    if (step.badge) {
        contentHtml += `<div class="top-badge"><span>•</span> ${step.badge || step.label}</div>`;
    }

    contentHtml += `<h1>${step.title}</h1>`;
    if (step.subtitle) contentHtml += `<div class="subtitle">${step.subtitle}</div>`;
    if (step.prompt) contentHtml += `<div class="prompt">${step.prompt}</div>`;

    if (step.type === 'results') {
        const res = step.results;
        contentHtml += `
            <div class="results-container">
                <div class="transformation-grid">
                    <div class="transformation-img">
                        <div class="day-tag">DÍA 0</div>
                        <img src="${res.before}">
                        <div class="before-after-label">ANTES</div>
                    </div>
                    <div class="transformation-img">
                        <div class="day-tag" style="background: #a3e635; color: #000;">DÍA 21</div>
                        <img src="${res.after}">
                        <div class="before-after-label" style="background: rgba(92,122,92,0.6);">DESPUÉS</div>
                    </div>
                </div>
                <div class="results-info">
                    <div class="results-name">${res.name}, ${res.age}</div>
                    <div class="results-headline">${res.headline}</div>
                    <div class="results-desc">${res.desc}</div>
                    <div class="results-footer-tag">${res.tags}</div>
                </div>
            </div>
        `;
    } else if (step.type === 'ruler') {
        state.rulerValue = step.initial;
        contentHtml += `
            <div class="ruler-value-display">
                <span class="ruler-number">${state.rulerValue}</span>
                <span class="ruler-unit">${step.unit}</span>
            </div>
            <div class="ruler-wrapper">
                <div class="marker-container">
                    <div class="ruler-center-marker"></div>
                    <div class="ruler-overlay-left"></div>
                    <div class="ruler-overlay-right"></div>
                </div>
                <div class="ruler-container" id="ruler-drag-area">
                    <div class="ruler-graduations" id="ruler-track"></div>
                </div>
            </div>
            <p class="ruler-instruction">ARRASTE PARA AJUSTAR</p>
        `;
    } else if (step.type === 'landing') {
        contentHtml += `<div class="landing-grid">`;
        step.options.forEach((opt, idx) => {
            const isSelected = state.answers[state.currentStep] === opt.value;
            contentHtml += `
                <div class="landing-card ${isSelected ? 'selected' : ''}" data-value="${opt.value}" data-index="${idx}">
                    <div class="landing-card-selected-dot"></div>
                    <img src="${opt.img}" alt="${opt.label}" loading="lazy">
                    <div class="landing-card-label">${opt.label}</div>
                </div>
            `;
        });
        contentHtml += `</div>`;
    } else if (step.type === 'intro' || step.type === 'body-grid') {
        contentHtml += `<div class="options-grid">`;
        step.options.forEach(opt => {
            const isSelected = state.answers[state.currentStep] === opt.value;
            contentHtml += `
                <div class="option-card ${isSelected ? 'selected' : ''}" onclick="selectOption('${opt.value}')">
                    <div class="selected-check">✓</div>
                    <img src="${opt.img}" alt="${opt.label}">
                    <div class="option-label">${opt.label}</div>
                </div>
            `;
        });
        contentHtml += `</div>`;
    } else if (step.type === 'neon-grid' || step.type === 'multi-neon') {
        contentHtml += `<div class="options-grid">`;
        const isMulti = step.type === 'multi-neon';
        step.options.forEach(opt => {
            const isSelected = isMulti
                ? (state.answers[state.currentStep] || []).includes(opt.value)
                : state.answers[state.currentStep] === opt.value;

            contentHtml += `
                <div class="option-card neon-icon-card ${isSelected ? 'selected' : ''}" onclick="selectOption('${opt.value}', ${isMulti})">
                    <div class="selected-check">✓</div>
                    <img src="${opt.icon}" class="icon-placeholder">
                    <div class="neon-label-pill">${opt.label}</div>
                </div>
            `;
        });
        contentHtml += `</div>`;
    } else if (step.type === 'list') {
        contentHtml += `<div class="options-list">`;
        step.options.forEach(opt => {
            const isSelected = state.answers[state.currentStep] === opt.value;
            contentHtml += `
                <div class="list-item ${isSelected ? 'selected' : ''}" onclick="selectOption('${opt.value}')">
                    <div class="list-item-content">
                        <span>${opt.icon}</span>
                        <span>${opt.label}</span>
                    </div>
                    <div class="radio-circle"></div>
                </div>
            `;
        });
        contentHtml += `</div>`;
    } else if (step.type === 'loading') {
        contentHtml += `
            <div class="loading-progress-header">
                <div class="loading-stats">
                    <div class="active-status">ESTADO: <span id="current-task-label">INICIANDO</span></div>
                    <div id="progress-percent">0%</div>
                </div>
                <div class="loading-bar-outer">
                    <div class="loading-bar-inner" id="main-loading-bar"></div>
                </div>
            </div>
            <div class="loading-steps">
        `;
        step.steps.forEach((s, i) => {
            contentHtml += `
                <div class="loading-item" id="loading-item-${i}">
                    <div class="loading-icon">
                        <span class="loading-icon-default">
                            ${s.id === 2 ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" stroke-dasharray="30 10"/></svg>' : ''}
                            ${s.id === 3 ? '🗓️' : ''}
                            ${s.id === 4 ? '🛡️' : ''}
                        </span>
                        <svg class="loading-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
                    </div>
                    <div class="loading-item-text">
                        <div class="loading-item-title">${s.text}</div>
                        ${s.status ? `<div class="loading-item-status">> ${s.status}</div>` : ''}
                    </div>
                    <div class="status-dot-container">
                        <div class="status-dot"></div>
                    </div>
                </div>
            `;
        });
        contentHtml += `</div><div class="loading-footer">${step.footer}</div>`;
        setTimeout(handleLoadingSequence, 500);
    } else if (step.type === 'approval') {
        contentHtml += `
            <div class="approval-medal-container">
                <div class="approval-medal">🎖️</div>
            </div>
            <div class="approval-card">
                <div class="approval-header">
                    <div class="report-id">${step.reportLabel}</div>
                    <div class="report-id">${step.idLabel}</div>
                </div>
                <div class="approval-items">
        `;
        step.items.forEach(item => {
            contentHtml += `
                <div class="approval-item">
                    <div class="approval-item-icon">${item.icon}</div>
                    <div class="approval-item-content">
                        <div class="approval-item-title">${item.title}</div>
                        <div class="approval-item-desc">${item.desc}</div>
                    </div>
                </div>
            `;
        });
        contentHtml += `
                </div>
            </div>
            <div class="footer">
                <button class="btn-continue btn-approval active" onclick="window.location.href='${VSL_URL}'">${step.buttonText}</button>
            </div>
        `;
    }

    if (step.hasContinue) {
        let isDisabled = true;
        if (step.type === 'multi-neon') {
            isDisabled = !state.answers[state.currentStep] || state.answers[state.currentStep].length === 0;
        } else if (step.type === 'ruler') {
            isDisabled = false;
        } else if (step.type === 'results') {
            isDisabled = false;
        } else {
            isDisabled = !state.answers[state.currentStep];
        }

        contentHtml += `
            <div class="footer">
                <button class="btn-continue ${!isDisabled ? 'active' : ''}" onclick="nextStep()" ${isDisabled ? 'disabled' : ''}>CONTINUAR →</button>
            </div>
        `;
    }

    if (state.currentStep > 0 && step.type !== 'loading' && step.type !== 'approval') {
        contentHtml += `
            <div class="footer">
                <button class="btn-back" onclick="prevStep()">
                    <i><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4"><path d="M15 18l-6-6 6-6"/></svg></i>
                    ANTERIOR
                </button>
            </div>
        `;
    }

    contentHtml += `</div>`;
    container.innerHTML = headerHtml + contentHtml;

    if (step.type === 'ruler') initRuler(step);
    if (step.type === 'landing') initCardTouch('.landing-card', '.landing-grid');
    if (step.type === 'intro' || step.type === 'body-grid') initCardTouch('.option-card', '.options-grid');
}

function initCardTouch(cardSelector, gridSelector) {
    const cards = document.querySelectorAll(cardSelector);
    const grid = document.querySelector(gridSelector);

    function getCardAtPoint(x, y) {
        const el = document.elementFromPoint(x, y);
        if (!el) return null;
        return el.closest(cardSelector);
    }

    function setHover(card) {
        cards.forEach(c => c.classList.remove('touch-hover'));
        if (card) card.classList.add('touch-hover');
    }

    function clearHover() {
        cards.forEach(c => c.classList.remove('touch-hover'));
    }

    // Desktop mouse hover & click
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => card.classList.add('touch-hover'));
        card.addEventListener('mouseleave', () => card.classList.remove('touch-hover'));
        card.addEventListener('click', () => {
            if (card.dataset.value) {
                selectOption(card.dataset.value);
            } else {
                // For cards without data-value (those with inline onclick),
                // the inline onclick will handle it, but we can trigger it too
                // just in case they are programmatically created without inline onclick.
                // However, the current code has both.
            }
        });
    });

    if (!grid) return;

    // Mobile touch slide-over
    let touchActive = false;
    grid.addEventListener('touchstart', (e) => {
        touchActive = true;
        const t = e.touches[0];
        setHover(getCardAtPoint(t.clientX, t.clientY));
    }, { passive: true });

    grid.addEventListener('touchmove', (e) => {
        if (!touchActive) return;
        const t = e.touches[0];
        setHover(getCardAtPoint(t.clientX, t.clientY));
    }, { passive: true });

    grid.addEventListener('touchend', (e) => {
        touchActive = false;
        const t = e.changedTouches[0];
        const card = getCardAtPoint(t.clientX, t.clientY);
        clearHover();
        if (card) {
            // For landing, use dataset.value; for option-cards, trigger the existing onclick
            if (card.dataset.value) {
                selectOption(card.dataset.value);
            } else {
                card.click();
            }
        }
    }, { passive: true });

    grid.addEventListener('touchcancel', () => {
        touchActive = false;
        clearHover();
    });
}

function initRuler(step) {
    const track = document.getElementById('ruler-track');
    const display = document.querySelector('.ruler-number');
    const dragArea = document.getElementById('ruler-drag-area');
    const itemWidth = 40; // Updated to match reference width

    let html = '';
    for (let i = step.min; i <= step.max; i++) {
        let type = 'minor';
        if (i % 10 === 0) type = 'major';
        else if (i % 5 === 0) type = 'middle';

        html += `
            <div class="mark" data-val="${i}">
                <div class="mark-line ${type}"></div>
                ${type === 'major' ? `<div class="mark-label">${i}</div>` : ''}
            </div>
        `;
    }
    track.innerHTML = html;

    // Set initial position immediately (without animation)
    const initialIndex = step.initial - step.min;
    dragArea.scrollLeft = initialIndex * itemWidth;

    const updateDisplay = () => {
        const scrollPos = dragArea.scrollLeft;
        const val = Math.round(step.min + (scrollPos / itemWidth));
        const cappedVal = Math.max(step.min, Math.min(step.max, val));

        if (state.rulerValue !== cappedVal) {
            state.rulerValue = cappedVal;
            if (display) display.textContent = cappedVal;
            state.answers[state.currentStep] = cappedVal;
        }
    };

    // Enable Mouse Drag-to-Scroll for better Desktop UX
    let isDown = false;
    let startX;
    let sLeft;

    dragArea.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - dragArea.offsetLeft;
        sLeft = dragArea.scrollLeft;
    });

    dragArea.addEventListener('mouseleave', () => {
        isDown = false;
    });

    dragArea.addEventListener('mouseup', () => {
        isDown = false;
    });

    dragArea.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - dragArea.offsetLeft;
        const walk = (x - startX) * 1.5; // multiplier for faster dragging
        dragArea.scrollLeft = sLeft - walk;
    });

    dragArea.addEventListener('scroll', updateDisplay, { passive: true });

    // Final check for the display value
    updateDisplay();
}

async function handleLoadingSequence() {
    const items = [0, 1, 2, 3];
    const bar = document.getElementById('main-loading-bar');
    const percentLabel = document.getElementById('progress-percent');
    const taskLabel = document.getElementById('current-task-label');
    const stepData = quizData[state.currentStep].steps;

    for (let i of items) {
        const el = document.getElementById(`loading-item-${i}`);
        if (el) {
            el.classList.add('active');
            if (taskLabel) taskLabel.textContent = stepData[i].text.split(' ')[0];

            // Progress bar increments
            const baseProgress = i * 25;
            for (let p = 0; p <= 25; p += 5) {
                const totalP = baseProgress + p;
                if (bar) bar.style.width = `${totalP}%`;
                if (percentLabel) percentLabel.textContent = `${totalP}%`;
                await new Promise(r => setTimeout(r, 150));
            }

            el.classList.remove('active');
            el.classList.add('completed');
        }
    }

    if (bar) bar.style.width = '100%';
    if (percentLabel) percentLabel.textContent = '100%';
    if (taskLabel) taskLabel.textContent = 'COMPLETADO';

    setTimeout(() => {
        nextStep();
    }, 1000);
}

window.selectOption = function (value, isMulti = false) {
    const step = quizData[state.currentStep];

    if (isMulti) {
        if (!state.answers[state.currentStep]) state.answers[state.currentStep] = [];
        const idx = state.answers[state.currentStep].indexOf(value);
        if (idx > -1) state.answers[state.currentStep].splice(idx, 1);
        else state.answers[state.currentStep].push(value);
        renderStep();
    } else {
        state.answers[state.currentStep] = value;
        if (step.autoAdvance) {
            nextStep();
        } else {
            renderStep();
        }
    }
};

window.nextStep = function () {
    if (state.currentStep < quizData.length - 1) {
        state.currentStep++;
        window.scrollTo(0, 0);
        renderStep();
    }
};

window.prevStep = function () {
    if (state.currentStep > 0) {
        state.currentStep--;
        window.scrollTo(0, 0);
        renderStep();
    }
};

renderStep();
