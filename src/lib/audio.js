/**
 * ध्वनि इंजन — पूर्णतः Web Audio API से निर्मित (कोई बाहरी कॉपीराइट फ़ाइल नहीं):
 *   • मंद मन्दिर-घंटी (bell) — शुभारंभ एवं दीप पर
 *   • तानपुरा की शांत झंकार (Sa–Pa drone)
 *   • बाँसुरी जैसी कोमल धुन — राग भूपाली के स्वरों में
 *   • दूर से आती हल्की घंटियाँ
 * यदि EVENT.audio.bgmUrl दिया हो तो वह (royalty-free / अधिकृत) फ़ाइल बजती है।
 *
 * ऑडियो केवल उपयोगकर्ता के स्पर्श/क्लिक के बाद ही प्रारंभ होता है।
 */
import { EVENT } from '../data/event';
import { withBase } from './url';

const NOTE = {
  A2: 110.0,
  D3: 146.83,
  A3: 220.0,
  B3: 246.94,
  D4: 293.66,
  E4: 329.63,
  'F#4': 369.99,
  A4: 440.0,
  B4: 493.88,
  D5: 587.33,
};

/** तानपुरा — Pa, Sa, Sa, Sa (मंद झंकार) */
const TANPURA_SEQ = [
  { freq: NOTE.A2, level: 0.052, pan: -0.32 },
  { freq: NOTE.D3, level: 0.056, pan: 0.18 },
  { freq: NOTE.D3, level: 0.052, pan: -0.12 },
  { freq: NOTE.D3, level: 0.055, pan: 0.3 },
];
const TANPURA_STEP = 1.05; // सेकंड
const TANPURA_LEVEL = 1;

/** बाँसुरी की कोमल धुन — राग भूपाली (Sa Re Ga Pa Dha) */
const FLUTE_PHRASES = [
  [['A4', 3], ['B4', 1], ['D5', 3], ['B4', 1], ['A4', 2], ['F#4', 2], ['E4', 2], ['D4', 4], ['R', 3]],
  [['E4', 1.5], ['F#4', 1.5], ['A4', 3], ['F#4', 1], ['E4', 2], ['D4', 2], ['E4', 1], ['F#4', 1], ['E4', 4], ['R', 2]],
  [['D4', 2], ['E4', 1], ['F#4', 3], ['A4', 1], ['B4', 1], ['A4', 2], ['F#4', 2], ['E4', 1], ['D4', 5], ['R', 4]],
  [['A3', 2], ['D4', 2], ['E4', 1.5], ['F#4', 1.5], ['A4', 2], ['F#4', 2], ['E4', 2], ['D4', 4], ['R', 3]],
];
const BEAT = 0.64; // सेकंड प्रति मात्रा

class InvitationAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.comp = null;
    this.bgmGain = null;
    this.wetIn = null;
    this.noiseBuffer = null;
    this.bgmOn = false;
    this.schedulerId = null;
    this.suspendTimer = null;
    this.nextTanpura = 0;
    this.tanpuraIdx = 0;
    this.flutePhraseIdx = 0;
    this.fluteNoteIdx = 0;
    this.nextFluteTime = 0;
    this.nextBellTime = 0;
    this.lastFluteFreq = null;
    this.customAudio = null;
    this.customFailed = false;
    this.mode = 'idle';
  }

  /* ── ध्वनि ग्राफ़ की स्थापना ─────────────────────────────── */
  ensureContext() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC({ latencyHint: 'playback' });

    const master = ctx.createGain();
    master.gain.value = EVENT.audio.volume ?? 0.8;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 22;
    comp.ratio.value = 3;
    comp.attack.value = 0.02;
    comp.release.value = 0.45;

    master.connect(comp);
    comp.connect(ctx.destination);

    // BGM पथ (फ़ेड-इन/आउट हेतु अलग) — घंटी इससे अलग सीधे master पर जाती है
    const bgmGain = ctx.createGain();
    bgmGain.gain.value = 0;
    bgmGain.connect(master);

    // कृत्रिम ध्वनि-गुंजन (reverb) — गर्म, मंद
    const conv = ctx.createConvolver();
    conv.buffer = this._makeImpulse(ctx, 3.4, 2.8);
    const wetIn = ctx.createGain();
    wetIn.gain.value = 1;
    const wetOut = ctx.createGain();
    wetOut.gain.value = 0.9;
    wetIn.connect(conv);
    conv.connect(wetOut);
    wetOut.connect(bgmGain);

    this.ctx = ctx;
    this.master = master;
    this.comp = comp;
    this.bgmGain = bgmGain;
    this.wetIn = wetIn;
    this.noiseBuffer = this._makeNoise(ctx);
    return ctx;
  }

  _makeImpulse(ctx, seconds, decay) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = last * 0.62 + white * 0.38; // ऊँची आवाज़ें मंद
        const env = Math.pow(1 - i / len, decay);
        data[i] = last * env * (i < 400 ? i / 400 : 1);
      }
    }
    return buf;
  }

  _makeNoise(ctx) {
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  async ensureRunning() {
    const ctx = this.ensureContext();
    if (!ctx) return null;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        /* जेस्चर के बिना resume नहीं हो सकता */
      }
    }
    return ctx;
  }

  /* ── मन्दिर की घंटी ─────────────────────────────────────── */
  _bellAt(t, level, base) {
    const ctx = this.ctx;
    if (!ctx) return;
    // आंशिक स्वर (inharmonic partials) — घंटे की धात्विक गूँज
    const partials = [
      [1, 1.0, 4.4],
      [2.02, 0.52, 3.3],
      [2.74, 0.36, 2.5],
      [3.76, 0.2, 1.8],
      [5.18, 0.12, 1.2],
      [6.62, 0.07, 0.85],
    ];
    const out = ctx.createGain();
    out.gain.value = level;
    out.connect(this.master);
    const send = ctx.createGain();
    send.gain.value = 0.55;
    out.connect(send);
    send.connect(this.wetIn);

    let longest = 0;
    partials.forEach(([ratio, amp, tau], idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = base * ratio * (1 + (idx % 2 ? 0.0009 : -0.0006));
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.006);
      g.gain.setTargetAtTime(0.00001, t + 0.006, tau / 3.2);
      osc.connect(g);
      g.connect(out);
      const stop = t + tau * 2.4 + 0.6;
      longest = Math.max(longest, stop);
      osc.start(t);
      osc.stop(stop);
    });
    // धातु पर हल्की चोट की क्षणिक ध्वनि
    const strike = ctx.createOscillator();
    strike.type = 'triangle';
    strike.frequency.value = base * 4.1;
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, t);
    sg.gain.linearRampToValueAtTime(0.22, t + 0.003);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    strike.connect(sg);
    sg.connect(out);
    strike.start(t);
    strike.stop(t + 0.12);
    return longest;
  }

  /** शुभारंभ की घंटी (उपयोगकर्ता के क्लिक पर) */
  async playBell(level = 0.17) {
    const ctx = await this.ensureRunning();
    if (!ctx) return;
    this._bellAt(ctx.currentTime + 0.02, level, 392.0);
  }

  /** दीप प्रज्वलन की कोमल ध्वनि */
  async playDiyaChime() {
    const ctx = await this.ensureRunning();
    if (!ctx) return;
    const t = ctx.currentTime + 0.02;
    this._bellAt(t, 0.085, 587.33);
    this._bellAt(t + 0.42, 0.05, 880.0);
  }

  /* ── तानपुरा ────────────────────────────────────────────── */
  _pluckTanpura(note, t) {
    const ctx = this.ctx;
    const HARMONICS = 9;
    const bus = ctx.createGain();
    bus.gain.value = TANPURA_LEVEL;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2400;
    lp.Q.value = 0.4;
    bus.connect(lp);

    const lvl = ctx.createGain();
    lvl.gain.value = note.level * 7.2; // ~0.38 → नीचे प्रति-हार्मोनिक गुणा से संतुलित
    lp.connect(lvl);

    if (ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = note.pan;
      lvl.connect(panner);
      panner.connect(this.bgmGain);
      const send = ctx.createGain();
      send.gain.value = 0.4;
      panner.connect(send);
      send.connect(this.wetIn);
    } else {
      lvl.connect(this.bgmGain);
      const send = ctx.createGain();
      send.gain.value = 0.4;
      lvl.connect(send);
      send.connect(this.wetIn);
    }

    for (let n = 1; n <= HARMONICS; n++) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      // तार की सूक्ष्म असमानता (inharmonicity)
      osc.frequency.value = note.freq * n * (1 + (n * n - 1) * 0.00011);
      const g = ctx.createGain();
      // जवारी — मध्य हार्मोनिक्स पर गुंजन-वृद्धि
      const formant = 0.55 + 0.9 * Math.exp(-Math.pow((n - 5.2) / 2.6, 2));
      const amp = (0.9 / Math.pow(n, 1.12)) * formant * 0.1;
      const attack = 0.02 + n * 0.022;
      const tau = Math.max(0.6, 2.7 / (1 + n * 0.16));
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + attack);
      g.gain.setTargetAtTime(0.00001, t + attack, tau / 3.1);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 6.8);
    }
  }

  /* ── बाँसुरी ────────────────────────────────────────────── */
  _fluteNote(freq, t, beats) {
    const ctx = this.ctx;
    const gap = 0.18;
    const soundDur = Math.max(0.5, beats * BEAT - gap);
    const attack = Math.min(0.34, soundDur * 0.32);
    const release = Math.min(0.65, soundDur * 0.36);
    const peak = 0.085 * (0.86 + Math.random() * 0.14);

    const out = ctx.createGain();
    out.gain.value = 0.0001;
    out.connect(this.bgmGain);
    const send = ctx.createGain();
    send.gain.value = 0.95;
    out.connect(send);
    send.connect(this.wetIn);

    const vibrato = ctx.createOscillator();
    vibrato.frequency.value = 5.1;
    const vibDepth = ctx.createGain();
    vibDepth.gain.setValueAtTime(0, t);
    vibDepth.gain.linearRampToValueAtTime(freq * 0.0042, t + Math.min(0.9, soundDur * 0.6));
    vibrato.connect(vibDepth);

    const voices = [
      { ratio: 1, type: 'sine', gain: 1 },
      { ratio: 2, type: 'sine', gain: 0.2 },
      { ratio: 3, type: 'triangle', gain: 0.055 },
    ];
    const prev = this.lastFluteFreq;
    const legato = prev && Math.abs(prev - freq) / freq < 1.5 && Math.abs(Math.log2(prev / freq)) <= 1.02;
    const glide = legato ? 0.16 : 0.07;
    const fromFreq = legato ? prev : freq * 0.982;

    voices.forEach((v) => {
      const osc = ctx.createOscillator();
      osc.type = v.type;
      osc.frequency.setValueAtTime(fromFreq * v.ratio, t);
      osc.frequency.exponentialRampToValueAtTime(freq * v.ratio, t + glide);
      vibDepth.connect(osc.frequency);
      const g = ctx.createGain();
      g.gain.value = v.gain;
      osc.connect(g);
      g.connect(out);
      osc.start(t);
      osc.stop(t + soundDur + 0.08);
    });
    vibrato.start(t);
    vibrato.stop(t + soundDur + 0.08);

    // श्वास-ध्वनि (breath)
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    noise.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq * 2;
    bp.Q.value = 0.85;
    const ng = ctx.createGain();
    ng.gain.value = 0.016;
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(out);
    noise.start(t);
    noise.stop(t + soundDur + 0.08);

    out.gain.setValueAtTime(0.0001, t);
    out.gain.linearRampToValueAtTime(peak, t + attack);
    out.gain.linearRampToValueAtTime(peak * 0.86, t + Math.max(attack + 0.06, soundDur - release));
    out.gain.linearRampToValueAtTime(0.0001, t + soundDur);
  }

  /* ── अनुसूचक (scheduler) ────────────────────────────────── */
  _schedule() {
    const ctx = this.ctx;
    if (!ctx || !this.bgmOn || ctx.state !== 'running') return;
    const ahead = ctx.currentTime + 0.9;

    // तानपुरा
    let guard = 0;
    while (this.nextTanpura < ahead && guard < 8) {
      const note = TANPURA_SEQ[this.tanpuraIdx % TANPURA_SEQ.length];
      this._pluckTanpura(note, Math.max(this.nextTanpura, ctx.currentTime + 0.02));
      this.tanpuraIdx++;
      this.nextTanpura += TANPURA_STEP;
      guard++;
    }

    // बाँसुरी
    guard = 0;
    while (this.nextFluteTime < ahead && guard < 12) {
      const phrase = FLUTE_PHRASES[this.flutePhraseIdx % FLUTE_PHRASES.length];
      const [name, beats] = phrase[this.fluteNoteIdx];
      const t = Math.max(this.nextFluteTime, ctx.currentTime + 0.02);
      if (name === 'R') {
        this.lastFluteFreq = null;
      } else {
        this._fluteNote(NOTE[name], t, beats);
        this.lastFluteFreq = NOTE[name];
      }
      this.nextFluteTime += beats * BEAT;
      this.fluteNoteIdx++;
      if (this.fluteNoteIdx >= phrase.length) {
        this.fluteNoteIdx = 0;
        this.flutePhraseIdx++;
      }
      guard++;
    }

    // दूर की मंद घंटी
    if (this.nextBellTime < ahead) {
      this._bellAt(Math.max(this.nextBellTime, ctx.currentTime + 0.02), 0.04, 349.23);
      this.nextBellTime += 33;
    }
  }

  /* ── BGM प्रारंभ / बंद ───────────────────────────────────── */
  async startMusic() {
    this.bgmOn = true;
    if (this.suspendTimer) {
      clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
    const ctx = await this.ensureRunning();
    if (!ctx || !this.bgmOn) return;

    // उपयोगकर्ता-प्रदत्त फ़ाइल (यदि config में हो)
    const url = withBase(EVENT.audio.bgmUrl);
    if (url && !this.customFailed) {
      await this._startCustom(url);
      return;
    }
    this._startSynth();
  }

  async _startCustom(url) {
    try {
      if (!this.customAudio) {
        const el = new Audio(url);
        el.loop = true;
        el.preload = 'auto';
        el.crossOrigin = 'anonymous';
        el.addEventListener('error', () => {
          this.customFailed = true;
          if (this.bgmOn) {
            this.mode = 'synth';
            this._startSynth();
          }
        });
        this.customAudio = el;
      }
      this.mode = 'file';
      this.customAudio.volume = Math.min(1, (EVENT.audio.volume ?? 0.8) * 0.75);
      await this.customAudio.play();
    } catch {
      this.customFailed = true;
      this._startSynth();
    }
  }

  _startSynth() {
    const ctx = this.ctx;
    if (!ctx) return;
    this.mode = 'synth';
    // पहले से बज रहा हो तो वहीं से जारी रखें
    if (this.schedulerId) return;
    const now = ctx.currentTime;
    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setValueAtTime(Math.max(0.0001, this.bgmGain.gain.value), now);
    this.bgmGain.gain.linearRampToValueAtTime(1, now + 2.4);

    const startAt = now + 0.2;
    this.nextTanpura = startAt + 0.2;
    this.flutePhraseIdx = 0;
    this.fluteNoteIdx = 0;
    this.nextFluteTime = startAt + 3.2;
    this.nextBellTime = startAt + 23;
    this.lastFluteFreq = null;
    this._schedule();
    this.schedulerId = window.setInterval(() => this._schedule(), 180);
  }

  stopMusic() {
    this.bgmOn = false;
    if (this.schedulerId) {
      clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.customAudio) {
      try {
        this.customAudio.pause();
      } catch {
        /* ignore */
      }
    }
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setValueAtTime(this.bgmGain.gain.value, now);
    this.bgmGain.gain.linearRampToValueAtTime(0, now + 0.55);
    if (this.suspendTimer) clearTimeout(this.suspendTimer);
    this.suspendTimer = window.setTimeout(() => {
      this.suspendTimer = null;
      if (!this.bgmOn && this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    }, 1100);
  }

  /** टैब छिपे होने पर ध्वनि रोकें */
  handleVisibility(hidden) {
    const ctx = this.ctx;
    if (!ctx) return;
    if (hidden) {
      if (ctx.state === 'running') ctx.suspend().catch(() => {});
    } else if (this.bgmOn) {
      this.ensureRunning().then(() => {
        if (ctx.state === 'running' && this.bgmOn) this._schedule();
      });
    }
  }
}

export const invitationAudio = new InvitationAudio();
