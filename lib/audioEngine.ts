// Real-time Web Audio API Polyphonic Soul-Ballad Synthesizer
// Generates warm acoustic-style Rhodes/piano voicings, string pads, bassline, and expressive lead melody.

import type { Track } from './data';

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class AstridAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private delayNode: DelayNode | null = null;
  private isPlaying = false;
  private currentTrack: Track | null = null;
  private currentTimeSec = 0;
  private schedulerId: number | null = null;
  private lastTickTime = 0;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private volume = 0.78;
  private onTimeUpdate?: (timeSec: number) => void;
  private onTrackEnd?: () => void;

  public initContext(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.82;

      // Subtle warm studio delay/reverb tail
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.28;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.24;
      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 1800;

      this.delayNode.connect(wetFilter);
      wetFilter.connect(feedback);
      feedback.connect(this.delayNode);
      wetFilter.connect(this.masterGain);

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public setCallbacks(
    onTimeUpdate: (timeSec: number) => void,
    onTrackEnd: () => void
  ): void {
    this.onTimeUpdate = onTimeUpdate;
    this.onTrackEnd = onTrackEnd;
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public loadTrack(track: Track, startSec = 0): void {
    this.currentTrack = track;
    this.currentTimeSec = startSec;
    this.stepIndex = Math.floor(startSec * 2) % 16;
  }

  public seek(sec: number): void {
    if (!this.currentTrack) return;
    this.currentTimeSec = Math.max(0, Math.min(this.currentTrack.durationSec, sec));
    this.stepIndex = Math.floor(this.currentTimeSec * 2) % 16;
    this.onTimeUpdate?.(this.currentTimeSec);
  }

  public play(track?: Track): void {
    if (track && track.id !== this.currentTrack?.id) {
      this.loadTrack(track, 0);
    }
    if (!this.currentTrack) return;

    this.initContext();
    if (!this.ctx) return;

    this.isPlaying = true;
    this.lastTickTime = performance.now();
    this.nextNoteTime = this.ctx.currentTime + 0.05;

    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
    }

    this.schedulerId = window.setInterval(() => {
      this.tick();
    }, 50);
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
  }

  public getFrequencyData(targetArray: Uint8Array<ArrayBuffer>): void {
    if (this.analyser && this.isPlaying) {
      this.analyser.getByteFrequencyData(targetArray);
    } else {
      targetArray.fill(0);
    }
  }

  private tick(): void {
    if (!this.isPlaying || !this.ctx || !this.currentTrack) return;

    const nowMs = performance.now();
    const deltaSec = (nowMs - this.lastTickTime) / 1000;
    this.lastTickTime = nowMs;

    this.currentTimeSec += deltaSec;
    if (this.currentTimeSec >= this.currentTrack.durationSec) {
      this.currentTimeSec = this.currentTrack.durationSec;
      this.onTimeUpdate?.(this.currentTimeSec);
      this.pause();
      this.onTrackEnd?.();
      return;
    }

    this.onTimeUpdate?.(this.currentTimeSec);

    const stepDuration = 60 / this.currentTrack.tempoBpm / 2; // eighth-note pulse
    while (this.nextNoteTime < this.ctx.currentTime + 0.14) {
      this.scheduleStep(this.stepIndex, this.nextNoteTime, stepDuration);
      this.nextNoteTime += stepDuration;
      this.stepIndex = (this.stepIndex + 1) % 16;
    }
  }

  private scheduleStep(step: number, time: number, stepDur: number): void {
    if (!this.ctx || !this.masterGain || !this.delayNode || !this.currentTrack) return;

    const { chords, melody, bass } = this.currentTrack;

    // 1. Warm Electric Piano / Pad Chord on every 4 eighth-notes (downbeats)
    if (step % 4 === 0) {
      const chordIdx = Math.floor(step / 4) % chords.length;
      const chord = chords[chordIdx];
      chord.forEach((midi, idx) => {
        this.triggerRhodesVoice(midi, time + idx * 0.025, stepDur * 3.8, 0.085);
      });
    }

    // 2. Deep Warm Bass on beats 0, 2, 4, 6...
    if (step % 2 === 0) {
      const bassIdx = Math.floor(step / 2) % bass.length;
      this.triggerBassVoice(bass[bassIdx], time, stepDur * 1.85, 0.14);
    }

    // 3. Expressive Soul Vocal-Style Synth Lead on melodic phrasing
    const melodyMidi = melody[step % melody.length];
    if (step % 2 === 0 || step % 4 === 3) {
      this.triggerLeadVoice(melodyMidi, time, stepDur * 1.6, 0.095);
    }

    // 4. Soft brushed shaker texture for organic groove
    if (step % 2 === 1) {
      this.triggerSoftBrush(time, 0.015);
    }
  }

  private triggerRhodesVoice(midi: number, time: number, duration: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;
    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    const freq = midiToFreq(midi);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq * 2, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, time);
    filter.frequency.exponentialRampToValueAtTime(520, time + duration);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.22;

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peakGain, time + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(time);
    subOsc.start(time);
    osc.stop(time + duration + 0.05);
    subOsc.stop(time + duration + 0.05);
  }

  private triggerBassVoice(midi: number, time: number, duration: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, time);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peakGain, time + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + duration + 0.05);
  }

  private triggerLeadVoice(midi: number, time: number, duration: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    // Subtle vocal vibrato
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(4.8, time);
    lfoGain.gain.setValueAtTime(2.5, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, time);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peakGain, time + 0.09);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    lfo.start(time);
    osc.start(time);
    lfo.stop(time + duration + 0.05);
    osc.stop(time + duration + 0.05);
  }

  private triggerSoftBrush(time: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.06);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 4200;
    filter.Q.value = 1.4;

    const env = this.ctx.createGain();
    env.gain.value = peakGain;

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    noise.start(time);
  }

  public destroy(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
