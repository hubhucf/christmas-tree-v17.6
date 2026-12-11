/**
 * 界面：加载遮罩、上传按钮、首次引导、保存图片、快捷键、状态条。
 */
import { STATE } from './config.js';
import { handleImageUpload } from './photos.js';
import { saveImage } from './capture.js';
import { isDemoMode } from './demo.js';

const SEEN_KEY = 'grand-luxury-tree:onboarded';

let statusEl = null;
let debugEl = null;
let onboardingEl = null;

export function initUI() {
    statusEl = document.getElementById('status-info');
    debugEl = document.getElementById('debug-info');
    onboardingEl = document.getElementById('onboarding');

    document.getElementById('file-input').addEventListener('change', handleImageUpload);
    document.getElementById('folder-input').addEventListener('change', handleImageUpload);
    document.getElementById('save-btn').addEventListener('click', onSave);
    document.getElementById('help-btn').addEventListener('click', () => toggleOnboarding(true));
    document.getElementById('onboarding-close').addEventListener('click', () => toggleOnboarding(false));

    document.getElementById('text-btn').addEventListener('click', onApplyText);

    document.getElementById('music-btn').addEventListener('click', toggleMusic);

    document.getElementById('tree-btn').addEventListener('click', () => {
        STATE.mode = 'TREE';
        STATE.focusTarget = null;
    });

    window.addEventListener('keydown', onKeyDown);

    if (!isDemoMode() && !hasSeenOnboarding()) toggleOnboarding(true);
}

/* ---------- 首次引导 ---------- */

function hasSeenOnboarding() {
    // 隐私模式下 localStorage 会直接抛异常，读不到就当没看过，无伤大雅
    try {
        return localStorage.getItem(SEEN_KEY) === '1';
    } catch {
        return false;
    }
}

function toggleOnboarding(show) {
    if (!onboardingEl) return;
    onboardingEl.hidden = !show;

    if (show) return;
    try {
        localStorage.setItem(SEEN_KEY, '1');
    } catch {
        // 存不下就算了，下次再弹一遍也不是什么大问题
    }
}

/* ---------- 保存图片 ---------- */

async function onSave(e) {
    const btn = e.currentTarget;
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = '保存中…';

    try {
        const ok = await saveImage();
        btn.textContent = ok ? '已保存' : '失败';
    } catch (err) {
        console.error('[tree] 保存图片失败', err);
        btn.textContent = '失败';
    }

    setTimeout(() => {
        btn.textContent = label;
        btn.disabled = false;
    }, 1600);
}

/* ---------- 应用文字 ---------- */

function onApplyText() {
    const el = document.getElementById('greeting');
    if (!el) return;
    const input = window.prompt('输入要显示在树上的文字', el.textContent.trim());
    // 用户点取消时 promise 不存在，直接返回；空串回落到默认标题
    if (input === null) return;
    const text = input.trim().slice(0, 24);
    el.textContent = text || 'Merry Christmas';
}

/* ---------- 背景音乐：WebAudio 合成 Jingle Bells ---------- */

// 简谱旋律，[音名, 拍数]。用正弦波合成，不依赖任何音频文件。
const JINGLE_BELLS = [
    ['E4', 1], ['E4', 1], ['E4', 2],
    ['E4', 1], ['E4', 1], ['E4', 2],
    ['E4', 1], ['G4', 1], ['C4', 1.5], ['D4', 0.5], ['E4', 4],
    ['F4', 1], ['F4', 1], ['F4', 1.5], ['F4', 0.5],
    ['F4', 1], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
    ['E4', 1], ['D4', 1], ['D4', 1], ['E4', 1],
    ['D4', 2], ['G4', 2]
];

const NOTE_HZ = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
    G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25
};

const BEAT = 0.28; // 一拍多少秒
let audioCtx = null;
let musicTimer = null;
let musicOn = false;

function ensureAudioContext() {
    if (audioCtx) return audioCtx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    return audioCtx;
}

function schedulePhrase(startAt) {
    let t = startAt;
    for (const [note, beats] of JINGLE_BELLS) {
        const freq = NOTE_HZ[note] || 0;
        if (freq) {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            const dur = beats * BEAT;
            osc.type = 'triangle';
            osc.frequency.value = freq;
            // 快速起音 + 指数衰减，听感接近八音盒
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.12, t + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, t + Math.max(0.12, dur * 0.9));
            osc.connect(gain).connect(audioCtx.destination);
            osc.start(t);
            osc.stop(t + dur + 0.05);
        }
        t += beats * BEAT;
    }
    return t; // 整段结束时间
}

function loopMusic() {
    if (!musicOn || !audioCtx) return;
    const endAt = schedulePhrase(audioCtx.currentTime + 0.05);
    const waitMs = Math.max(300, (endAt - audioCtx.currentTime) * 1000 + 350);
    musicTimer = window.setTimeout(loopMusic, waitMs);
}

function toggleMusic(e) {
    const btn = e.currentTarget;
    if (!musicOn) {
        if (!ensureAudioContext()) return;
        // 浏览器要求音频在用户手势后才能启动
        if (audioCtx.state === 'suspended') audioCtx.resume();
        musicOn = true;
        loopMusic();
        btn.textContent = '音乐关';
    } else {
        musicOn = false;
        window.clearTimeout(musicTimer);
        musicTimer = null;
        if (audioCtx && audioCtx.state === 'running') audioCtx.suspend();
        btn.textContent = '音乐开';
    }
}

function onKeyDown(e) {
    // 在输入框里打字时不触发快捷键
    if (e.target instanceof HTMLInputElement) return;
    // 放过一切组合键：Cmd/Ctrl+S 是「保存网页」，不该把树炸开；
    // Cmd+H 是 macOS 的隐藏窗口，Ctrl+D 是加书签，都不该被我们截胡。
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    // 演示模式接管了形态切换，按键掺和进来只会打架
    if (isDemoMode()) return;

    if (e.key === 'Escape') {
        toggleOnboarding(false);
        return;
    }

    switch (e.key.toLowerCase()) {
        case 'h':
            // 隐藏全部 UI，方便截图 / 录屏当壁纸
            document.body.classList.toggle('ui-hidden-all');
            break;
        case 'd':
            // 手势调试数值默认藏起来，需要调阈值时按 D 打开
            document.body.classList.toggle('debug-visible');
            break;
        case 't':
            STATE.mode = 'TREE';
            STATE.focusTarget = null;
            break;
        case 's':
            STATE.mode = 'SCATTER';
            STATE.focusTarget = null;
            break;
    }
}

/* ---------- 状态显示 ---------- */

/** 面向用户的一行提示。 */
export function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
}

/** 手势原始数值，只有按过 D 才可见。 */
export function setDebug(text) {
    if (debugEl) debugEl.textContent = text;
}

export function hideLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    loader.style.opacity = '0';
    setTimeout(() => loader.remove(), 800);
}
