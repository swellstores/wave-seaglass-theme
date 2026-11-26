import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, Image, Price, QuickAdd, sectionColours, Stars } from 'ui-kit';

// Packages and series, sold as named experiences: each with its photo, name, what's included (the bullet list in its
// description, else its first lines), its session counts (the values of its "Sessions" option, each with its own price;
// the option's name is the theme setting sessions_name, which the treatment menus read too), its price with Swell's
// saving against its compare-at price, and Buy (one click when there is nothing to choose, else to its page to choose).
// By default the list is every product and only bundles and products with a sessions option show, so a store's packages
// appear without setup; or pick a category. Nothing without a package.
export const schema = {
  label: 'Packages and series',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Packages and series' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'products', type: 'product_list', label: 'Packages', max: 48, default: { from: 'all', limit: 48 } },
    { id: 'only', type: 'select', label: 'Show', options: ['bundles and series', 'every product in the list'], default: 'bundles and series' },
    { id: 'limit', type: 'select', label: 'At most', options: ['3', '6', '9'], default: '6' },
    { id: 'note', type: 'textarea', label: 'Small print under the packages (how long they last, sharing)' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .pk-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: var(--uk-space-5); margin: 0; padding: 0; list-style: none; }
& .pk-card { display: flex; flex-direction: column; height: 100%; overflow: hidden; border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .pk-photo { aspect-ratio: 3 / 2; border-radius: 0; }
& .pk-body { display: flex; flex-direction: column; gap: var(--uk-space-3); flex: 1; padding: var(--uk-space-5); }
& .pk-name { margin: 0; font-family: var(--uk-font-heading); font-weight: 400; font-size: var(--uk-heading-sm); line-height: 1.2; color: var(--uk-color-heading); }
& .pk-name a { color: inherit; text-decoration: none; }
& .pk-name a:hover { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .pk-list { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .pk-list li { display: flex; gap: 8px; }
& .pk-list .uk-icon { margin-top: 3px; color: var(--uk-color-accent); }
& .pk-meta { display: inline-flex; align-items: center; gap: 6px; font-size: var(--uk-text-sm); font-weight: 600; color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .pk-foot { display: grid; gap: var(--uk-space-3); margin-top: auto; padding-top: var(--uk-space-3); border-top: 1px solid var(--uk-color-line); }
& .pk-price { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; }
& .pk-price .uk-price { font-size: var(--uk-text-lg); }
& .pk-save { padding: 3px 10px; border-radius: var(--uk-radius-pill); background: var(--uk-color-accent-soft); color: var(--uk-color-accent-strong); font-size: 12.5px; font-weight: 700; }
& .pk-card .uk-media img { transition: none; }
@media (prefers-reduced-motion: no-preference) {
  & .pk-card .uk-media img { transition: transform 1.2s cubic-bezier(.2, .7, .2, 1); }
  & .pk-card:hover .uk-media img { transform: scale(1.04); }
}
`;

type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; intro?: string; products?: ProductList | null; only?: string; limit?: string; note?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
// The sessions option's values, "3 · 6 · 10 sessions" when they share a word.
function sessionsOf(p: ProductData, name: string): string {
  const o = (p.options ?? []).find((x) => x && same(x.name, name || 'Sessions') && x.values?.length);
  if (!o) return '';
  const parts = o.values.map((v) => /^\s*(\d+)\s*(\D.*?)?\s*$/.exec(v));
  if (parts.every((m) => m)) {
    const word = parts.find((m) => m![2])?.[2] ?? o.name.toLowerCase();
    return `${parts.map((m) => m![1]).join(' · ')} ${word}`;
  }
  return o.values.join(' · ');
}

// A reviews app's rating (product.rating): the stars and the count, read out in the Store text's words; nothing without one.
function CardStars({ p, t }: { p: ProductData; t: Translate }) {
  const r = p.rating;
  if (!r || !(r.count > 0)) return null;
  return (
    <p className="uk-card-rating" style={{ margin: 0 }}>
      <Stars average={r.average} />
      <span aria-hidden="true">{`(${r.count})`}</span>
      <span className="uk-visually-hidden">{t('product.rated', { average: r.average, count: r.count })}</span>
    </p>
  );
}

export default function Packages({ t, site, eyebrow, heading, intro, products, only = 'bundles and series', limit = '6', note, tone = 'page', ...colours }: Props) {
  // the sessions option's name: the theme's setting (its default without theme settings in the site data)
  const setting = site?.theme_settings?.sessions_name;
  const sessions_name = typeof setting === 'string' ? setting : 'Sessions';
  const all = (products?.items ?? []).filter((p) => p && typeof p.id === 'string');
  const max = limit === '3' ? 3 : limit === '9' ? 9 : 6;
  const shown = (only === 'every product in the list' ? all : all.filter((p) => p.type === 'bundle' || !!sessionsOf(p, sessions_name))).slice(0, max);
  if (!shown.length) return null;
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
        <ul className="pk-grid">
          {shown.map((p) => {
            const items = p.description.filter((b) => b.kind === 'li' && b.text).slice(0, 6);
            const lead = items.length ? '' : p.summary;
            const sessions = sessionsOf(p, sessions_name);
            const off = p.price && p.compare_at && p.compare_at.amount > p.price.amount ? Math.round((1 - p.price.amount / p.compare_at.amount) * 100) : 0;
            const varies = (p.options ?? []).some((o) => o && o.variant && (o.values?.length ?? 0) > 1);
            return (
              <li key={p.id}>
                <div className="pk-card">
                  {p.image ? <a href={p.url} className="uk-media pk-photo" tabIndex={-1} aria-hidden="true"><Image image={p.image} alt="" sizes="(max-width: 900px) calc(100vw - 48px), 33vw" /></a> : null}
                  <div className="pk-body">
                    <h3 className="pk-name"><a href={p.url}>{p.name}</a></h3>
                    <CardStars p={p} t={t} />
                    {sessions ? <span className="pk-meta"><Icon name="sparkle" size={16} />{sessions}</span> : null}
                    {items.length ? (
                      <ul className="pk-list" aria-label={t('package.includes') || undefined}>{items.map((b, i) => <li key={i}><Icon name="check" size={15} /><span>{b.text}</span></li>)}</ul>
                    ) : lead ? <p style={{ margin: 0, fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-text-muted)' }}>{lead}</p> : null}
                    <div className="pk-foot">
                      <div className="pk-price">
                        {varies && p.price ? <span className="uk-price">{t('treatment.from', { price: p.price.formatted })}</span> : <Price price={p.price} compare={p.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} />}
                        {off >= 1 && t('product.save') ? <span className="pk-save">{t('product.save', { percent: off })}</span> : null}
                      </div>
                      <QuickAdd product={p} labels={{ add: t('package.buy'), choose: t('product.choose') }} full variant="primary" />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {note ? <p style={{ maxWidth: '44rem', margin: 'var(--uk-space-6) 0 0', fontSize: 'var(--uk-text-xs)', color: 'var(--uk-color-text-muted)', whiteSpace: 'pre-line' }}>{note}</p> : null}
      </Container>
    </section>
  );
}
