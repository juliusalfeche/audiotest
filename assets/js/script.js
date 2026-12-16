'use strict';

/* --- Settings --- */
// Each slider steps through one of these lists. "start" is the default position.
const SETTINGS = {
    tone: { start: 2, format: (v) => v + ' Hz', levels: [
        [220, 'A low hum'],
        [330, 'A soft, mellow tone'],
        [440, 'A steady beep'],
        [550, 'A brighter beep'],
        [660, 'A clear, high beep'],
        [880, 'A sharp, high beep'],
        [1000, 'The standard test pitch, quite piercing']
    ] },
    volume: { start: 0, format: (v) => v + '%', levels: [
        [20, 'Low, to protect your ears'],
        [40, 'Moderate, for quiet devices'],
        [60, 'Loud, take care with headphones'],
        [80, 'Very loud, lower your device volume first'],
        [100, 'Maximum, can be uncomfortable or harmful in headphones']
    ] },
    length: { start: 0, format: (v) => v + ' s', levels: [
        [0.5, 'One short burst'],
        [1, 'A one-second beep'],
        [1.5, 'A slightly longer beep'],
        [2, 'Enough time to notice the side'],
        [2.5, 'A long tone'],
        [3, 'The longest, for checking balance']
    ] }
};
const FADE_S = 0.03;        // short fade in/out so there are no clicks

// The value currently chosen on a slider.
function setting(name) {
    const slider = document.getElementById('set-' + name);
    return SETTINGS[name].levels[Number(slider.value)][0];
}

/* --- State --- */
let audioContext = null;
let current = null;         // the tone that is playing right now, or null
let stopTimer = null;

const buttons = Array.from(document.querySelectorAll('.controls button'));
const statusEl = document.getElementById('status');
const markEl = document.getElementById('mark');

/* --- UI helpers --- */
function setButtons(activeButton) {
    for (const btn of buttons) {
        const isActive = btn === activeButton;
        btn.classList.toggle('active', isActive);
        btn.disabled = activeButton !== null && !isActive;
        btn.setAttribute('aria-pressed', String(isActive));
    }
}

// The visible status line ("Ready", "Playing left"), also read out by screen readers.
function say(message, state = 'idle') {
    statusEl.textContent = message;
    statusEl.dataset.state = state;
}

// The logo's sound waves light up on the side that is playing.
function showSide(side) {
    markEl.dataset.playing = side;
}

/* --- Audio --- */
function getContext() {
    if (!audioContext) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioContext = new Ctx();
    }
    return audioContext;
}

function stopTone() {
    if (!current) return;

    const { ctx, oscillator, gain, panner } = current;
    current = null;
    clearTimeout(stopTimer);
    setButtons(null);
    showSide('none');
    say('Ready');

    // Fade out BEFORE the panner, so the tone stays in the same ear while it fades.
    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + FADE_S);
    oscillator.stop(now + FADE_S + 0.01);

    oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
        panner.disconnect();
        // Release the sound device when nothing is playing.
        if (!current && ctx.state === 'running') ctx.suspend();
    };
}

async function startTone(panValue, button) {
    // Clicking the active button again stops the tone early.
    if (current) {
        stopTone();
        return;
    }

    const ctx = getContext();
    if (!ctx || typeof ctx.createStereoPanner !== 'function') {
        say('Sorry, this browser does not support the audio features this page needs.');
        return;
    }

    try {
        if (ctx.state !== 'running') await ctx.resume();
    } catch (err) {
        say('The browser blocked audio. Please press the button again.');
        return;
    }
    if (current) return; // another click won the race while resuming

    const oscillator = ctx.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.value = setting('tone');

    const gain = ctx.createGain();
    const panner = ctx.createStereoPanner();
    panner.pan.value = panValue;

    // oscillator -> gain (volume/fade) -> panner (left/right) -> speakers
    oscillator.connect(gain);
    gain.connect(panner);
    panner.connect(ctx.destination);

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(setting('volume') / 100, now + FADE_S);
    oscillator.start(now);

    current = { ctx, oscillator, gain, panner };
    setButtons(button);
    showSide(button.dataset.label);
    say('Playing ' + button.dataset.label, 'playing');

    clearTimeout(stopTimer);
    stopTimer = setTimeout(stopTone, setting('length') * 1000);
}

/* --- Wire up the page --- */
document.querySelector('.controls').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-pan]');
    if (!button || button.disabled) return;
    startTone(Number(button.dataset.pan), button);
});

// Keyboard: left arrow = left, down arrow = both, right arrow = right.
const KEYS = { ArrowLeft: 'test-left', ArrowDown: 'test-center', ArrowRight: 'test-right' };
document.addEventListener('keydown', (event) => {
    // Arrow keys move a focused slider instead of playing a tone.
    if (event.target.matches('input')) return;
    const id = KEYS[event.key];
    if (!id || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const button = document.getElementById(id);
    if (button.disabled) return;
    event.preventDefault();
    startTone(Number(button.dataset.pan), button);
});

// Sliders: show the value and description of the chosen level.
for (const [name, { start, format, levels }] of Object.entries(SETTINGS)) {
    const slider = document.getElementById('set-' + name);
    const update = () => {
        const [value, description] = levels[Number(slider.value)];
        document.getElementById('fact-' + name).textContent = format(value);
        document.getElementById('desc-' + name).textContent = description;
        slider.setAttribute('aria-valuetext', format(value));
    };
    slider.max = levels.length - 1;
    slider.value = start;   // always open on the defaults
    slider.addEventListener('input', update);
    update();
}

// Copyright years: "2025" in the first year, then "2025–2026", "2025–2027", ... automatically.
const START_YEAR = 2025;
const thisYear = new Date().getFullYear();
document.getElementById('copyright-years').textContent =
    thisYear > START_YEAR ? START_YEAR + '\u2013' + thisYear : String(START_YEAR);

/* --- Offline support --- */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((error) => {
            console.warn('Service worker registration failed:', error);
        });
    });
}
