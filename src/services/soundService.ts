class SoundService {
  private audioCtx: AudioContext | null = null;

  private initAudio() {
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
  }

  // Play synthetic pleasant sound based on type and volume
  public play(type: "soft" | "chime" | "focus" | "bell" | "success" | "break", volume: number = 0.5) {
    try {
      this.initAudio();
      if (!this.audioCtx) return;

      const now = this.audioCtx.currentTime;
      const masterGain = this.audioCtx.createGain();
      masterGain.gain.setValueAtTime(Math.max(0.01, Math.min(1, volume * 0.4)), now);
      masterGain.connect(this.audioCtx.destination);

      if (type === "soft") {
        // Soft mellow notification (warm sine waves)
        const osc1 = this.audioCtx.createOscillator();
        const osc2 = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(440, now); // A4
        osc1.frequency.exponentialRampToValueAtTime(554.37, now + 0.15); // C#5

        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(659.25, now); // E5
        osc2.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.6, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(masterGain);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.55);
        osc2.stop(now + 0.55);
      } else if (type === "chime") {
        // Gentle dual-tone glass chime
        const freqs = [587.33, 880, 1174.66]; // D5, A5, D6
        freqs.forEach((freq, i) => {
          const osc = this.audioCtx!.createOscillator();
          const gain = this.audioCtx!.createGain();
          const startTime = now + i * 0.08;

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, startTime);

          gain.gain.setValueAtTime(0.01, startTime);
          gain.gain.linearRampToValueAtTime(0.4, startTime + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.8);

          osc.connect(gain);
          gain.connect(masterGain);

          osc.start(startTime);
          osc.stop(startTime + 0.85);
        });
      } else if (type === "focus") {
        // Calming deep zen tone
        const osc = this.audioCtx.createOscillator();
        const sub = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(329.63, now); // E4
        osc.frequency.exponentialRampToValueAtTime(261.63, now + 0.4); // C4

        sub.type = "sine";
        sub.frequency.setValueAtTime(130.81, now); // C3

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.5, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

        osc.connect(gain);
        sub.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        sub.start(now);
        osc.stop(now + 0.95);
        sub.stop(now + 0.95);
      } else if (type === "bell") {
        // Clear Tibetan singing bowl / meditation chime
        const baseFreq = 528; // Solfeggio 528Hz clarity
        const harmonics = [1, 2.76, 5.4];
        harmonics.forEach((h, idx) => {
          const osc = this.audioCtx!.createOscillator();
          const gain = this.audioCtx!.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(baseFreq * h, now);

          const vol = 0.5 / (idx + 1);
          gain.gain.setValueAtTime(0.01, now);
          gain.gain.linearRampToValueAtTime(vol, now + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

          osc.connect(gain);
          gain.connect(masterGain);

          osc.start(now);
          osc.stop(now + 1.65);
        });
      } else if (type === "success") {
        // Uplifting major triad arpeggio
        const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
          const osc = this.audioCtx!.createOscillator();
          const gain = this.audioCtx!.createGain();
          const t = now + idx * 0.09;

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, t);

          gain.gain.setValueAtTime(0.01, t);
          gain.gain.linearRampToValueAtTime(0.35, t + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

          osc.connect(gain);
          gain.connect(masterGain);

          osc.start(t);
          osc.stop(t + 0.65);
        });
      } else if (type === "break") {
        // Gentle gong for break interval
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(392, now); // G4
        osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.6); // E4

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.5, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + 1.25);
      }
    } catch (err) {
      console.warn("Audio playback error:", err);
    }
  }
}

export const soundService = new SoundService();
