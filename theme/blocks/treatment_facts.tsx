import type { ProductData, SectionContext, SiteInfo, Translate } from 'ui-kit';
import { Icon, sectionProduct } from 'ui-kit';

// The treatment's facts between two rules: its durations (its "Duration" option or attribute: the theme setting
// duration_name), its price ("from" the least when its lengths differ; shown when the page sells it only by booking)
// and its rating from a reviews app. Nothing without any.
export const schema = {
  label: 'Duration and rating',
  icon: 'clock',
  fields: [
    { id: 'price', type: 'select', label: 'Price (when the page only books it)', options: ['hide', 'show'], default: 'hide' },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext; price?: string };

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

export default function TreatmentFacts({ t, site, section, price }: Props) {
  const item = sectionProduct(section);
  if (!item) return null;
  const ts = site?.theme_settings ?? {};
  const time = durations(item, typeof ts.duration_name === 'string' ? ts.duration_name : 'Duration');
  const rating = item.rating && item.rating.count > 0 && t('product.rating') ? item.rating : null;
  const cost = price === 'show' && item.price ? item.price : null;
  if (!time && !rating && !cost) return null;
  return (
    <p className="td-facts">
      {time ? <span className="td-fact"><Icon name="clock" size={18} /><span className="uk-visually-hidden">{`${t('treatment.duration')}: `}</span><strong>{time}</strong></span> : null}
      {cost ? <span className="td-fact"><strong>{item.options.some((o) => o.variant && o.values.length > 1) ? t('treatment.from', { price: cost.formatted }) : cost.formatted}</strong></span> : null}
      {rating ? (
        <span className="td-fact">
          <span aria-hidden="true" style={{ display: 'inline-flex', gap: 2, color: 'var(--uk-color-highlight)' }}>
            {Array.from({ length: Math.round(Math.min(5, Math.max(0, rating.average))) }, (_, i) => <Icon key={i} name="star" size={14} />)}
          </span>
          {t('product.rating', { average: String(Math.round(rating.average * 10) / 10), count: String(rating.count) })}
        </span>
      ) : null}
    </p>
  );
}
