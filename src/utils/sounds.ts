function playMp3(path: string): void {
  if (typeof window === 'undefined') return;
  try {
    const audio = new Audio(path);
    audio.volume = 0.9;
    audio.play().catch(() => {});
  } catch {
    // Ignore if audio playback is blocked
  }
}

export function playCorrectSound(): void {
  playMp3('/assets/sounds/Right.mp3');
}

export function playWrongSound(): void {
  playMp3('/assets/sounds/Wrong.mp3');
}

export function playWinSound(): void {
  playMp3('/assets/sounds/Right.mp3');
}
