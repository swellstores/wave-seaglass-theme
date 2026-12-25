import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, ProductForm, sectionColours } from 'ui-kit';

// Gift cards, from Swell's own gift card products: a gift card drawn in the store's colors (its logo or name, the words
// "Gift card" and its first amount) beside the merchant's words, the card's amounts (the values of its option; each links
// to that amount on its page where Swell's data gives one, which lists don't) and a button to its page. On the gift card's own page (the product template
// for gift cards) the buy box takes the amounts' place. The card is the one picked here, else the first gift card
// product in the list (every product, by default), so a store's gift card appears without setup. The buy box has a
// quantity box when the theme setting quantity_box is on. The logo is white (black on an accent too light
// for it: --uk-logo-on-accent), or in its own colors. Nothing without a gift card.
export const schema = {
  label: 'Gift cards',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Gift cards' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'product', type: 'product', label: 'Gift card', help: 'On a gift card\'s own page, it uses that gift card.', default: 'current' },
    { id: 'products', type: 'product_list', label: 'Where to look for one when none is picked', max: 48, default: { from: 'all', limit: 48 } },
    { id: 'card_logo', type: 'select', label: 'Logo', help: 'One color is white, or black on a light card.', options: ['one_color', 'own_colors'], default: 'one_color' },
    { id: 'card_line', type: 'text', label: 'Line on the drawn card', help: 'Leave empty for no line.' },
    {
      id: 'points', type: 'list', label: 'Points', help: 'For example, how it arrives and how long it lasts.', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['mail', 'gift', 'clock', 'heart', 'check', 'sparkle'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .gc-stage { position: relative; width: 100%; max-width: 460px; margin: 0 auto; padding: 6% 4% 10%; }
& .gc-card { position: relative; aspect-ratio: 1.586; display: flex; flex-direction: column; justify-content: space-between; padding: 7% 8%; border-radius: 22px; overflow: hidden; color: var(--uk-color-on-accent); background: radial-gradient(120% 90% at calc(50% + 35% * var(--uk-dir, 1)) 10%, color-mix(in srgb, var(--uk-color-on-accent) 22%, transparent) 0, transparent 55%), radial-gradient(70% 70% at calc(50% - 50% * var(--uk-dir, 1)) 110%, color-mix(in srgb, var(--uk-color-accent-soft) 45%, transparent) 0, transparent 60%), linear-gradient(calc(140deg * var(--uk-dir, 1)), var(--uk-color-accent) 0%, var(--uk-color-accent-strong) 100%); box-shadow: 0 30px 60px color-mix(in srgb, var(--uk-color-ink) 22%, transparent); transform: rotate(calc(-4deg * var(--uk-dir, 1))); }
& .gc-back { position: absolute; inset-block: 14% 4%; inset-inline: 10% 0; border-radius: 22px; background: var(--uk-color-accent-soft); box-shadow: inset 0 0 0 1px var(--uk-color-line); transform: rotate(calc(5deg * var(--uk-dir, 1))); }
& .gc-ring { position: absolute; inset-inline-end: -12%; bottom: -30%; width: 70%; aspect-ratio: 1; border-radius: 50%; border: 1.5px solid color-mix(in srgb, var(--uk-color-on-accent) 30%, transparent); }
& .gc-ring + .gc-ring { inset-inline-end: -2%; bottom: -18%; width: 46%; }
& .gc-mark { position: relative; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-family: var(--uk-font-heading); font-size: clamp(18px, 2.4vw, 26px); letter-spacing: -.01em; }
& .gc-mark img { max-width: 100%; max-height: 36px; width: auto; height: auto; object-fit: contain; object-position: calc(50% - 50% * var(--uk-dir, 1)) center; }
& .gc-foot { position: relative; display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
& .gc-label { font-size: 12px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; opacity: .85; }
& .gc-amount { font-family: var(--uk-font-heading); font-size: clamp(26px, 4vw, 40px); line-height: 1; }
& .gc-chips { display: flex; flex-wrap: wrap; gap: var(--uk-space-2); margin: 0; padding: 0; list-style: none; }
& .gc-points { display: grid; gap: var(--uk-space-3); margin: 0; padding: 0; list-style: none; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .gc-points li { display: flex; align-items: center; gap: 10px; }
@media (prefers-reduced-motion: no-preference) {
  & .gc-card { transition: transform .8s cubic-bezier(.2, .7, .2, 1); }
  & .gc-stage:hover .gc-card { transform: rotate(calc(-1deg * var(--uk-dir, 1))) translateY(-6px); }
}
`;

type Point = { icon?: string; text?: string };
type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; intro?: string; product?: ProductData | null; products?: ProductList | null; card_logo?: string; card_line?: string;
  points?: Point[]; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

const ICONS = ['mail', 'gift', 'clock', 'heart', 'check', 'sparkle'] as const;
const iconOf = (v: unknown) => ((ICONS as readonly string[]).includes(v as string) ? (v as (typeof ICONS)[number]) : 'check');

export default function GiftCards({ t, site, eyebrow, heading, intro, product, products, card_logo, card_line, points = [], tone = 'page', ...colours }: Props) {
  const picked = product && typeof product === 'object' && typeof product.id === 'string' ? product : null;
  // a real gift card the list holds beats the editor's labeled sample for an unpicked card
  const found = (products?.items ?? []).find((p) => p && p.type === 'giftcard' && !p.sample) ?? null;
  const card = (picked && !picked.sample ? picked : null) ?? found ?? picked;
  if (!card) return null;
  const own = site?.page.kind === 'product' && card.url === site.page.path;
  const amounts = (card.options ?? []).find((o) => o && o.variant && o.choices?.length) ?? (card.options ?? []).find((o) => o && o.choices?.length) ?? null;
  const first = amounts?.choices?.[0]?.name ?? card.price?.formatted ?? '';
  const logo = site?.brand.logo ?? null;
  const notes = (Array.isArray(points) ? points : []).filter((x) => x && x.text);
  const labels = {
    add: t('product.add_to_cart'), sold_out: t('product.sold_out'), unavailable: t('product.unavailable'), was: t('product.was'), now: t('product.now'),
    purchase: t('product.purchase_options'), one_time: t('product.one_time'), subscribe: t('product.subscribe'), trial: t('product.trial'),
    quantity: site?.theme_settings?.quantity_box === true ? t('common.quantity') : '',
  };
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        <div className="uk-split" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 'clamp(32px, 6vw, 96px)', alignItems: 'center' }}>
          <div className="gc-stage" aria-hidden="true">
            <span className="gc-back" />
            <div className="gc-card">
              <span className="gc-ring" /><span className="gc-ring" />
              <span className="gc-mark">{logo ? <img src={logo.url} alt="" style={{ display: 'block', filter: card_logo === 'own_colors' ? undefined : 'var(--uk-logo-on-accent, brightness(0) invert(1))' }} /> : site?.store.name}</span>
              <span className="gc-foot">
                <span style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 4, minWidth: 0, overflowWrap: 'anywhere' }}>
                  <span className="gc-label">{t('gift.card')}</span>
                  {card_line ? <span style={{ fontSize: 13, opacity: 0.85 }}>{card_line}</span> : null}
                </span>
                {first ? <span className="gc-amount">{first}</span> : null}
              </span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--uk-space-5)', alignContent: 'center' }}>
            <div>
              {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
              {own ? <h1 className="uk-heading">{heading || card.name}</h1> : heading ? <Heading level={2}>{heading}</Heading> : null}
              {intro ? <p className="uk-text uk-text--lg uk-text--muted" style={{ margin: 0 }}>{intro}</p> : !own && card.summary ? <p className="uk-text uk-text--lg uk-text--muted" style={{ margin: 0 }}>{card.summary}</p> : null}
            </div>
            {notes.length ? <ul className="gc-points">{notes.map((n, i) => <li key={i}><span style={{ display: 'inline-grid', color: 'var(--uk-color-accent)' }}><Icon name={iconOf(n.icon)} size={18} /></span>{n.text}</li>)}</ul> : null}
            {own ? (
              <ProductForm product={card} labels={labels} primary locale={site?.locale} />
            ) : (
              <>
                {amounts && amounts.choices.length > 1 ? (
                  <div>
                    <p style={{ margin: '0 0 var(--uk-space-2)', fontSize: 'var(--uk-text-sm)', fontWeight: 600 }}>{t('gift.amounts')}</p>
                    <ul className="gc-chips">
                      {amounts.choices.map((c) => <li key={c.id || c.name}>{c.url && c.url !== card.url ? <a className="uk-chip" href={c.url}>{c.name}</a> : <span className="uk-chip">{c.name}</span>}</li>)}
                    </ul>
                  </div>
                ) : null}
                <div><a className="uk-button uk-button--primary" href={card.url}><Icon name="gift" size={18} />{t('gift.buy')}</a></div>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
