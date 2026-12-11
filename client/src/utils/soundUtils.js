// Synthesized notification chime using Web Audio API
export const playMessageSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const now = ctx.currentTime;

    // Harmonic dual-tone chime (F#5 to C#6)
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(740, now); // F#5
    osc1.frequency.exponentialRampToValueAtTime(1108, now + 0.12); // C#6

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(554, now); // C#5
    osc2.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5

    gainNode.gain.setValueAtTime(0.08, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.45);
    osc2.stop(now + 0.45);

    setTimeout(() => {
      ctx.close();
    }, 600);
  } catch (err) {
    // Audio context may be muted or blocked by user gesture policy
  }
};
