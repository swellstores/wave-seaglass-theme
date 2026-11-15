import { useId } from 'react';
import type { ImageData } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, Image, safeUrl, sectionColours } from 'ui-kit';

// The practice's approach in a few calm lines: a photo (an arch by default; without one, a drawn cairn of sea-glass
// stones in the store's colours) beside an eyebrow, heading, text, up to four points with icons (what makes a visit
// here what it is) and a link. The photo can sit on either side; on phones it comes first, shorter.
export const schema = {
  label: 'Story with photo',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'text', type: 'textarea', label: 'Text' },
    {
      id: 'points', type: 'list', label: 'Points', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['leaf', 'heart', 'droplet', 'sparkle', 'shield', 'clock', 'user', 'check'], default: 'leaf' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'image', type: 'image', label: 'Photo' },
    { id: 'image_side', type: 'select', label: 'Photo side', options: ['left', 'right'], default: 'left' },
    { id: 'shape', type: 'select', label: 'Photo shape', options: ['arch', 'rounded'], default: 'arch' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background colour' },
    { id: 'text_colour', type: 'color', label: 'Text colour' },
    { id: 'accent_colour', type: 'color', label: 'Accent colour' },
  ],
} as const;

export const styles = `
& .ss-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(32px, 7vw, 112px); align-items: center; }
& .ss-grid--right { grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); }
& .ss-grid--right .ss-media { order: 2; }
& .ss-media { aspect-ratio: 4 / 5; }
& .ss-arch { border-radius: 999px 999px var(--uk-radius-lg) var(--uk-radius-lg); }
& .ss-points { display: grid; gap: var(--uk-space-4); margin: var(--uk-space-6) 0 0; padding: var(--uk-space-5) 0 0; list-style: none; border-top: 1px solid var(--uk-color-line); }
& .ss-points li { display: flex; align-items: center; gap: 14px; font-size: var(--uk-text-md); color: var(--uk-color-ink); }
& .ss-dot { flex: none; display: inline-grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--uk-color-accent-soft); color: var(--uk-color-accent-strong); }
@media (max-width: 900px) {
  & .ss-grid, & .ss-grid--right { grid-template-columns: minmax(0, 1fr); }
  & .ss-grid--right .ss-media { order: 0; }
  & .ss-media { aspect-ratio: 1 / 1; width: 100%; max-width: 420px; margin: 0 auto; }
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    & .ss-words { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% entry 40%; }
  }
}
@keyframes rise { from { opacity: 0; transform: translateY(24px); } }
`;

type Point = { icon?: string; text?: string };
type Props = {
  eyebrow?: string; heading?: string; text?: string; points?: Point[]; link_label?: string; link_href?: string; image?: ImageData | null; image_side?: string; shape?: string;
  tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

const ICONS = ['leaf', 'heart', 'droplet', 'sparkle', 'shield', 'clock', 'user', 'check'] as const;
const iconOf = (v: unknown) => ((ICONS as readonly string[]).includes(v as string) ? (v as (typeof ICONS)[number]) : 'leaf');

// Smooth stones balanced over still water: drawn in the theme's colours.
function Stones() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--uk-color-muted-bg)' }} />
          <stop offset="1" style={{ stopColor: 'var(--uk-color-accent-soft)' }} />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--uk-color-accent)', stopOpacity: 0.5 }} />
          <stop offset="1" style={{ stopColor: 'var(--uk-color-accent-strong)', stopOpacity: 0.8 }} />
        </linearGradient>
      </defs>
      <rect width="400" height="500" style={{ fill: `url(#${id}a)` }} />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx="200" cy="330" rx={70 + i * 46} ry={22 + i * 15} style={{ fill: 'none', stroke: 'var(--uk-color-accent)', strokeWidth: 1.2, opacity: 0.32 - i * 0.05 }} />
      ))}
      <ellipse cx="200" cy="318" rx="62" ry="24" style={{ fill: `url(#${id}b)` }} />
      <ellipse cx="206" cy="282" rx="42" ry="16" style={{ fill: 'var(--uk-color-surface)' }} />
      <ellipse cx="197" cy="255" rx="26" ry="11" style={{ fill: `url(#${id}b)`, opacity: 0.85 }} />
      <ellipse cx="194" cy="278" rx="18" ry="4" style={{ fill: 'var(--uk-color-bg)', opacity: 0.7 }} />
    </svg>
  );
}

export default function StorySplit({ eyebrow, heading, text, points = [], link_label, link_href, image, image_side = 'left', shape = 'arch', tone = 'page', ...colours }: Props) {
  const list = (Array.isArray(points) ? points : []).filter((p) => p && p.text);
  const link = { href: link_label ? safeUrl(link_href) : undefined };
  if (!heading && !text && !list.length) return null;
  const photo = image && typeof image === 'object' && image.url ? image : null;
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        <div className={image_side === 'right' ? 'ss-grid ss-grid--right' : 'ss-grid'}>
          <div className={shape === 'rounded' ? 'uk-media ss-media' : 'uk-media ss-media ss-arch'}>
            {photo ? <Image image={photo} sizes="(max-width: 900px) 100vw, 45vw" /> : <Stones />}
          </div>
          <div className="ss-words">
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading level={2}>{heading}</Heading> : null}
            {text ? <p className="uk-text uk-text--lg uk-text--muted" style={{ margin: 0, whiteSpace: 'pre-line' }}>{text}</p> : null}
            {list.length ? (
              <ul className="ss-points">
                {list.map((p, i) => <li key={i}><span className="ss-dot"><Icon name={iconOf(p.icon)} size={18} /></span>{p.text}</li>)}
              </ul>
            ) : null}
            {link.href ? <p style={{ margin: 'var(--uk-space-6) 0 0' }}><a className="uk-link" href={link.href}>{link_label}</a></p> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
