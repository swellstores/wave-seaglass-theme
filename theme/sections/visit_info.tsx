import type { SiteInfo, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, safeUrl, sectionColours, telHref } from 'ui-kit';

// Where and when: each location's name, address, opening hours (one line per line; "Monday – Friday | 9am – 7pm" or two
// spaces between the day and the hours makes two columns), its own phone and a note (parking, access), a Directions
// link (the merchant's map link, else a map search for the address), and the store's phone and email from its
// settings. Swell holds no opening hours, so the address and hours are written here (native locations are requested from
// Core; then the address comes from Swell and the hours stay here). It is the strip above the footer on every page (a
// footer group section; templates can't repeat it), so where and when is never more than a scroll away. Nothing without
// a location or the store's phone or email. Its Book button goes where the theme setting book_href says (none when it is
// empty, nor on a site with nothing to sell, site.shop false, while it is still the address it starts with).
export const schema = {
  label: 'Visit and hours',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Visit us' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    {
      id: 'locations', type: 'list', label: 'Locations', max: 4,
      item: [
        { id: 'name', type: 'text', label: 'Name' },
        { id: 'address', type: 'textarea', label: 'Address', help: 'Put each line of the address on its own line.' },
        { id: 'hours', type: 'textarea', label: 'Opening hours', help: 'Put each day or range of days on its own line.' },
        { id: 'phone', type: 'text', label: 'Phone', help: 'Leave empty to use the store\'s phone number.' },
        { id: 'map_href', type: 'url', label: 'Map link', help: 'Leave empty to use a map search for the address.' },
        { id: 'note', type: 'text', label: 'Note', help: 'For example, parking and access.' },
      ],
      default: [],
    },
    { id: 'show_contact', type: 'select', label: 'The store\'s phone and email', options: ['show', 'hide'], default: 'show' },
    { id: 'tone', type: 'select', label: 'Background', options: ['tint', 'page'], default: 'tint' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .vi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: var(--uk-space-6) var(--uk-space-7); }
& .vi-label { margin: 0 0 var(--uk-space-2); font-size: var(--uk-text-xs); font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .vi-hours { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 20px; margin: 0; font-size: var(--uk-text-sm); }
& .vi-hours dt { color: var(--uk-color-text-muted); }
& .vi-hours dd { margin: 0; color: var(--uk-color-ink); font-variant-numeric: tabular-nums; }
& .vi-link { display: inline-flex; align-items: center; gap: 6px; color: var(--uk-color-accent-text, var(--uk-color-accent)); font-size: var(--uk-text-sm); font-weight: 600; text-decoration: none; }
& .vi-link:hover { text-decoration: underline; text-underline-offset: 4px; }
`;

type Location = { name?: string; address?: string; hours?: string; phone?: string; map_href?: string; note?: string };
type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; intro?: string; locations?: Location[]; show_contact?: string;
  tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

const lines = (text: string | undefined) => String(text ?? '').split('\n').map((x) => x.trim()).filter(Boolean);
// A line of hours as [days, hours] when it has a separator ("|", a tab or two spaces), else [line].
const split = (line: string) => {
  const m = /^(.*?)(?:\s*\|\s*|\t+|\s{2,})(.+)$/.exec(line);
  return m ? [m[1], m[2]] : [line];
};
const mapSearch = (address: string[]) => (address.length ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(', '))}` : undefined);

function Hours({ text }: { text?: string }) {
  const rows = lines(text).map(split);
  if (!rows.length) return null;
  return rows.every((r) => r.length === 2) ? (
    <dl className="vi-hours">{rows.map(([d, h], i) => [<dt key={`d${i}`}>{d}</dt>, <dd key={`h${i}`}>{h}</dd>])}</dl>
  ) : (
    <p style={{ margin: 0, fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-ink)' }}>{rows.map((r, i) => <span key={i} style={{ display: 'block' }}>{r.join(' ')}</span>)}</p>
  );
}

function Place({ t, loc, labelled }: { t: Translate; loc: Location; labelled: boolean }) {
  const address = lines(loc.address);
  const link = { map: safeUrl(loc.map_href) ?? mapSearch(address), phone: telHref(loc.phone) };
  return (
    <div style={{ display: 'grid', gap: 'var(--uk-space-4)', alignContent: 'start' }}>
      {loc.name && labelled ? <h3 style={{ margin: 0, fontFamily: 'var(--uk-font-heading)', fontSize: 'var(--uk-heading-sm)', fontWeight: 400, color: 'var(--uk-color-heading)' }}>{loc.name}</h3> : null}
      {address.length ? (
        <div>
          <p className="vi-label">{t('contact.address')}</p>
          <address style={{ fontStyle: 'normal', fontSize: 'var(--uk-text-sm)', lineHeight: 1.6 }}>{address.map((a, i) => <span key={i} style={{ display: 'block' }}><bdi>{a}</bdi></span>)}</address>
          {link.map ? (
            <a className="vi-link" href={link.map} target="_blank" rel="noopener" style={{ marginTop: 8 }} aria-label={loc.name ? t('visit.directions_to', { name: loc.name }) || undefined : undefined}>
              <Icon name="pin" size={16} />{t('visit.directions')}
            </a>
          ) : null}
        </div>
      ) : null}
      {lines(loc.hours).length ? (
        <div>
          <p className="vi-label">{t('contact.hours')}</p>
          <Hours text={loc.hours} />
        </div>
      ) : null}
      {link.phone || loc.note ? (
        <div style={{ display: 'grid', gap: 4, fontSize: 'var(--uk-text-sm)' }}>
          {link.phone ? <a className="vi-link" href={link.phone}><Icon name="phone" size={16} /><bdi>{loc.phone}</bdi></a> : null}
          {loc.note ? <span style={{ color: 'var(--uk-color-text-muted)' }}>{loc.note}</span> : null}
        </div>
      ) : null}
    </div>
  );
}

export default function VisitInfo({ t, site, eyebrow, heading, intro, locations = [], show_contact = 'show', tone = 'tint', ...colours }: Props) {
  const places = (Array.isArray(locations) ? locations : []).filter((l) => l && (l.name || l.address || l.hours));
  const store = site?.store;
  const contact = show_contact !== 'hide' ? { email: store?.support_email ? safeUrl(`mailto:${store.support_email}`) : undefined, phone: telHref(store?.support_phone) } : { email: undefined, phone: undefined };
  const set = site?.theme_settings?.book_href, book = typeof set === 'string' ? set : '/pages/book';
  const link = { book: site?.shop !== false || book !== '/pages/book' ? safeUrl(book) : undefined };
  if (!places.length && !contact.email && !contact.phone) return null;
  const contactBlock = contact.email || contact.phone || (link.book && t('booking.book')) ? (
    <div style={{ display: 'grid', gap: 'var(--uk-space-3)', alignContent: 'start' }}>
      {contact.email || contact.phone ? <p className="vi-label">{t('visit.contact')}</p> : null}
      {contact.phone ? <a className="vi-link" href={contact.phone}><Icon name="phone" size={16} /><bdi>{store?.support_phone}</bdi></a> : null}
      {contact.email ? <a className="vi-link" href={contact.email}><Icon name="mail" size={16} /><bdi>{store?.support_email}</bdi></a> : null}
      {link.book && t('booking.book') ? <a className="uk-button uk-button--primary" href={link.book} style={{ justifySelf: 'start', marginTop: 'var(--uk-space-2)' }}>{t('booking.book')}</a> : null}
    </div>
  ) : null;
  const head = eyebrow || heading || intro ? (
    <div style={{ maxWidth: '36rem' }}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {heading ? <Heading level={2} size="md">{heading}</Heading> : null}
      {intro ? <p style={{ margin: 0, color: 'var(--uk-color-text-muted)' }}>{intro}</p> : null}
    </div>
  ) : null;

  return (
    <section style={{ padding: 'var(--uk-section-sm) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        <div className="vi-grid">
          {head ? <div>{head}</div> : null}
          {places.slice(0, 4).map((loc, i) => <Place key={i} t={t} loc={loc} labelled={places.length > 1} />)}
          {contactBlock}
        </div>
      </Container>
    </section>
  );
}
