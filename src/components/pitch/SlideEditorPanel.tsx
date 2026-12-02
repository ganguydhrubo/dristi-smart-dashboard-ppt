import { useState, type FormEvent } from 'react';
import { Plus, RotateCcw, Trash2, X } from 'lucide-react';
import type { PitchSlide } from '../../types/pitchDeck';

interface SlideEditorPanelProps {
  slide: PitchSlide;
  onUpdateField: (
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
  ) => void;
  onUpdateBullet: (
    bulletId: string,
    patch: { label?: string; detail?: string; tag?: string }
  ) => void;
  onAddBullet: (label: string, detail: string) => void;
  onRemoveBullet: (bulletId: string) => void;
  onResetSlide: () => void;
  onClose: () => void;
}

export function SlideEditorPanel({
  slide,
  onUpdateField,
  onUpdateBullet,
  onAddBullet,
  onRemoveBullet,
  onResetSlide,
  onClose,
}: SlideEditorPanelProps) {
  const [newLabel, setNewLabel] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [bulletError, setBulletError] = useState('');

  const handleAddBullet = (e: FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newDetail.trim()) {
      setBulletError('Provide both a point title and description.');
      return;
    }
    setBulletError('');
    onAddBullet(newLabel, newDetail);
    setNewLabel('');
    setNewDetail('');
  };

  return (
    <aside
      aria-label="Slide Content Editor"
      data-testid="slide-editor-panel"
      className="w-[340px] shrink-0 bg-[#F7F5EF] border-l border-[#D4CFC3] flex flex-col h-full overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#D4CFC3] flex items-center justify-between gap-2 bg-[#F1EFE8]">
        <div>
          <h2 className="font-display text-[13.5px] font-bold text-[#141412]">
            Edit Slide {String(slide.number).padStart(2, '0')}
          </h2>
          <p className="font-mono text-[10px] text-[#5C5951]">Changes save live to preview</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onResetSlide}
            aria-label="Reset current slide to defaults"
            title="Reset slide"
            className="p-1.5 rounded-md border border-[#C9C4B8] text-[#3F3D38] hover:bg-[#E5E2D9] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close slide editor"
            className="p-1.5 rounded-md border border-[#C9C4B8] text-[#3F3D38] hover:bg-[#E5E2D9] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Editor Fields */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div>
          <label
            htmlFor="slide-kicker-input"
            className="block font-mono text-[10.5px] uppercase text-[#55524B] mb-1"
          >
            Section Kicker
          </label>
          <input
            id="slide-kicker-input"
            type="text"
            value={slide.kicker}
            onChange={(e) => onUpdateField({ kicker: e.target.value })}
            className="w-full px-2.5 py-1.5 text-[12.5px] bg-white border border-[#CCC7BB] rounded-md text-[#141412] focus:outline-2 focus:outline-[#141412]"
          />
        </div>

        <div>
          <label
            htmlFor="slide-title-input"
            className="block font-mono text-[10.5px] uppercase text-[#55524B] mb-1"
          >
            Slide Headline
          </label>
          <textarea
            id="slide-title-input"
            rows={2}
            value={slide.title}
            onChange={(e) => onUpdateField({ title: e.target.value })}
            className="w-full px-2.5 py-1.5 text-[12.5px] font-medium bg-white border border-[#CCC7BB] rounded-md text-[#141412] focus:outline-2 focus:outline-[#141412]"
          />
        </div>

        <div>
          <label
            htmlFor="slide-subtitle-input"
            className="block font-mono text-[10.5px] uppercase text-[#55524B] mb-1"
          >
            Subtitle / Summary
          </label>
          <textarea
            id="slide-subtitle-input"
            rows={3}
            value={slide.subtitle}
            onChange={(e) => onUpdateField({ subtitle: e.target.value })}
            className="w-full px-2.5 py-1.5 text-[12px] bg-white border border-[#CCC7BB] rounded-md text-[#141412] focus:outline-2 focus:outline-[#141412]"
          />
        </div>

        <div>
          <label
            htmlFor="slide-epistemic-input"
            className="block font-mono text-[10.5px] uppercase text-[#55524B] mb-1"
          >
            Data Classification Note
          </label>
          <input
            id="slide-epistemic-input"
            type="text"
            value={slide.epistemicNote}
            onChange={(e) => onUpdateField({ epistemicNote: e.target.value })}
            className="w-full px-2.5 py-1.5 text-[12px] bg-white border border-[#CCC7BB] rounded-md text-[#141412] focus:outline-2 focus:outline-[#141412]"
          />
        </div>

        {/* Editable Bullet Points */}
        <div className="pt-2 border-t border-[#D4CFC3]">
          <p className="font-mono text-[10.5px] uppercase text-[#55524B] mb-2">
            Key Points ({slide.bullets.length})
          </p>
          <div className="space-y-2.5">
            {slide.bullets.map((b, idx) => (
              <div
                key={b.id}
                className="p-2.5 rounded-md border border-[#D4CFC3] bg-white space-y-1.5"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <input
                    type="text"
                    aria-label={`Point ${idx + 1} title`}
                    value={b.label}
                    onChange={(e) => onUpdateBullet(b.id, { label: e.target.value })}
                    className="flex-1 min-w-0 px-2 py-1 text-[12px] font-semibold bg-[#FAF9F5] border border-[#DBD6CB] rounded text-[#141412]"
                  />
                  <button
                    type="button"
                    onClick={() => onRemoveBullet(b.id)}
                    aria-label={`Remove point: ${b.label}`}
                    className="p-1 text-[#66635B] hover:text-[#141412] hover:bg-[#ECE9E0] rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  aria-label={`Point ${idx + 1} description`}
                  value={b.detail}
                  onChange={(e) => onUpdateBullet(b.id, { detail: e.target.value })}
                  className="w-full px-2 py-1 text-[11.5px] bg-[#FAF9F5] border border-[#DBD6CB] rounded text-[#363530]"
                />
              </div>
            ))}
          </div>

          {/* Add New Bullet Form */}
          <form onSubmit={handleAddBullet} className="mt-3 p-2.5 rounded-md border border-dashed border-[#BDB8AC] bg-[#F2F0E9] space-y-1.5" noValidate>
            <input
              type="text"
              value={newLabel}
              onChange={(e) => {
                setNewLabel(e.target.value);
                if (bulletError) setBulletError('');
              }}
              placeholder="New point title..."
              aria-label="New slide point title"
              className="w-full px-2 py-1 text-[12px] bg-white border border-[#CCC7BB] rounded text-[#141412]"
            />
            <input
              type="text"
              value={newDetail}
              onChange={(e) => {
                setNewDetail(e.target.value);
                if (bulletError) setBulletError('');
              }}
              placeholder="Supporting detail..."
              aria-label="New slide point detail"
              className="w-full px-2 py-1 text-[12px] bg-white border border-[#CCC7BB] rounded text-[#141412]"
            />
            {bulletError && (
              <p role="alert" className="text-[10.5px] font-mono text-[#141412]">
                {bulletError}
              </p>
            )}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1 py-1.5 text-[11.5px] font-semibold bg-[#141412] text-[#F5F4EF] rounded hover:bg-[#2C2C28] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Point</span>
            </button>
          </form>
        </div>

        {/* Callout & Citation */}
        {slide.calloutText !== undefined && (
          <div className="pt-2 border-t border-[#D4CFC3]">
            <label
              htmlFor="slide-callout-input"
              className="block font-mono text-[10.5px] uppercase text-[#55524B] mb-1"
            >
              Highlight Callout
            </label>
            <textarea
              id="slide-callout-input"
              rows={3}
              value={slide.calloutText}
              onChange={(e) => onUpdateField({ calloutText: e.target.value })}
              className="w-full px-2.5 py-1.5 text-[12px] bg-white border border-[#CCC7BB] rounded-md text-[#141412]"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="slide-notes-input"
            className="block font-mono text-[10.5px] uppercase text-[#55524B] mb-1"
          >
            Speaker Notes
          </label>
          <textarea
            id="slide-notes-input"
            rows={3}
            value={slide.speakerNotes}
            onChange={(e) => onUpdateField({ speakerNotes: e.target.value })}
            className="w-full px-2.5 py-1.5 text-[12px] bg-white border border-[#CCC7BB] rounded-md text-[#141412]"
          />
        </div>
      </div>
    </aside>
  );
}
