import type { SiteInfo, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, sectionColours } from 'ui-kit';

// Good to know before booking, stated plainly (the leading spa themes put policies up front): the merchant's own notes
// as calm cards (cancellation window, late arrival, deposits, health questions, what to bring), then links to the store's
// own policies from Swell (refund, terms, privacy: only those the store has written). The notes are the merchant's
// words; none ship with the theme. With no notes it is a quiet row of the store's policy links, and with neither it
// shows nothing.
export const schema = {
  label: 'Booking policies',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Good to know' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    {
      id: 'items', type: 'list', label: 'Notes', max: 6,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['clock', 'shield', 'heart', 'leaf', 'chat', 'check', 'return', 'user'], default: 'clock' },
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'text', type: 'textarea', label: 'Text' },
      ],
      default: [],
    },
    { id: 'show_policies', type: 'select', label: 'The store\'s policies', help: 'Includes the refund, terms and privacy policies.', options: ['show', 'hide'], default: 'show' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .bp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: var(--uk-space-5); margin: 0; padding: 0; list-style: none; }
& .bp-card { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: var(--uk-space-2); height: 100%; padding: var(--uk-space-5); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .bp-icon { display: inline-grid; place-items: center; width: 40px; height: 40px; margin-bottom: var(--uk-space-2); border-radius: 50%; background: var(--uk-color-accent-soft); color: var(--uk-color-accent-strong); }
& .bp-title { overflow-wrap: anywhere; margin: 0; font-family: var(--uk-font-heading); font-weight: 400; font-size: var(--uk-heading-sm); line-height: 1.2; color: var(--uk-color-heading); }
& .bp-text { margin: 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); white-space: pre-line; }
& .bp-links { display: flex; flex-wrap: wrap; align-items: center; gap: var(--uk-space-2) var(--uk-space-5); margin: 0; padding: 0; list-style: none; font-size: var(--uk-text-sm); }
& .bp-links a { display: inline-flex; align-items: center; gap: 6px; color: var(--uk-color-ink); text-decoration: underline; text-decoration-color: var(--uk-color-line-strong); text-underline-offset: 4px; }
& .bp-links a:hover { text-decoration-color: currentColor; }
`;

type Item = { icon?: string; title?: string; text?: string };
type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; intro?: string; items?: Item[]; show_policies?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

const ICONS = ['clock', 'shield', 'heart', 'leaf', 'chat', 'check', 'return', 'user'] as const;
const iconOf = (v: unknown) => ((ICONS as readonly string[]).includes(v as string) ? (v as (typeof ICONS)[number]) : 'clock');

export default function BookingPolicies({ t, site, eyebrow, heading, intro, items = [], show_policies = 'show', tone = 'page', ...colours }: Props) {
  const notes = (Array.isArray(items) ? items : []).filter((x) => x && (x.title || x.text));
  const policies = show_policies !== 'hide' ? (site?.store.policies ?? []).filter((p) => p && p.url && p.title) : [];
  if (!notes.length && !policies.length) return null;
  const links = policies.length ? (
    <nav aria-label={t('booking.policies') || undefined}>
      <ul className="bp-links">
        {policies.map((p) => <li key={p.id}><a href={p.url}><Icon name={p.id === 'refund' ? 'return' : p.id === 'privacy' ? 'shield' : 'check'} size={16} />{p.title}</a></li>)}
      </ul>
    </nav>
  ) : null;
  if (!notes.length) {
    return (
      <section style={{ padding: 'var(--uk-space-6) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
        <Container>{links}</Container>
      </section>
    );
  }
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        {eyebrow || heading || intro ? (
          <div style={{ maxWidth: '40rem', marginBottom: 'var(--uk-space-7)' }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading level={2}>{heading}</Heading> : null}
            {intro ? <p className="uk-text uk-text--lg uk-text--muted" style={{ margin: 0 }}>{intro}</p> : null}
          </div>
        ) : null}
        <ul className="bp-grid">
          {notes.map((n, i) => (
            <li key={i}>
              <div className="bp-card">
                <span className="bp-icon"><Icon name={iconOf(n.icon)} size={20} /></span>
                {n.title ? <h3 className="bp-title">{n.title}</h3> : null}
                {n.text ? <p className="bp-text">{n.text}</p> : null}
              </div>
            </li>
          ))}
        </ul>
        {links ? <div style={{ marginTop: 'var(--uk-space-6)' }}>{links}</div> : null}
      </Container>
    </section>
  );
}
