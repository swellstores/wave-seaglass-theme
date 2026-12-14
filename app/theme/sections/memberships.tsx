import type { ProductData, ProductList, SiteInfo, SubscriptionPlan, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, periodText, Price, sectionColours } from 'ui-kit';

// Membership tiers from the store's subscription products (Swell's own plans): each card has the tier's name, the
// first paragraph of its description, its price for each billing period (several plans become a choice), Swell's saving
// against buying once and a trial's terms when it has them, its benefits (the bullet list in its description) and Join,
// which subscribes through the cart and Swell's checkout. One tier can be highlighted. By default the list is every
// product and only the ones sold only by subscription show (a refill that also sells once is not a membership), so a
// store's memberships appear without setup; or pick them. The merchant's small print goes under the cards. Nothing
// without a membership.
export const schema = {
  label: 'Memberships',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Memberships' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'products', type: 'product_list', label: 'Memberships', max: 48, default: { from: 'all', limit: 48 } },
    { id: 'only', type: 'select', label: 'Show', options: ['products sold only by subscription', 'every product in the list'], default: 'products sold only by subscription' },
    { id: 'highlight', type: 'select', label: 'Highlighted tier', options: ['none', '1', '2', '3', '4'], default: '2' },
    { id: 'highlight_label', type: 'text', label: 'Highlighted tier label', default: 'Most popular' },
    { id: 'note', type: 'textarea', label: 'Small print under the tiers', help: 'For example, terms and canceling.' },
    { id: 'tone', type: 'select', label: 'Background', options: ['tint', 'page'], default: 'tint' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .mb-grid { display: grid; gap: var(--uk-space-5); margin: 0; padding: 0; list-style: none; grid-template-columns: repeat(var(--mb-cols, 3), minmax(0, 1fr)); align-items: stretch; }
& .mb-card { position: relative; display: flex; flex-direction: column; gap: var(--uk-space-4); height: 100%; padding: clamp(24px, 3vw, 36px); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .mb-card--lead { box-shadow: inset 0 0 0 2px var(--uk-color-accent), 0 24px 48px color-mix(in srgb, var(--uk-color-ink) 8%, transparent); }
& .mb-flag { position: absolute; top: 0; left: 50%; transform: translate(-50%, -50%); padding: 6px 14px; border-radius: var(--uk-radius-pill); background: var(--uk-color-accent); color: var(--uk-color-on-accent); font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
& .mb-name { margin: 0; font-family: var(--uk-font-heading); font-weight: 400; font-size: var(--uk-heading-md); line-height: 1.15; color: var(--uk-color-heading); }
& .mb-amount { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 8px; margin: 0; }
& .mb-amount .uk-price { font-family: var(--uk-font-heading); font-size: var(--uk-heading-lg); font-weight: 400; line-height: 1; color: var(--uk-color-heading); }
& .mb-per { font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .mb-save { display: inline-block; padding: 4px 10px; border-radius: var(--uk-radius-pill); background: var(--uk-color-accent-soft); color: var(--uk-color-accent-strong); font-size: 12.5px; font-weight: 700; }
& .mb-list { display: grid; gap: 10px; margin: 0; padding: var(--uk-space-4) 0 0; list-style: none; border-top: 1px solid var(--uk-color-line); font-size: var(--uk-text-sm); }
& .mb-list li { display: flex; gap: 10px; align-items: flex-start; }
& .mb-list .uk-icon { margin-top: 3px; color: var(--uk-color-accent); }
& .mb-plans { display: grid; gap: 8px; margin: 0; padding: 0; border: 0; }
& .mb-plan { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: var(--uk-radius-md); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); font-size: var(--uk-text-sm); cursor: pointer; }
& .mb-plan:has(input:checked) { box-shadow: inset 0 0 0 2px var(--uk-color-accent); }
& .mb-plan input { accent-color: var(--uk-color-accent); width: 18px; height: 18px; margin: 0; }
& .mb-foot { margin-top: auto; }
@media (max-width: 900px) { & .mb-grid { grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-6); } }
`;

type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; intro?: string; products?: ProductList | null; only?: string; highlight?: string; highlight_label?: string;
  note?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

type Per = { daily: string; weekly: string; monthly: string; yearly: string; every: (period: string) => string };
// What a plan's price is for: "a month", "every 3 months".
const perText = (per: Per, p: SubscriptionPlan, locale?: string): string => (p.interval_count === 1 ? per[p.interval] ?? '' : per.every(periodText(p.interval_count, p.interval, locale)));

function Tier({ t, p, lead, flag, per, locale }: { t: Translate; p: ProductData; lead: boolean; flag: string; per: Per; locale?: string }) {
  const plans = p.purchase?.subscription?.plans ?? [];
  const summary = p.description.find((b) => b.kind === 'p' && b.text)?.text ?? '';
  const benefits = p.description.filter((b) => b.kind === 'li' && b.text).slice(0, 8);
  const choose = (p.options ?? []).some((o) => o && (o.variant || o.required));
  const best = Math.max(0, ...plans.map((x) => x.savings ?? 0));
  const trial = p.purchase?.trial;
  // a plan's own free days before its first payment (Swell's billing schedule)
  const freeDays = plans.find((x) => typeof x.trial_days === 'number' && x.trial_days > 0)?.trial_days ?? 0;
  const one = plans.length === 1 ? plans[0] : null;
  const join = t('membership.join');
  let action;
  if (!p.available || !p.price) action = <span className="uk-button uk-button--secondary uk-button--full" aria-disabled="true">{t('product.sold_out')}</span>;
  else if (choose) action = <a className="uk-button uk-button--secondary uk-button--full" href={p.url}>{t('product.choose')}<span className="uk-visually-hidden">{`, ${p.name}`}</span></a>;
  else {
    action = (
      <form method="post" action="/cart/add" data-site-form="cart-add" style={{ display: 'grid', gap: 'var(--uk-space-3)' }}>
        <input type="hidden" name="product_id" value={p.id} />
        <input type="hidden" name="quantity" value="1" />
        {plans.length ? <input type="hidden" name="purchase_option[type]" value="subscription" /> : <input type="hidden" name="purchase_option[type]" value="standard" />}
        {one ? <input type="hidden" name="purchase_option[plan_id]" value={one.id} /> : null}
        {plans.length > 1 ? (
          <fieldset className="mb-plans">
            <legend className="uk-visually-hidden">{t('membership.plans')}</legend>
            {plans.map((x, i) => (
              <label key={x.id} className="mb-plan">
                <input type="radio" name="purchase_option[plan_id]" value={x.id} defaultChecked={i === 0} />
                <span style={{ flex: 1 }}>{x.name}</span>
                <span style={{ fontWeight: 600 }}>{`${x.price.formatted} ${perText(per, x, locale)}`}</span>
              </label>
            ))}
          </fieldset>
        ) : null}
        <button type="submit" className={lead ? 'uk-button uk-button--primary uk-button--full' : 'uk-button uk-button--secondary uk-button--full'} aria-label={`${join}, ${p.name}`}>{join}</button>
      </form>
    );
  }
  return (
    <div className={lead ? 'mb-card mb-card--lead' : 'mb-card'}>
      {lead && flag ? <span className="mb-flag">{flag}</span> : null}
      <div style={{ display: 'grid', gap: 'var(--uk-space-2)' }}>
        <h3 className="mb-name"><a href={p.url} style={{ color: 'inherit', textDecoration: 'none' }}>{p.name}</a></h3>
        {summary ? <p style={{ margin: 0, fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-text-muted)' }}>{summary}</p> : null}
      </div>
      {one || !plans.length ? (
        <p className="mb-amount">
          <Price price={one ? one.price : p.price} compare={one ? null : p.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} />
          {one ? <span className="mb-per">{perText(per, one, locale)}</span> : null}
        </p>
      ) : null}
      {best || trial || freeDays ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          {best && t('product.save') ? <span className="mb-save">{t('product.save', { percent: best })}</span> : null}
          {freeDays && t('membership.trial_days') ? <span className="mb-save">{t('membership.trial_days', { days: periodText(freeDays, 'daily', locale) })}</span> : null}
          {trial ? <span className="mb-per">{t('product.trial_then', { days: periodText(trial.trial_days, 'daily', locale), price: trial.price.formatted })}</span> : null}
        </div>
      ) : null}
      {benefits.length ? (
        <ul className="mb-list" aria-label={t('membership.includes') || undefined}>
          {benefits.map((b, i) => <li key={i}><Icon name="check" size={16} /><span>{b.text}</span></li>)}
        </ul>
      ) : null}
      <div className="mb-foot">{action}</div>
    </div>
  );
}

export default function Memberships({ t, site, eyebrow, heading, intro, products, only = 'products sold only by subscription', highlight = '2', highlight_label, note, tone = 'tint', ...colours }: Props) {
  const all = (products?.items ?? []).filter((p) => p && typeof p.id === 'string');
  const tiers = (only === 'every product in the list' ? all : all.filter((p) => (p.purchase?.subscription?.plans?.length ?? 0) > 0 && !p.purchase.standard)).slice(0, 4);
  if (!tiers.length) return null;
  const per: Per = {
    daily: t('membership.per_day'), weekly: t('membership.per_week'), monthly: t('membership.per_month'), yearly: t('membership.per_year'),
    every: (period: string) => t('membership.per_period', { period }),
  };
  const lead = /^[1-4]$/.test(highlight) && Number(highlight) <= tiers.length ? Number(highlight) - 1 : -1;
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        {eyebrow || heading || intro ? (
          <div style={{ maxWidth: '40rem', margin: '0 auto var(--uk-space-8)', textAlign: 'center' }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading level={2}>{heading}</Heading> : null}
            {intro ? <p className="uk-text uk-text--lg uk-text--muted" style={{ margin: '0 auto' }}>{intro}</p> : null}
          </div>
        ) : null}
        <ul className="mb-grid" style={{ '--mb-cols': String(Math.max(tiers.length, 1)), maxWidth: tiers.length === 1 ? 480 : tiers.length === 2 ? 860 : undefined, margin: '0 auto' }}>
          {tiers.map((p, i) => <li key={p.id}><Tier t={t} p={p} lead={i === lead} flag={highlight_label ?? ''} per={per} locale={site?.locale} /></li>)}
        </ul>
        {note ? <p style={{ maxWidth: '44rem', margin: 'var(--uk-space-6) auto 0', fontSize: 'var(--uk-text-xs)', textAlign: 'center', color: 'var(--uk-color-text-muted)', whiteSpace: 'pre-line' }}>{note}</p> : null}
      </Container>
    </section>
  );
}
