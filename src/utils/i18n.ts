import { BilingualText, LanguageMode } from '../types/app';

export function getDisplayText(text: BilingualText, mode: LanguageMode): string {
  if (mode === 'hi') return text.hi;
  if (mode === 'hi-en') return text.hinglish ?? text.en;
  return text.en;
}

export function getSpeechText(text: BilingualText, mode: LanguageMode): string {
  if (mode === 'en') return text.en;
  return text.hi;
}

export function getSpeechLang(mode: LanguageMode): string {
  return mode === 'en' ? 'en-IN' : 'hi-IN';
}

export function speakText(text: string, lang: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    if (synth.paused) synth.resume();
    const normalizedText = lang.toLowerCase().startsWith('hi')
      ? text.replace(/₹\s*(\d+)/g, '$1 rupaye')
      : text.replace(/₹\s*(\d+)/g, '$1 rupees');
    const utterance = new SpeechSynthesisUtterance(normalizedText);
    utterance.lang = lang;
    utterance.rate = 0.92;
    const voices = synth.getVoices();
    const localMatch =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(lang.split('-')[0].toLowerCase())) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (localMatch) {
      utterance.voice = localMatch;
    }
    synth.speak(utterance);
  } catch {
    // Missing voice support must not block play
  }
}

export function stopSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}
