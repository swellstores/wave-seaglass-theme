import { useId } from 'react';
import type { ImageData, SiteInfo } from 'ui-kit';
import { Container, Eyebrow, Icon, Image, safeUrl, sectionColours } from 'ui-kit';

// The first screen, with the two paths the leading spa themes give a visitor: Book, or look at the treatments first.
// Split (the words beside a photo in an arch), overlay (the words over a full-width photo, on a shade) or centered (the
// words alone on a calm band). Without a photo it draws a cairn of sea-glass stones over still water, in the store's own
// colors, so a new store looks finished before it has photography. The heading is the store's name when left empty.
// The Book button links where the theme setting book_href says, unless it has a link of its own. A short details line
// (hours, where) can sit under the buttons.
export const schema = {
  label: 'Booking hero',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', help: 'Leave empty to use the store\'s name.' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'primary_label', type: 'text', label: 'Book button label', default: 'Book an appointment' },
    { id: 'primary_href', type: 'url', label: 'Book button link', help: 'Leave empty to use the Book link in the theme settings.' },
    { id: 'secondary_label', type: 'text', label: 'Second button label', default: 'View treatments' },
    { id: 'secondary_href', type: 'url', label: 'Second button link', default: '/products' },
    { id: 'details', type: 'text', label: 'Details line under the buttons', help: 'For example, hours and location.' },
    { id: 'image', type: 'image', label: 'Photo' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['split', 'overlay', 'centered'], default: 'split' },
    { id: 'shape', type: 'select', label: 'Photo shape', help: 'For the split layout.', options: ['arch', 'rounded'], default: 'arch' },
    { id: 'height', type: 'select', label: 'Height', help: 'For the overlay layout.', options: ['tall', 'medium', 'screen'], default: 'tall' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .bhero-title { margin: 0 0 var(--uk-space-4); overflow-wrap: anywhere; font-family: var(--uk-font-heading); font-weight: 400; font-size: var(--uk-heading-display); line-height: 1.02; letter-spacing: -.02em; color: var(--uk-color-heading); text-wrap: balance; }
& .bhero-arch { aspect-ratio: 4 / 5; border-radius: 999px 999px var(--uk-radius-lg) var(--uk-radius-lg); }
& .bhero-round { aspect-ratio: 4 / 5; border-radius: var(--uk-radius-image, var(--uk-radius-lg)); }
& .bhero-details { display: inline-flex; align-items: center; gap: 8px; margin: var(--uk-space-5) 0 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .bhero-overlay .bhero-title, & .bhero-overlay .bhero-details, & .bhero-overlay .uk-eyebrow { color: inherit; }
@media (max-width: 900px) {
  & .bhero-title { font-size: clamp(40px, 11vw, 56px); }
  & .bhero-round { aspect-ratio: 4 / 3; }
  & .bhero-arch { aspect-ratio: 1 / 1; width: 100%; max-width: 420px; margin: 0 auto; }
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    & .bhero-media img, & .bhero-media svg { animation: drift linear both; animation-timeline: view(); animation-range: exit 0% exit 100%; }
  }
}
@keyframes drift { to { transform: scale(1.06) translateY(4%); } }
`;

type Props = {
  site?: SiteInfo; eyebrow?: string; heading?: string; intro?: string; primary_label?: string; primary_href?: string; secondary_label?: string; secondary_href?: string;
  details?: string; image?: ImageData | null; layout?: string; shape?: string; height?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

// A cairn of smooth stones balanced over still water, under a pale sun: drawn in the theme's colors.
function Cairn() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const fill = (n: string) => `url(#${id}${n})`;
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--uk-color-accent-soft)' }} />
          <stop offset="1" style={{ stopColor: 'var(--uk-color-muted-bg)' }} />
        </linearGradient>
        <linearGradient id={`${id}stone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--uk-color-surface)' }} />
          <stop offset="1" style={{ stopColor: 'var(--uk-color-tile)' }} />
        </linearGradient>
        <linearGradient id={`${id}deep`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--uk-color-accent)', stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: 'var(--uk-color-accent-strong)', stopOpacity: 0.85 }} />
        </linearGradient>
      </defs>
      <rect width="400" height="500" style={{ fill: fill('sky') }} />
      <circle cx="292" cy="118" r="58" style={{ fill: 'var(--uk-color-surface)', opacity: 0.75 }} />
      <rect y="372" width="400" height="128" style={{ fill: 'var(--uk-color-accent)', opacity: 0.12 }} />
      {[392, 414, 438, 466].map((y, i) => (
        <ellipse key={y} cx="200" cy={y} rx={150 + i * 40} ry={6 + i * 3} style={{ fill: 'none', stroke: 'var(--uk-color-accent)', strokeWidth: 1.2, opacity: 0.28 - i * 0.05 }} />
      ))}
      <ellipse cx="200" cy="372" rx="118" ry="16" style={{ fill: 'var(--uk-color-accent-strong)', opacity: 0.16 }} />
      <ellipse cx="200" cy="344" rx="104" ry="34" style={{ fill: fill('deep') }} />
      <ellipse cx="206" cy="290" rx="80" ry="27" style={{ fill: fill('stone') }} />
      <ellipse cx="194" cy="244" rx="62" ry="22" style={{ fill: fill('deep'), opacity: 0.8 }} />
      <ellipse cx="203" cy="206" rx="44" ry="17" style={{ fill: fill('stone') }} />
      <ellipse cx="198" cy="176" rx="27" ry="12" style={{ fill: 'var(--uk-color-accent)', opacity: 0.5 }} />
      <ellipse cx="186" cy="282" rx="34" ry="6" style={{ fill: 'var(--uk-color-surface)', opacity: 0.55 }} />
      <ellipse cx="192" cy="200" rx="18" ry="4" style={{ fill: 'var(--uk-color-surface)', opacity: 0.6 }} />
    </svg>
  );
}

export default function BookingHero({
  site, eyebrow, heading, intro, primary_label, primary_href, secondary_label, secondary_href, details, image, layout = 'split', shape = 'arch', height = 'tall', ...colours
}: Props) {
  const title = heading || site?.store.name || '';
  // the Book button's own link, else the theme's Book link (its default without theme settings in the site data)
  const book = site?.theme_settings?.book_href;
  const primary = primary_href || (typeof book === 'string' ? book : '/pages/book');
  const link = { primary: primary_label ? safeUrl(primary) : undefined, secondary: secondary_label ? safeUrl(secondary_href) : undefined };
  const photo = image && typeof image === 'object' && image.url ? image : null;
  const overlay = layout === 'overlay';
  const centred = layout === 'centered';
  const words = (
    <div style={{ maxWidth: centred || overlay ? '44rem' : '34rem', margin: centred || overlay ? '0 auto' : undefined, textAlign: centred || overlay ? 'center' : undefined }}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {title ? <h1 className="bhero-title">{title}</h1> : null}
      {intro ? <p className="uk-text uk-text--lg" style={{ margin: centred || overlay ? '0 auto' : 0, color: overlay ? 'inherit' : 'var(--uk-color-text-muted)', opacity: overlay ? 0.92 : undefined }}>{intro}</p> : null}
      {link.primary || link.secondary ? (
        <div className="uk-cluster" style={{ marginTop: 'var(--uk-space-6)', justifyContent: centred || overlay ? 'center' : undefined }}>
          {link.primary ? <a className={overlay ? 'uk-button uk-button--inverse' : 'uk-button uk-button--primary'} href={link.primary}>{primary_label}</a> : null}
          {link.secondary ? <a className="uk-button uk-button--secondary" href={link.secondary} style={{ color: overlay ? '#ffffff' : undefined }}>{secondary_label}</a> : null}
        </div>
      ) : null}
      {details ? <p className="bhero-details"><Icon name="clock" size={16} />{details}</p> : null}
    </div>
  );

  if (overlay) {
    const minHeight = height === 'screen' ? 'min(100svh, 980px)' : height === 'medium' ? 'clamp(420px, 60vh, 620px)' : 'clamp(520px, 82vh, 820px)';
    return (
      <section className="bhero-overlay" style={{ position: 'relative', display: 'grid', alignItems: 'center', minHeight, padding: 'var(--uk-section-lg) 0', overflow: 'hidden', color: '#ffffff', ...sectionColours(colours) }}>
        <div className="uk-media bhero-media" style={{ position: 'absolute', inset: 0, borderRadius: 0 }}>
          {photo ? <Image image={photo} sizes="100vw" priority /> : <Cairn />}
          <span style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14, 22, 19, .25) 0%, rgba(14, 22, 19, .55) 100%)' }} />
        </div>
        <div style={{ position: 'relative' }}><Container>{words}</Container></div>
      </section>
    );
  }
  if (centred) {
    return (
      <section style={{ padding: 'var(--uk-section-lg) 0', background: 'linear-gradient(180deg, var(--uk-color-accent-soft), var(--uk-color-bg))', ...sectionColours(colours) }}>
        <Container>{words}</Container>
      </section>
    );
  }
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', ...sectionColours(colours) }}>
      <Container>
        <div className="uk-split" style={{ gridTemplateColumns: 'minmax(0, 6fr) minmax(0, 5fr)', gap: 'clamp(32px, 6vw, 96px)', alignItems: 'center' }}>
          {words}
          <div className={shape === 'rounded' ? 'uk-media bhero-media bhero-round' : 'uk-media bhero-media bhero-arch'}>
            {photo ? <Image image={photo} sizes="(max-width: 900px) 100vw, 45vw" priority /> : <Cairn />}
          </div>
        </div>
      </Container>
    </section>
  );
}
