import { BilingualText, LanguageMode } from '../types/app';

export function getDisplayText(text: BilingualText, mode: LanguageMode): string {
  if (mode === 'hi') return text.hi;
  if (mode === 'hi-en') return text.hinglish ?? text.en;
  return text.en;
}

export function getSpeechText(text: BilingualText, mode: LanguageMode): string {
  // 'en' speaks English; 'hi' and 'hi-en' speak Hindi
  return mode === 'en' ? text.en : text.hi;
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
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.92;
    const voices = synth.getVoices();
    const preferred =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(lang.split('-')[0].toLowerCase())) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (preferred) {
      utterance.voice = preferred;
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
