let audioCtx: AudioContext | null = null;
let droneNodes: any = null;

export function startAmbientSynth(vol: number = 0.5) {
  audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const master = audioCtx.createGain();
  master.gain.setValueAtTime(vol * 0.1, audioCtx.currentTime);
  const osc = audioCtx.createOscillator();
  osc.frequency.setValueAtTime(220, audioCtx.currentTime);
  osc.connect(master);
  master.connect(audioCtx.destination);
  osc.start();
  droneNodes = { osc, master };
}

export function stopAmbientSynth() {
  if (droneNodes) {
    try { droneNodes.osc.stop(); } catch(e) {}
    droneNodes = null;
  }
}