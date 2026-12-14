import type { ImageData } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, Image, safeUrl, sectionColours } from 'ui-kit';

// Clients in their own words: each quote in the serif's italic, with the client's name, a detail (a town, "client since
// 2019") and the treatment they had, which can link to its page. One quote alone shows large and centered; several show
// as calm cards. Only the merchant's real quotes: none ships with the theme, and the section shows nothing until one is
// added. A reviews app's widget is the place for collected reviews; this is for words the merchant was given.
export const schema = {
  label: 'Client stories',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Kind words' },
    {
      id: 'stories', type: 'list', label: 'Quotes', max: 9,
      item: [
        { id: 'quote', type: 'textarea', label: 'Quote' },
        { id: 'name', type: 'text', label: 'Name' },
        { id: 'detail', type: 'text', label: 'Detail', help: 'For example, a town or how long they have been a client.' },
        { id: 'treatment', type: 'text', label: 'Treatment they had' },
        { id: 'treatment_href', type: 'url', label: 'Treatment link' },
        { id: 'photo', type: 'image', label: 'Photo', help: 'Use a photo only with their permission.' },
      ],
      default: [],
    },
    { id: 'tone', type: 'select', label: 'Background', options: ['tint', 'page'], default: 'tint' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .cs-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: var(--uk-space-5); margin: 0; padding: 0; list-style: none; }
& .cs-card { display: flex; flex-direction: column; gap: var(--uk-space-4); height: 100%; margin: 0; padding: clamp(24px, 3vw, 36px); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .cs-quote { margin: 0; font-family: var(--uk-font-heading); font-style: italic; font-size: var(--uk-text-xl); line-height: 1.45; color: var(--uk-color-heading); }
& .cs-quote--big { font-size: clamp(26px, 3.2vw, 38px); line-height: 1.3; text-wrap: balance; }
& .cs-mark { display: block; height: .5em; font-family: var(--uk-font-heading); font-style: normal; font-size: 72px; line-height: 1; color: var(--uk-color-accent); opacity: .6; }
& .cs-who { display: flex; align-items: center; gap: 12px; margin-top: auto; font-size: var(--uk-text-sm); }
& .cs-face { flex: none; width: 44px; height: 44px; border-radius: 50%; }
& .cs-name { font-style: normal; font-weight: 600; color: var(--uk-color-ink); }
& .cs-detail { color: var(--uk-color-text-muted); }
& .cs-treat { display: inline-flex; align-items: center; gap: 6px; color: var(--uk-color-accent-text, var(--uk-color-accent)); font-weight: 600; text-decoration: none; }
& a.cs-treat:hover { text-decoration: underline; text-underline-offset: 4px; }
`;

type Story = { quote?: string; name?: string; detail?: string; treatment?: string; treatment_href?: string; photo?: ImageData | null };
type Props = { eyebrow?: string; heading?: string; stories?: Story[]; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string };

function Who({ s }: { s: Story }) {
  const link = { treatment: s.treatment ? safeUrl(s.treatment_href) : undefined };
  if (!s.name && !s.detail && !s.treatment && !s.photo?.url) return null;
  return (
    <div className="cs-who">
      {s.photo?.url ? <span className="uk-media cs-face"><Image image={s.photo} alt="" width={88} height={88} sizes="44px" /></span> : null}
      <span style={{ display: 'grid', gap: 2 }}>
        {s.name ? <cite className="cs-name">{s.name}</cite> : null}
        {s.detail ? <span className="cs-detail">{s.detail}</span> : null}
        {s.treatment ? (link.treatment ? <a className="cs-treat" href={link.treatment}><Icon name="leaf" size={14} />{s.treatment}</a> : <span className="cs-treat"><Icon name="leaf" size={14} />{s.treatment}</span>) : null}
      </span>
    </div>
  );
}

export default function ClientStories({ eyebrow, heading, stories = [], tone = 'tint', ...colours }: Props) {
  const shown = (Array.isArray(stories) ? stories : []).filter((s) => s && s.quote);
  if (!shown.length) return null;
  const one = shown.length === 1 ? shown[0] : null;
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container width={one ? 'narrow' : 'wide'}>
        {eyebrow || heading ? (
          <div style={{ marginBottom: 'var(--uk-space-7)', textAlign: one ? 'center' : undefined }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading level={2}>{heading}</Heading> : null}
          </div>
        ) : null}
        {one ? (
          <figure style={{ margin: 0, display: 'grid', gap: 'var(--uk-space-5)', justifyItems: 'center', textAlign: 'center' }}>
            <blockquote className="cs-quote cs-quote--big"><span className="cs-mark" aria-hidden="true">“</span>{one.quote}</blockquote>
            <figcaption><Who s={one} /></figcaption>
          </figure>
        ) : (
          <ul className="cs-grid">
            {shown.map((s, i) => (
              <li key={i}>
                <figure className="cs-card">
                  <blockquote className="cs-quote"><span className="cs-mark" aria-hidden="true">“</span>{s.quote}</blockquote>
                  <figcaption style={{ marginTop: 'auto' }}><Who s={s} /></figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
