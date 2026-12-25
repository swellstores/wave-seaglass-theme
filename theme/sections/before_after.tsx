import type { ImageData } from 'ui-kit';
import { Container, Eyebrow, Heading, Image, sectionColours, Text } from 'ui-kit';

// The merchant's own results: pairs of photos joined into one frame with a hairline between them, each half labeled
// (Before / After by default, or "Week 1" / "Week 6"), the pair's caption (the treatment, how many sessions) under it
// and the merchant's small print under them all (results vary). Side by side on a phone too, so the two stay
// comparable. Only pairs with both photos show; nothing without one. Its settings match the single-product theme's
// before_after, so one Core section can later serve both.
export const schema = {
  label: 'Before and after',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    {
      id: 'pairs', type: 'list', label: 'Pairs of photos', max: 3,
      item: [
        { id: 'before', type: 'image', label: 'Before' },
        { id: 'after', type: 'image', label: 'After' },
        { id: 'before_label', type: 'text', label: 'Before label', default: 'Before' },
        { id: 'after_label', type: 'text', label: 'After label', default: 'After' },
        { id: 'caption', type: 'text', label: 'Caption' },
      ],
      default: [],
    },
    { id: 'shape', type: 'select', label: 'Photo shape', options: ['square', 'portrait', 'landscape'], default: 'portrait' },
    { id: 'note', type: 'text', label: 'Small print under the photos' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .ba-list { display: grid; gap: var(--uk-space-7) var(--uk-space-6); margin: 0 auto; padding: 0; list-style: none; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); }
& .ba-frame { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 3px; overflow: hidden; border-radius: var(--uk-radius-image, var(--uk-radius-lg)); background: var(--uk-color-bg); }
& .ba-frame .uk-media { border-radius: 0; }
& .ba-tag { position: absolute; bottom: 12px; padding: 5px 12px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-bg) 88%, transparent); font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--uk-color-heading); }
& .ba-tag--before { inset-inline-start: 12px; }
& .ba-tag--after { inset-inline-end: 12px; }
& .ba-caption { margin: var(--uk-space-3) 0 0; font-family: var(--uk-font-heading); font-size: var(--uk-heading-sm); text-align: center; color: var(--uk-color-heading); }
`;

type Pair = { before?: ImageData | null; after?: ImageData | null; before_label?: string; after_label?: string; caption?: string };
type Props = {
  eyebrow?: string; heading?: string; intro?: string; pairs?: Pair[]; shape?: string; note?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

const RATIO: Record<string, string> = { square: '1 / 1', portrait: '4 / 5', landscape: '4 / 3' };

export default function BeforeAfter({ eyebrow, heading, intro, pairs = [], shape = 'portrait', note, tone = 'page', ...colours }: Props) {
  const shown = (Array.isArray(pairs) ? pairs : []).filter((p) => p && p.before?.url && p.after?.url);
  if (!shown.length) return null;
  const ratio = RATIO[shape] ?? RATIO.portrait;
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        {eyebrow || heading || intro ? (
          <div style={{ maxWidth: 720, margin: '0 auto var(--uk-space-7)', textAlign: 'center' }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading level={2}>{heading}</Heading> : null}
            {intro ? <Text size="lg" tone="muted">{intro}</Text> : null}
          </div>
        ) : null}
        <ul className="ba-list" style={{ maxWidth: shown.length > 1 ? undefined : 760 }}>
          {shown.map((p, i) => (
            <li key={i}>
              <figure style={{ margin: 0 }}>
                <div className="ba-frame">
                  <div className="uk-media" style={{ aspectRatio: ratio }}><Image image={p.before!} alt={p.before!.alt || p.before_label || ''} sizes="(max-width: 900px) 50vw, 300px" /></div>
                  <div className="uk-media" style={{ aspectRatio: ratio }}><Image image={p.after!} alt={p.after!.alt || p.after_label || ''} sizes="(max-width: 900px) 50vw, 300px" /></div>
                  {p.before_label ? <span className="ba-tag ba-tag--before" aria-hidden="true">{p.before_label}</span> : null}
                  {p.after_label ? <span className="ba-tag ba-tag--after" aria-hidden="true">{p.after_label}</span> : null}
                </div>
                {p.caption ? <figcaption className="ba-caption">{p.caption}</figcaption> : null}
              </figure>
            </li>
          ))}
        </ul>
        {note ? <p style={{ maxWidth: 720, margin: 'var(--uk-space-6) auto 0', fontSize: 'var(--uk-text-xs)', textAlign: 'center', color: 'var(--uk-color-text-muted)' }}>{note}</p> : null}
      </Container>
    </section>
  );
}
