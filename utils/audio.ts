
// Web Audio API Context for procedural sound generation
// This avoids needing external assets and allows for dynamic sound shaping

export class AudioEngine {
  private ctx: AudioContext | null = null;
  // Removed ambient oscillators to prevent annoying drone

  constructor() {
    // Context is initialized on first user interaction to comply with browser autoplay policies
  }

  init() {
    if (this.ctx) return;
    const AudioContextClass = (window.AudioContext || (window as any).webkitAudioContext);
    this.ctx = new AudioContextClass();
    // No longer starting ambient loop automatically
  }

  playSparkle() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    
    // Magical chime sound (Arpeggio)
    [0, 1, 2, 3].forEach(i => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      
      // High frequency chimes
      osc.frequency.value = 1200 + (Math.random() * 1000);
      osc.type = 'triangle'; // Brighter than sine
      
      gain.gain.setValueAtTime(0, t + (i * 0.1));
      gain.gain.linearRampToValueAtTime(0.02, t + (i * 0.1) + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, t + (i * 0.1) + 1.5);
      
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      
      osc.start(t + (i * 0.1));
      osc.stop(t + 2.5);
    });
  }

  playLiquidInteraction() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    
    // "Coin Drop" / Metallic "Ting" Sound
    // High pitched sine waves with inharmonic ratios create a metallic texture
    // Simulates a silver coin hitting a stone basin

    const baseFreq = 2200 + (Math.random() * 200); // Slight variation for realism

    // Partial 1: Fundamental (The main "Ping")
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.value = baseFreq;
    
    gain1.gain.setValueAtTime(0, t);
    gain1.gain.linearRampToValueAtTime(0.08, t + 0.002); // Very sharp attack (Hard surface hit)
    gain1.gain.exponentialRampToValueAtTime(0.001, t + 1.5); // Long clean ring
    
    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);
    osc1.start(t);
    osc1.stop(t + 1.6);

    // Partial 2: Inharmonic overtone (The "Metal" character)
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.value = baseFreq * 1.58; // Non-integer ratio creates metallic dissonance
    
    gain2.gain.setValueAtTime(0, t);
    gain2.gain.linearRampToValueAtTime(0.06, t + 0.002);
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 1.0); // Slightly shorter decay
    
    osc2.connect(gain2);
    gain2.connect(this.ctx.destination);
    osc2.start(t);
    osc2.stop(t + 1.1);
    
    // Partial 3: Subtle impact click (The physical touch)
    const osc3 = this.ctx.createOscillator();
    const gain3 = this.ctx.createGain();
    osc3.type = 'triangle';
    osc3.frequency.value = 4500;
    
    gain3.gain.setValueAtTime(0.04, t);
    gain3.gain.exponentialRampToValueAtTime(0.001, t + 0.05); // Instant decay
    
    osc3.connect(gain3);
    gain3.connect(this.ctx.destination);
    osc3.start(t);
    osc3.stop(t + 0.1);
  }

  playUnlockSuccess() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // A rising magical chord (D Major Arpeggio)
    [587.33, 739.99, 880.00, 1174.66].forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      
      osc.frequency.value = freq;
      osc.type = 'sine';
      
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.05, t + 0.1 + (i*0.05)); // Fast attack
      gain.gain.exponentialRampToValueAtTime(0.001, t + 3); // Long release
      
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      
      osc.start(t);
      osc.stop(t + 3);
    });
  }
}

export const audio = new AudioEngine();