// Procedural Web Audio API sound effects - zero external audio files required!

let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (AudioContextClass) {
      audioCtx = new AudioContextClass()
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function playClickSound() {
  const ctx = getAudioContext()
  if (!ctx) return
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(800, ctx.currentTime)
  osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.08)
  gain.gain.setValueAtTime(0.15, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start()
  osc.stop(ctx.currentTime + 0.08)
}

export function playChimeSound() {
  const ctx = getAudioContext()
  if (!ctx) return
  const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const startTime = ctx.currentTime + i * 0.08
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, startTime)
    gain.gain.setValueAtTime(0.12, startTime)
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.5)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(startTime)
    osc.stop(startTime + 0.5)
  })
}

export function playCoffeeSound() {
  const ctx = getAudioContext()
  if (!ctx) return
  // White noise burst for espresso steam + high pitch beep
  const bufferSize = ctx.sampleRate * 1.2
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.4))
  }
  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(1400, ctx.currentTime)
  filter.Q.setValueAtTime(3, ctx.currentTime)
  
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.2, ctx.currentTime)
  gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 1.2)
  
  noise.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)
  noise.start()

  // Pleasant beep at end
  setTimeout(() => {
    if (!ctx) return
    const beep = ctx.createOscillator()
    const beepGain = ctx.createGain()
    beep.type = 'sine'
    beep.frequency.setValueAtTime(1046.5, ctx.currentTime)
    beepGain.gain.setValueAtTime(0.1, ctx.currentTime)
    beepGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3)
    beep.connect(beepGain)
    beepGain.connect(ctx.destination)
    beep.start()
    beep.stop(ctx.currentTime + 0.3)
  }, 1000)
}
