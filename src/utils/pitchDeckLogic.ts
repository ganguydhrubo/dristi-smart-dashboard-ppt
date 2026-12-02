import type { PitchSlide } from '../types/pitchDeck';

export const PITCH_DECK_STORAGE_KEY = 'dristi_pitch_deck_v1';

export function navigateSlideIndex(
  currentIndex: number,
  delta: number,
  totalSlides: number
): number {
  if (totalSlides <= 0) return 0;
  const next = currentIndex + delta;
  if (next < 0) return 0;
  if (next >= totalSlides) return totalSlides - 1;
  return next;
}

export function updateSlideFields(
  slides: PitchSlide[],
  slideId: string,
  patch: Partial<
    Pick<
      PitchSlide,
      | 'kicker'
      | 'title'
      | 'subtitle'
      | 'epistemicNote'
      | 'calloutTitle'
      | 'calloutText'
      | 'citation'
      | 'speakerNotes'
    >
  >
): PitchSlide[] {
  return slides.map((slide) =>
    slide.id === slideId ? { ...slide, ...patch } : slide
  );
}

export function updateSlideBullet(
  slides: PitchSlide[],
  slideId: string,
  bulletId: string,
  patch: { label?: string; detail?: string; tag?: string }
): PitchSlide[] {
  return slides.map((slide) => {
    if (slide.id !== slideId) return slide;
    return {
      ...slide,
      bullets: slide.bullets.map((b) =>
        b.id === bulletId ? { ...b, ...patch } : b
      ),
    };
  });
}

export function addSlideBullet(
  slides: PitchSlide[],
  slideId: string,
  label: string,
  detail: string,
  now = Date.now()
): PitchSlide[] {
  const cleanLabel = label.trim();
  const cleanDetail = detail.trim();
  if (!cleanLabel || !cleanDetail) return slides;

  return slides.map((slide) => {
    if (slide.id !== slideId) return slide;
    return {
      ...slide,
      bullets: [
        ...slide.bullets,
        {
          id: `${slideId}-b-${now}-${Math.random().toString(36).slice(2, 5)}`,
          label: cleanLabel,
          detail: cleanDetail,
        },
      ],
    };
  });
}

export function removeSlideBullet(
  slides: PitchSlide[],
  slideId: string,
  bulletId: string
): PitchSlide[] {
  return slides.map((slide) => {
    if (slide.id !== slideId) return slide;
    return {
      ...slide,
      bullets: slide.bullets.filter((b) => b.id !== bulletId),
    };
  });
}

export function parseStoredSlides(
  raw: string | null,
  fallback: PitchSlide[]
): PitchSlide[] {
  if (!raw) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      !Array.isArray(parsed) ||
      parsed.length === 0 ||
      (fallback.length > 0 && parsed.length !== fallback.length)
    ) {
      return fallback;
    }
    const valid = parsed.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as PitchSlide).id === 'string' &&
        typeof (item as PitchSlide).title === 'string' &&
        Array.isArray((item as PitchSlide).bullets)
    );
    return valid ? (parsed as PitchSlide[]) : fallback;
  } catch {
    return fallback;
  }
}

export function exportDeckAsMarkdown(slides: PitchSlide[]): string {
  return slides
    .map((s) => {
      const lines = [
        `# Slide ${String(s.number).padStart(2, '0')}: ${s.title}`,
        `*${s.kicker}* — ${s.epistemicNote}`,
        '',
        s.subtitle,
        '',
        ...s.bullets.map(
          (b) => `- **${b.label}${b.tag ? ` [${b.tag}]` : ''}**: ${b.detail}`
        ),
      ];
      if (s.calloutTitle && s.calloutText) {
        lines.push('', `> **${s.calloutTitle}**: ${s.calloutText}`);
      }
      if (s.citation) {
        lines.push('', `Sources: ${s.citation}`);
      }
      if (s.speakerNotes) {
        lines.push('', `Speaker Notes: ${s.speakerNotes}`);
      }
      return lines.join('\n');
    })
    .join('\n\n---\n\n');
}
