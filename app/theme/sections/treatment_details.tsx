import type { ReactElement } from 'react';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, Container, Icon, Image, ProductForm, RichText, SellList } from 'ui-kit';

// A treatment's own page: its photos (the chosen length's own photo when it has one), its category, name, durations
// (its "Duration" option or attribute: the theme setting duration_name), rating (a reviews app's), description, and two
// ways to act: Book (to the booking section below, #book, or the booking page) and the add-to-cart form (each length with
// its price, for prepaying or buying it as a gift; Swell's subscription plans too; a quantity box when the theme setting
// quantity_box is on). Then the merchant's notes and "What to expect" folds, and the treatment's add-ons (its up-sells).
// Everything about the treatment comes from the store; nothing without a product. Only the page's own product (its
// address is the page's) has the page's heading (h1) and the primary form.
export const schema = {
  label: 'Treatment details',
  fields: [
    { id: 'product', type: 'product', label: 'Treatment', default: 'current' },
    { id: 'pairs', type: 'product_list', label: 'Add-ons (the treatment\'s up-sells)', max: 4, default: { from: 'up_sells', limit: 3 } },
    { id: 'purchase', type: 'select', label: 'Ways to act', options: ['book and buy', 'book only', 'buy only'], default: 'book and buy' },
    { id: 'book_href', type: 'url', label: 'Book button link (#book: the booking section on this page)', default: '#book' },
    { id: 'purchase_heading', type: 'text', label: 'Heading over the add-to-cart form (book and buy)', default: 'Prepay, or give it as a gift' },
    { id: 'shape', type: 'select', label: 'Photo shape', options: ['arch', 'rounded'], default: 'arch' },
    {
      id: 'points', type: 'list', label: 'Notes on every treatment (arrival, what to bring)', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['clock', 'leaf', 'heart', 'check', 'shield', 'chat'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
    {
      id: 'details', type: 'list', label: 'Folds on every treatment (put the treatment\'s own facts in its description)', max: 6,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
      default: [],
    },
  ],
  blocks: { types: ['text'], max: 4 },
} as const;

// On wide screens the photos stick 24 px below a sticky header (ui-kit's --uk-header-sticky, which the platform script
// keeps at the header's measured height).
export const styles = `
& .td-main { aspect-ratio: 4 / 5; }
& .td-arch { border-radius: 999px 999px var(--uk-radius-lg) var(--uk-radius-lg); }
& .td-thumbs { display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); gap: 10px; margin: 12px 0 0; padding: 0; list-style: none; }
& .td-thumbs a { aspect-ratio: 1 / 1; border-radius: var(--uk-radius-sm); outline-offset: 2px; }
& .td-thumbs a[aria-current="true"] { box-shadow: 0 0 0 2px var(--uk-color-accent); }
& .td-sticky { position: sticky; top: calc(var(--uk-header-sticky, 0px) + 24px); }
& .td-facts { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px; margin: 0; padding: var(--uk-space-3) 0; border-top: 1px solid var(--uk-color-line); border-bottom: 1px solid var(--uk-color-line); font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .td-fact { display: inline-flex; align-items: center; gap: 8px; }
& .td-fact strong { color: var(--uk-color-ink); font-weight: 600; }
& .td-title { margin: 0; font-family: var(--uk-font-heading); font-weight: 400; font-size: var(--uk-heading-xl); line-height: 1.04; letter-spacing: -.02em; color: var(--uk-color-heading); text-wrap: balance; }
& .td-buy { padding: var(--uk-space-5); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .td-buy .uk-product-price { font-size: var(--uk-text-xl); }
& .td-notes { display: grid; gap: var(--uk-space-3); margin: 0; padding: 0; list-style: none; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .td-notes li { display: flex; align-items: center; gap: 10px; }
@media (max-width: 900px) {
  & .td-sticky { position: static; }
  & .td-main { aspect-ratio: 1 / 1; }
  & .td-title { font-size: clamp(34px, 9vw, 44px); }
}
`;

type Props = {
  blocks?: ReactElement[]; // core text blocks, under the buy box
  t: Translate; site?: SiteInfo; product?: ProductData | null; pairs?: ProductList | null; purchase?: string; book_href?: string;
  purchase_heading?: string; shape?: string; points?: { icon?: string; text?: string }[]; details?: { title?: string; body?: string }[];
};

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
function durations(p: ProductData, name: string): string {
  const want = name || 'Duration';
  const values = (p.options ?? []).find((o) => o && same(o.name, want) && o.values?.length)?.values
    ?? (p.attributes ?? []).find((a) => a && same(a.name, want) && a.values?.length)?.values ?? [];
  const parts = values.map((v) => /^\s*(\d+(?:[.,]\d+)?)\s*([^\d\s].*?)\s*$/.exec(v));
  const unit = parts[0]?.[2];
  if (parts.length > 1 && parts.every((m) => m && unit && same(m[2], unit))) return `${parts.map((m) => m![1]).join(' · ')} ${unit}`;
  return values.join(' · ');
}
const ICONS = ['clock', 'leaf', 'heart', 'check', 'shield', 'chat'] as const;
const iconOf = (v: unknown) => ((ICONS as readonly string[]).includes(v as string) ? (v as (typeof ICONS)[number]) : 'check');

export default function TreatmentDetails(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return <>{p.blocks}</>; // no product: the merchant's text blocks alone
  const own = p.site?.page.kind === 'product' && item.url === p.site.page.path;
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
  // the theme's settings (every one, defaults filled in; without them in the site data, the defaults)
  const ts = p.site?.theme_settings ?? {};
  const time = durations(item, typeof ts.duration_name === 'string' ? ts.duration_name : 'Duration');
  const mode = p.purchase === 'book only' ? 'book' : p.purchase === 'buy only' ? 'buy' : 'both';
  const link = { book: p.book_href };
  const book = mode !== 'buy' && !!link.book && !!t('booking.book');
  const buy = mode !== 'book';
  const rating = item.rating && item.rating.count > 0 && t('product.rating') ? item.rating : null;
  const notes = (p.points ?? []).filter((x) => x && x.text);
  const folds = (p.details ?? []).filter((d) => d && (d.title || d.body));
  const labels = {
    add: t('product.add_to_cart'), sold_out: t('product.sold_out'), unavailable: t('product.unavailable'), preorder: t('product.preorder'), backorder: t('product.backorder'),
    was: t('product.was'), now: t('product.now'), quantity: ts.quantity_box === true ? t('common.quantity') : '', purchase: t('product.purchase_options'), one_time: t('product.one_time'),
    subscribe: t('product.subscribe'), trial: t('product.trial'), save: (percent: number) => t('product.save', { percent }),
    delivered: (every: string) => t('product.delivered', { every }), billed: (every: string) => t('product.billed', { every }),
    payments: (count: number) => t('product.payments', { count }), trial_then: (days: string, price: string) => t('product.trial_then', { days, price }),
    promise: t('product.promise'),
  };
  return (
    <section style={{ padding: 'var(--uk-space-7) 0 var(--uk-section-sm)' }}>
      <Container>
        <div className="uk-split" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 'clamp(32px, 6vw, 88px)', alignItems: 'start' }}>
          <div className="td-sticky">
            <div className={p.shape === 'rounded' ? 'uk-media td-main' : 'uk-media td-main td-arch'}>
              {main ? <Image image={main} sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1200px) calc(46.4vw - 45px), 512px" priority variantImage /> : <span style={{ display: 'inline-grid', color: 'var(--uk-color-accent)' }}><Icon name="leaf" size={72} /></span>}
            </div>
            {photos.length > 1 ? (
              <ul className="td-thumbs">
                {photos.map((ph, i) => (
                  <li key={i}>
                    <a href={ph.url} data-site-photo="" aria-current={ph.url === main?.url ? 'true' : undefined} className="uk-media">
                      <Image image={ph} alt={ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`} sizes="96px" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div style={{ display: 'grid', gap: 'var(--uk-space-5)' }}>
            <div style={{ display: 'grid', gap: 'var(--uk-space-3)' }}>
              <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, item.category, { name: item.name, url: item.url }]} label={t('navigation.breadcrumb')} />
              {own ? <h1 className="td-title">{item.name}</h1> : <h2 className="td-title">{item.name}</h2>}
            </div>
            {time || rating || (!buy && item.price) ? (
              <p className="td-facts">
                {time ? <span className="td-fact"><Icon name="clock" size={18} /><span className="uk-visually-hidden">{`${t('treatment.duration')}: `}</span><strong>{time}</strong></span> : null}
                {!buy && item.price ? <span className="td-fact"><strong>{item.options.some((o) => o.variant && o.values.length > 1) ? t('treatment.from', { price: item.price.formatted }) : item.price.formatted}</strong></span> : null}
                {rating ? (
                  <span className="td-fact">
                    <span aria-hidden="true" style={{ display: 'inline-flex', gap: 2, color: 'var(--uk-color-highlight)' }}>
                      {Array.from({ length: Math.round(Math.min(5, Math.max(0, rating.average))) }, (_, i) => <Icon key={i} name="star" size={14} />)}
                    </span>
                    {t('product.rating', { average: String(Math.round(rating.average * 10) / 10), count: String(rating.count) })}
                  </span>
                ) : null}
              </p>
            ) : null}
            {item.description.length ? <div style={{ fontSize: 'var(--uk-text-md)', color: 'var(--uk-color-text-muted)' }}><RichText value={item.description} /></div> : null}
            {book ? (
              <a className="uk-button uk-button--primary uk-button--full" href={link.book} aria-label={t('booking.book_named', { name: item.name }) || undefined}>
                <Icon name="clock" size={18} />{t('booking.book')}
              </a>
            ) : null}
            {buy ? (
              <div className={book ? 'td-buy' : undefined}>
                {book && p.purchase_heading ? <h2 style={{ margin: '0 0 var(--uk-space-3)', fontSize: 'var(--uk-text-sm)', fontWeight: 700, letterSpacing: '.04em', color: 'var(--uk-color-heading)' }}>{p.purchase_heading}</h2> : null}
                <ProductForm product={item} labels={labels} primary={own} locale={p.site?.locale} />
                {p.blocks}
              </div>
            ) : null}
            {notes.length ? (
              <ul className="td-notes">
                {notes.map((n, i) => <li key={i}><span style={{ display: 'inline-grid', color: 'var(--uk-color-accent)' }}><Icon name={iconOf(n.icon)} size={18} /></span>{n.text}</li>)}
              </ul>
            ) : null}
            {folds.length ? (
              <div style={{ borderTop: '1px solid var(--uk-color-line)' }}>
                {folds.map((d, i) => (
                  <details key={i} className="uk-disclosure" open={i === 0}>
                    <summary>{d.title}<Icon name="chevron" size={18} /></summary>
                    <p style={{ whiteSpace: 'pre-line' }}>{d.body}</p>
                  </details>
                ))}
              </div>
            ) : null}
            {p.pairs?.items?.length && t('treatment.addons') ? (
              <div>
                <h2 style={{ margin: '0 0 var(--uk-space-3)', fontFamily: 'var(--uk-font-heading)', fontSize: 'var(--uk-heading-sm)', fontWeight: 400, color: 'var(--uk-color-heading)' }}>{t('treatment.addons')}</h2>
                <SellList list={p.pairs} labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') }} />
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
