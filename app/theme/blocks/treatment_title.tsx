import type { SectionContext, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, sectionProduct } from 'ui-kit';

// The treatment's trail (Home › its category › it) and its name: the page's h1 on its own page, else an h2. Nothing
// outside a product section.
export const schema = {
  label: 'Name',
  icon: 'text',
  fields: [
    { id: 'trail', type: 'select', label: 'Breadcrumbs above it', options: ['show', 'hide'], default: 'show' },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext; trail?: string };

export default function TreatmentTitle({ t, site, section, trail }: Props) {
  const item = sectionProduct(section);
  if (!item) return null;
  const own = site?.page.kind === 'product' && item.url === site.page.path;
  return (
    <div style={{ display: 'grid', gap: 'var(--uk-space-3)' }}>
      {trail === 'hide' ? null : <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, item.category, { name: item.name, url: item.url }]} label={t('navigation.breadcrumb')} />}
      {own ? <h1 className="td-title">{item.name}</h1> : <h2 className="td-title">{item.name}</h2>}
    </div>
  );
}
