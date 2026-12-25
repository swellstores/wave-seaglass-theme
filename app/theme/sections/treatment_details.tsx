import type { ReactElement } from 'react';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, Image, pricesHiddenFor, ProductInfo } from 'ui-kit';

// A treatment's own page: its photos (the chosen length's own photo when it has one) beside a column of blocks the
// merchant orders, hides and adds to (2026-11-25, ui-kit ProductInfo: the price, options, purchase options, quantity and
// buy buttons share one product form wherever they sit; the buy buttons can be hidden, never removed). By default: its
// trail and name, its durations and rating (treatment_facts: its "Duration" option or attribute, the theme setting
// duration_name), its description, two ways to act: Book (to the booking section below, #book, or the booking page) and
// the buying blocks (each length with its price, for prepaying or buying it as a gift; Swell's subscription plans too; a
// quantity box when the theme setting quantity_box is on), in a box under its heading while the Book button shows; then
// the merchant's notes, "What to expect" rows and the treatment's add-ons (its up-sells). Everything about the treatment
// comes from the store; nothing but the blocks without a product. Only the page's own product (its address is the
// page's) has the page's heading (h1) and the primary form. The retired fields are what blocks hold now (the add-ons,
// ways to act, Book link, buying heading, notes and folds); templates that still hold them save and render, and they
// are not shown.
export const schema = {
  label: 'Treatment details',
  fields: [
    { id: 'product', type: 'product', label: 'Treatment', default: 'current' },
    { id: 'pairs', type: 'product_list', label: 'Add-ons (the treatment\'s up-sells)', max: 4, retired: true },
    { id: 'purchase', type: 'select', label: 'Ways to act', options: ['book and buy', 'book only', 'buy only'], retired: true },
    { id: 'book_href', type: 'url', label: 'Book button link', retired: true },
    { id: 'purchase_heading', type: 'text', label: 'Heading over the add-to-cart form', retired: true },
    { id: 'shape', type: 'select', label: 'Photo shape', options: ['arch', 'rounded'], default: 'arch' },
    {
      id: 'points', type: 'list', label: 'Notes on every treatment', max: 4, retired: true,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['clock', 'leaf', 'heart', 'check', 'shield', 'chat'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
    },
    {
      id: 'details', type: 'list', label: 'Folds on every treatment', max: 6, retired: true,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
    },
  ],
  blocks: {
    types: [
      'treatment_title', 'product_rating', 'treatment_facts', 'product_description', 'book_button', 'purchase_heading', 'product_price', 'variant_picker', 'purchase_options',
      'quantity_box', 'add_to_cart', 'product_stock', 'text', 'treatment_notes', 'collapsible_row', 'treatment_addons', 'product_specs', 'bundle_items', 'app_block',
    ],
    max: 30,
    default: [
      { type: 'treatment_title' }, { type: 'treatment_facts', props: { price: 'hide' } }, { type: 'product_description' }, { type: 'book_button', props: { href: '#book' } },
      { type: 'purchase_heading', props: { text: 'Prepay, or give it as a gift' } }, { type: 'product_price' }, { type: 'variant_picker' }, { type: 'purchase_options' },
      { type: 'quantity_box' }, { type: 'add_to_cart' }, { type: 'treatment_notes', props: { points: [] } }, { type: 'treatment_addons', props: { products: { from: 'up_sells', limit: 3 } } },
    ],
    required: ['add_to_cart'],
    migrate: [
      { block: ['purchase_heading', 'product_price', 'variant_picker', 'purchase_options', 'quantity_box', 'add_to_cart'], when: { purchase: 'book only' }, hide: true },
      { block: 'treatment_facts', when: { purchase: 'book only' }, set: { price: 'show' } },
      { block: ['book_button', 'purchase_heading'], when: { purchase: 'buy only' }, hide: true },
      { block: 'book_button', props: { href: 'book_href' } },
      { block: 'purchase_heading', props: { text: 'purchase_heading' } },
      { block: 'treatment_notes', props: { points: 'points' } },
      { add: 'collapsible_row', items: 'details', props: { title: 'title', text: 'body' }, set: { open: 'closed' }, first: { open: 'open' }, after: 'treatment_notes' },
      { block: 'treatment_addons', props: { products: 'pairs' } },
    ],
  },
} as const;

// On wide screens the photos stick 24 px below a sticky header (ui-kit's --uk-header-sticky, which the platform script
// keeps at the header's measured height). While the Book button shows, the buying blocks (its heading, the price,
// options, purchase options, quantity, buy buttons and stock) sit in one box from the first to the last of them, whatever
// is between: each block in it on the box's ground with its padding and side rules, reaching down into the gap under it,
// the first with the top rule and corners, the last with the bottom's (a block with nothing to show is empty, not
// displayed, and doesn't count); the price is larger there.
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
& .td-fact .uk-stars { gap: 2px; color: var(--uk-color-highlight); }
& .td-fact .uk-stars > svg { stroke: none; }
& .td-fact .uk-stars > svg[fill="none"] { display: none; }
& .td-title { margin: 0; font-family: var(--uk-font-heading); font-weight: 400; font-size: var(--uk-heading-xl); line-height: 1.04; letter-spacing: -.02em; color: var(--uk-color-heading); text-wrap: balance; }
& .uk-product-info:has(> [data-block-type=book_button]:not(:empty)) > :is(:is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty),:is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty) ~ *):is(:is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty),:has(~ :is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty))) { padding-inline: var(--uk-space-5); background: var(--uk-color-surface); box-shadow: inset 1px 0 0 var(--uk-color-line), inset -1px 0 0 var(--uk-color-line); }
& .uk-product-info:has(> [data-block-type=book_button]:not(:empty)) > :is(:is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty),:is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty) ~ *):is(:is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty),:has(~ :is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty))):has(~ :is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty)) { padding-bottom: var(--uk-space-5); margin-bottom: calc(-1 * var(--uk-space-5)); }
& .uk-product-info:has(> [data-block-type=book_button]:not(:empty)) > :is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty):not(:is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty) ~ *) { padding-top: var(--uk-space-5); border-start-start-radius: var(--uk-radius-lg); border-start-end-radius: var(--uk-radius-lg); box-shadow: inset 1px 0 0 var(--uk-color-line), inset -1px 0 0 var(--uk-color-line), inset 0 1px 0 var(--uk-color-line); }
& .uk-product-info:has(> [data-block-type=book_button]:not(:empty)) > :is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty):not(:has(~ :is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty))) { padding-bottom: var(--uk-space-5); border-end-start-radius: var(--uk-radius-lg); border-end-end-radius: var(--uk-radius-lg); box-shadow: inset 1px 0 0 var(--uk-color-line), inset -1px 0 0 var(--uk-color-line), inset 0 -1px 0 var(--uk-color-line); }
& .uk-product-info:has(> [data-block-type=book_button]:not(:empty)) > :is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty):not(:is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty) ~ *):not(:has(~ :is([data-block-type=purchase_heading],[data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_options],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock]):not(:empty))) { box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .uk-product-info:has(> [data-block-type=book_button]:not(:empty)) > [data-block-type=product_price] .uk-product-price { font-size: var(--uk-text-xl); }
& .td-notes { display: grid; gap: var(--uk-space-3); margin: 0; padding: 0; list-style: none; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .td-notes li { display: flex; align-items: center; gap: 10px; }
@media (max-width: 900px) {
  & .td-sticky { position: static; }
  & .td-main { aspect-ratio: 1 / 1; }
  & .td-title { font-size: clamp(34px, 9vw, 44px); }
}
`;

type Props = { blocks?: ReactElement[]; t: Translate; site?: SiteInfo; product?: ProductData | null; shape?: string };

export default function TreatmentDetails(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return <section className="uk-if-blocks"><div className="uk-container uk-container--wide"><div className="uk-product-info">{p.blocks}</div></div></section>; // no product: the merchant’s text blocks alone
  const own = p.site?.page.kind === 'product' && item.url === p.site.page.path;
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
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
          <ProductInfo
            product={item} primary={own} locale={p.site?.locale} blocks={p.blocks}
            pricesHidden={pricesHiddenFor(p.site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: p.site?.theme_settings?.apply_page })}
          />
        </div>
      </Container>
    </section>
  );
}
