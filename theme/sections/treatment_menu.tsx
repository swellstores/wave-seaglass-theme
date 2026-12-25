import type { ReactNode } from 'react';
import type { CollectionData, ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, CardRating, Container, Eyebrow, Heading, Icon, Image, Price, safeUrl, sectionColours } from 'ui-kit';

// A category's treatments as a printed spa menu: each treatment's name and price on one line joined by a dotted
// leader, its durations and one line of its description under it; or as photo cards. A treatment is a store product:
// its durations are the values of its "Duration" option (variants such as 60 / 90 min, each with its own price, so its
// price reads "From …") or of a "Duration" attribute (the name is the theme setting duration_name). The heading and intro
// are the category's own name and description unless written here; its photo can stand beside the menu. One Book button
// closes the category (the leading spa menus put one there rather than one on every line; it links where the theme
// setting book_href says). Gift cards, memberships and packages (bundles, and series: a "Sessions" option, the theme
// setting sessions_name) have their own sections, so they are left out here by default. On a category's own page it is
// the page's heading (the trail Home › parent › category, an h1) and lists the category's subcategories. Nothing without
// a treatment.
export const schema = {
  label: 'Treatment menu',
  fields: [
    { id: 'collection', type: 'collection', label: 'Category', help: 'Its name, description and photo head the menu.', default: 'current' },
    { id: 'products', type: 'product_list', label: 'Treatments', max: 48, default: { from: 'collection', collection: 'current', limit: 24 } },
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', help: 'Leave empty to use the category\'s name.' },
    { id: 'intro', type: 'textarea', label: 'Intro', help: 'Leave empty to use the category\'s description.' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['menu', 'cards'], default: 'menu' },
    { id: 'columns', type: 'select', label: 'Menu columns on wide screens', options: ['2', '1'], default: '2' },
    { id: 'show_description', type: 'select', label: 'One line of each description', options: ['show', 'hide'], default: 'show' },
    { id: 'show_image', type: 'select', label: 'Category photo beside the menu', options: ['show', 'hide'], default: 'show' },
    { id: 'shape', type: 'select', label: 'Photo shape', options: ['arch', 'rounded'], default: 'arch' },
    { id: 'hide_others', type: 'select', label: 'Leave out gift cards, memberships and packages', options: ['yes', 'no'], default: 'yes' },
    { id: 'book_button', type: 'select', label: 'Book button after the treatments', options: ['show', 'hide'], default: 'show' },
    { id: 'link_label', type: 'text', label: 'Second link label' },
    { id: 'link_href', type: 'url', label: 'Second link' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

// Hover and focus on rows and cards, the row's link stretched over the whole row (a big touch target), two menu
// columns only where the menu itself is wide, and the category photo as a short banner on phones. On wide screens the
// photo sticks 24 px below a sticky header (ui-kit's --uk-header-sticky, which the platform script keeps at the header's
// measured height).
export const styles = `
& .tm-row > .uk-card-rating { margin-top: var(--uk-space-1); }
& .tm-body { container-type: inline-size; }
& .tm-list { display: grid; grid-template-columns: minmax(0, 1fr); column-gap: 64px; margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--uk-color-line); }
@container (min-width: 760px) { & .tm-list--two { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
& .tm-row { position: relative; padding: var(--uk-space-4) 0; border-bottom: 1px solid var(--uk-color-line); }
& .tm-line { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px var(--uk-space-3); }
& .tm-line > .tm-name { flex: 1000 1 7em; max-width: max-content; min-width: 0; overflow-wrap: anywhere; }
& .tm-end { display: flex; flex: 1 0 auto; align-items: baseline; gap: var(--uk-space-3); max-width: 100%; }
& .tm-price { flex: 0 1 auto; min-width: 0; font-weight: 600; color: var(--uk-color-ink); }
& .tm-name a { color: inherit; text-decoration: none; }
& .tm-name a::after { content: ""; position: absolute; inset: 0; }
& .tm-name a:focus-visible { outline: none; }
& .tm-row:has(a:focus-visible) { outline: 2px solid var(--uk-color-ink); outline-offset: 4px; border-radius: 4px; }
& .tm-leader { flex: 1 1 24px; min-width: 24px; border-bottom: 1.5px dotted var(--uk-color-line-strong); transform: translateY(-4px); }
& .tm-row:hover .tm-name { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .tm-row:hover .tm-leader { border-bottom-color: var(--uk-color-accent); }
& .tm-aside { position: sticky; top: calc(var(--uk-header-sticky, 0px) + 24px); }
& .tm-photo { aspect-ratio: 4 / 5; }
& .tm-arch { border-radius: 999px 999px var(--uk-radius-md) var(--uk-radius-md); }
& .tm-card { display: block; color: inherit; text-decoration: none; }
& .tm-name, & .tm-card-name { margin: 0; font-family: var(--uk-font-heading); font-size: var(--uk-heading-sm); font-weight: 400; line-height: 1.25; color: var(--uk-color-heading); }
& .tm-card-name { margin: var(--uk-space-4) 0 var(--uk-space-1); }
& .tm-card .uk-media img { transition: none; }
& .tm-card:hover .tm-card-name { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
@media (prefers-reduced-motion: no-preference) {
  & .tm-name, & .tm-card-name { transition: color .3s ease; }
  & .tm-leader { transition: border-color .3s ease; }
  & .tm-card .uk-media img { transition: transform 1.2s cubic-bezier(.2, .7, .2, 1); }
  & .tm-card:hover .uk-media img { transform: scale(1.04); }
}
@media (max-width: 900px) {
  & .tm-aside { position: static; }
  & .tm-photo { aspect-ratio: 3 / 2; border-radius: var(--uk-radius-image, var(--uk-radius-lg)); }
}
`;

type Props = {
  t: Translate; site?: SiteInfo; collection?: CollectionData | null; products?: ProductList | null; eyebrow?: string; heading?: string; intro?: string; layout?: string; columns?: string;
  show_description?: string; show_image?: string; shape?: string; hide_others?: string; book_button?: string; link_label?: string; link_href?: string;
  tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
// A treatment's durations: its duration option's values, else its duration attribute's; "60 · 90 min" when they share
// a unit, else each as written.
function durations(p: ProductData, name: string): string {
  const want = name || 'Duration';
  const values = (p.options ?? []).find((o) => o && same(o.name, want) && o.values?.length)?.values
    ?? (p.attributes ?? []).find((a) => a && same(a.name, want) && a.values?.length)?.values ?? [];
  const parts = values.map((v) => /^\s*(\d+(?:[.,]\d+)?)\s*([^\d\s].*?)\s*$/.exec(v));
  const unit = parts[0]?.[2];
  if (parts.length > 1 && parts.every((m) => m && unit && same(m[2], unit))) return `${parts.map((m) => m![1]).join(' · ')} ${unit}`;
  return values.join(' · ');
}
// Its price can vary when a variant option has more than one value (each length its own price).
const varies = (p: ProductData) => (p.options ?? []).some((o) => o && o.variant && (o.values?.length ?? 0) > 1);
// A gift card, a membership (sold only by subscription) or a package (a bundle, or a series with a "Sessions" option):
// shown by their own sections.
const other = (p: ProductData, sessions: string) => p.type === 'giftcard' || p.type === 'bundle' || (!!p.purchase?.subscription?.plans?.length && !p.purchase.standard)
  || (p.options ?? []).some((o) => o && same(o.name, sessions || 'Sessions'));
const ARCH = '999px 999px var(--uk-radius-md) var(--uk-radius-md)';

// A treatment's name: an h3 under the section's heading, else an h2.
function ItemTitle({ level, className, children }: { level: 2 | 3; className: string; children?: ReactNode }) {
  return level === 3 ? <h3 className={className}>{children}</h3> : <h2 className={className}>{children}</h2>;
}

function PriceText({ t, p }: { t: Translate; p: ProductData }) {
  if (!p.price) return null;
  if (!p.available) return <span style={{ fontWeight: 400, color: 'var(--uk-color-text-muted)' }}>{t('treatment.unavailable')}</span>;
  if (varies(p)) return <span style={{ whiteSpace: 'nowrap' }}>{t('treatment.from', { price: p.price.formatted })}</span>;
  return <Price price={p.price} compare={p.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} />;
}

function Duration({ t, time }: { t: Translate; time: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
      <Icon name="clock" size={15} />
      <span className="uk-visually-hidden">{`${t('treatment.duration')}: `}</span>
      {time}
    </span>
  );
}

export default function TreatmentMenu({
  t, site, collection, products, eyebrow, heading, intro, layout = 'menu', columns = '2', show_description = 'show', show_image = 'show',
  shape = 'arch', hide_others = 'yes', book_button = 'show', link_label, link_href, tone = 'page', ...colours
}: Props) {
  // the theme's settings (every one, defaults filled in; without them in the site data, the defaults): the names of the
  // length and series options and where Book goes
  const ts = site?.theme_settings ?? {};
  const duration_name = typeof ts.duration_name === 'string' ? ts.duration_name : 'Duration';
  const sessions_name = typeof ts.sessions_name === 'string' ? ts.sessions_name : 'Sessions';
  const link = { book: book_button !== 'hide' ? safeUrl(typeof ts.book_href === 'string' ? ts.book_href : '/pages/book') : undefined };
  // the editor's labeled sample category stands in only when the section has no heading of its own
  const c = collection && typeof collection === 'object' && !(collection.sample && (heading || intro)) ? collection : null;
  const items = (products?.items ?? []).filter((p) => p && typeof p.id === 'string' && !(hide_others !== 'no' && other(p, sessions_name)));
  if (!items.length) return null;
  const title = heading || c?.name || '';
  const text = intro || (c?.description ?? []).find((b) => b.kind === 'p' && b.text)?.text || '';
  const image = layout === 'menu' && show_image !== 'hide' ? c?.image ?? null : null;
  const book = !!link.book;
  const more = !!link_label && !!safeUrl(link_href);
  const radius = shape === 'rounded' ? 'var(--uk-radius-image, var(--uk-radius-lg))' : ARCH;
  const level = title ? 3 : 2;
  // the page's own category: its trail, the page's heading and its subcategories
  const own = !!c && site?.page.kind === 'collection' && c.url === site.page.path;
  const children = own ? (c?.children ?? []).filter((k) => k && k.url) : [];
  const head = title || text || eyebrow ? (
    <div style={{ maxWidth: '42rem', marginBottom: 'var(--uk-space-6)' }}>
      {own && c ? <div style={{ marginBottom: 'var(--uk-space-4)' }}><Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, c.parent, { name: c.name, url: c.url }]} label={t('navigation.breadcrumb')} /></div> : null}
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {title ? (own ? <Heading level={1} size="xl">{title}</Heading> : <Heading level={2}>{title}</Heading>) : null}
      {text ? <p className="uk-text uk-text--lg uk-text--muted" style={{ margin: 0 }}>{text}</p> : null}
      {children.length ? (
        <nav aria-label={t('collection.subcategories') || undefined} style={{ marginTop: 'var(--uk-space-5)' }}>
          <ul className="uk-cluster" style={{ gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
            {children.map((k) => <li key={k.slug}><a className="uk-chip" href={k.url}>{k.name}</a></li>)}
          </ul>
        </nav>
      ) : null}
    </div>
  ) : null;
  const actions = book || more ? (
    <div className="uk-cluster" style={{ marginTop: 'var(--uk-space-6)', gap: 'var(--uk-space-5)' }}>
      {book ? <a className="uk-button uk-button--primary" href={link.book}>{t('booking.book')}</a> : null}
      {more ? <a className="uk-link" href={link_href}>{link_label}</a> : null}
    </div>
  ) : null;

  const body = layout === 'cards' ? (
    // at most 4 across, never fewer than 2 on a phone (half the width less half the 24 px gap)
    <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(max(min(220px, 50% - 12px), (100% - 3 * 24px) / 4), 1fr))', gap: 'var(--uk-space-6) var(--uk-space-5)', margin: 0, padding: 0, listStyle: 'none' }}>
      {items.map((p, i) => {
        const time = durations(p, duration_name);
        return (
          <li key={p.id}>
            <a className="tm-card" href={p.url}>
              <span className="uk-media" style={{ aspectRatio: '4 / 5', borderRadius: radius }}>
                {p.image ? <Image image={p.image} alt="" sizes="(max-width: 900px) calc(50vw - 36px), (max-width: 1200px) calc(25vw - 42px), 258px" priority={i < 2} /> : <span style={{ display: 'inline-grid', color: 'var(--uk-color-accent)' }}><Icon name="leaf" size={44} /></span>}
              </span>
              <ItemTitle level={level} className="tm-card-name">{p.name}</ItemTitle>
              <span style={{ display: 'flex', flexWrap: 'wrap', gap: '2px 14px', fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-text-muted)' }}>
                {time ? <Duration t={t} time={time} /> : null}
                <span style={{ fontWeight: 600, color: 'var(--uk-color-ink)' }}><PriceText t={t} p={p} /></span>
              </span>
              <CardRating rating={p.rating} label={(average, count) => t('product.rated', { average, count })} />
            </a>
          </li>
        );
      })}
    </ul>
  ) : (
    <ul className={columns !== '1' ? 'tm-list tm-list--two' : 'tm-list'}>
      {items.map((p) => {
        const time = durations(p, duration_name);
        const line = show_description !== 'hide' ? p.summary : '';
        return (
          <li key={p.id} className="tm-row">
            <div className="tm-line">
              <ItemTitle level={level} className="tm-name"><a href={p.url}>{p.name}</a></ItemTitle>
              <span className="tm-end">
                <span className="tm-leader" aria-hidden="true" />
                <span className="tm-price"><PriceText t={t} p={p} /></span>
              </span>
            </div>
            <CardRating rating={p.rating} label={(average, count) => t('product.rated', { average, count })} />
            {time || line ? (
              <p style={{ margin: 'var(--uk-space-1) 0 0', fontSize: 'var(--uk-text-sm)', lineHeight: 1.55, color: 'var(--uk-color-text-muted)' }}>
                {time ? <span style={{ marginInlineEnd: 12, fontWeight: 600, color: 'var(--uk-color-accent-text, var(--uk-color-accent))' }}><Duration t={t} time={time} /></span> : null}
                {line ? <span style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{line}</span> : null}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );

  return (
    <section id={c ? `menu-${c.slug}` : undefined} style={{ padding: 'var(--uk-section-md) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, scrollMarginTop: 96, ...sectionColours(colours) }}>
      <Container>
        {image ? (
          <div className="uk-split" style={{ gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 7fr)', gap: 'clamp(32px, 6vw, 88px)', alignItems: 'start' }}>
            <div className="tm-aside">
              <div className={shape === 'rounded' ? 'uk-media tm-photo' : 'uk-media tm-photo tm-arch'}>
                <Image image={image} sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1200px) calc(38.6vw - 37px), 426px" />
              </div>
            </div>
            <div className="tm-body">{head}{body}{actions}</div>
          </div>
        ) : (
          <div className="tm-body">{head}{body}{actions}</div>
        )}
      </Container>
    </section>
  );
}
