import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { AppEmbed, Container, Eyebrow, Heading, Icon, safeUrl, sectionColours, telHref } from 'ui-kit';

// Where booking happens (its id, "book" by default, is what the Book buttons link to with #book): the installed bookings
// app's widget, named by the app's id and its widget's id (from the app's page; the theme settings booking_app and
// booking_widget, so every booking section shows the same calendar), placed in the theme's own card and given the
// treatment of the page it is on (product_id, product_slug, product_name), so the app can open on it. The app draws
// the calendar; the theme never takes bookings itself (unique functionality lives in apps). Without an app, or before
// its script runs, shoppers see a clear way to book anyway: the merchant's own booking link, the store's phone and
// email (from its settings) and the contact page. Beside it, the merchant's notes (cancellation, arrival).
export const schema = {
  label: 'Booking',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Book an appointment' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'product', type: 'product', label: 'Treatment the widget opens on', help: 'On a treatment page, it uses that treatment.', default: 'current' },
    { id: 'anchor', type: 'text', label: 'Link name', help: 'Book buttons link to #book.', default: 'book' },
    { id: 'external_label', type: 'text', label: 'Your booking site: button label', help: 'Used when there is no app.' },
    { id: 'external_href', type: 'url', label: 'Your booking site: link' },
    { id: 'contact_href', type: 'url', label: 'Contact page link', default: '/pages/visit' },
    {
      id: 'points', type: 'list', label: 'Notes beside the booking', help: 'For example, cancellation and arrival notes.', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['clock', 'check', 'shield', 'heart', 'leaf', 'chat'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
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
& .be-card { padding: clamp(20px, 4vw, 40px); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line), 0 24px 48px color-mix(in srgb, var(--uk-color-ink) 6%, transparent); }
& .be-points { display: grid; gap: var(--uk-space-3); margin: var(--uk-space-6) 0 0; padding: 0; list-style: none; }
& .be-points li { display: flex; align-items: flex-start; gap: 12px; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .be-dot { flex: none; display: inline-grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--uk-color-accent-soft); color: var(--uk-color-accent-strong); }
& .be-fallback { display: grid; gap: var(--uk-space-4); justify-items: start; }
& .be-fallback h3 { margin: 0; font-family: var(--uk-font-heading); font-weight: 400; font-size: var(--uk-heading-md); line-height: 1.2; color: var(--uk-color-heading); }
& .be-ways { display: flex; flex-wrap: wrap; gap: var(--uk-space-3); }
`;

type Point = { icon?: string; text?: string };
type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; intro?: string; product?: ProductData | null; anchor?: string;
  external_label?: string; external_href?: string; contact_href?: string; points?: Point[]; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

const APP_ID = /^[a-z0-9_-]{1,40}$/;
const BLOCK_ID = /^[a-z0-9_]{1,40}$/;
const ANCHOR = /^[a-z][a-z0-9-]{0,39}$/;
const ICONS = ['clock', 'check', 'shield', 'heart', 'leaf', 'chat'] as const;
const iconOf = (v: unknown) => ((ICONS as readonly string[]).includes(v as string) ? (v as (typeof ICONS)[number]) : 'check');

export default function BookingEmbed({
  t, site, eyebrow, heading, intro, product, anchor = 'book', external_label, external_href, contact_href, points = [], tone = 'tint', ...colours
}: Props) {
  const store = site?.store;
  // the theme's settings (every one, defaults filled in; without them in the site data, none): the bookings app and its
  // widget
  const ts = site?.theme_settings ?? {};
  const app = typeof ts.booking_app === 'string' ? ts.booking_app.trim() : '';
  const block = typeof ts.booking_widget === 'string' ? ts.booking_widget.trim() : '';
  // the page's own treatment (the editor's labeled sample on other pages is left out)
  const item = product && typeof product === 'object' && typeof product.id === 'string' && !product.sample ? product : null;
  const widget = app && block && APP_ID.test(app) && BLOCK_ID.test(block) ? { app, block } : null;
  const link = {
    external: external_label ? safeUrl(external_href) : undefined,
    phone: telHref(store?.support_phone),
    email: store?.support_email ? safeUrl(`mailto:${store.support_email}`) : undefined,
    contact: safeUrl(contact_href),
  };
  const notes = (Array.isArray(points) ? points : []).filter((p) => p && p.text);
  const side = !!(eyebrow || heading || intro || item || notes.length);
  const fallback = (
    <div className="be-fallback">
      <h3>{t('booking.fallback_title')}</h3>
      <p style={{ margin: 0, color: 'var(--uk-color-text-muted)' }}>{t('booking.fallback_text')}</p>
      <div className="be-ways">
        {link.external ? <a className="uk-button uk-button--primary" href={link.external}>{external_label}</a> : null}
        {link.phone ? (
          <a className={link.external ? 'uk-button uk-button--secondary' : 'uk-button uk-button--primary'} href={link.phone} aria-label={t('booking.call_named', { phone: store?.support_phone ?? '' }) || undefined}>
            <Icon name="phone" size={18} /><bdi>{store?.support_phone}</bdi>
          </a>
        ) : null}
        {link.email ? <a className="uk-button uk-button--secondary" href={link.email}><Icon name="mail" size={18} />{t('common.email')}</a> : null}
      </div>
      {link.contact && t('booking.message') ? <a className="uk-link" href={link.contact}>{t('booking.message')}</a> : null}
    </div>
  );
  return (
    <section id={ANCHOR.test(anchor) ? anchor : undefined} style={{ padding: 'var(--uk-section-md) 0', scrollMarginTop: 96, background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        <div className="uk-split" style={{ gridTemplateColumns: side ? 'minmax(0, 4fr) minmax(0, 7fr)' : 'minmax(0, 1fr)', gap: 'clamp(32px, 6vw, 88px)', alignItems: 'start', maxWidth: side ? undefined : 760, margin: side ? undefined : '0 auto' }}>
          {side ? <div>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading level={2}>{heading}</Heading> : null}
            {item ? <p style={{ margin: '0 0 var(--uk-space-3)', overflowWrap: 'anywhere', fontFamily: 'var(--uk-font-heading)', fontSize: 'var(--uk-heading-sm)', color: 'var(--uk-color-accent-text, var(--uk-color-accent))' }}>{item.name}</p> : null}
            {intro ? <p className="uk-text uk-text--md uk-text--muted" style={{ margin: 0 }}>{intro}</p> : null}
            {notes.length ? (
              <ul className="be-points">
                {notes.map((p, i) => <li key={i}><span className="be-dot"><Icon name={iconOf(p.icon)} size={16} /></span><span style={{ paddingTop: 5 }}>{p.text}</span></li>)}
              </ul>
            ) : null}
          </div> : null}
          <div className="be-card">
            {widget ? (
              <AppEmbed app={widget.app} block={widget.block} props={item ? { product_id: item.id, product_slug: item.slug, product_name: item.name } : {}} minHeight={480}>{fallback}</AppEmbed>
            ) : fallback}
          </div>
        </div>
      </Container>
    </section>
  );
}
