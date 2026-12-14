import type { ProductList, Translate } from 'ui-kit';
import { SellList } from 'ui-kit';

// The treatment's add-ons (its up-sells by default), each with one-click add where there's nothing to choose.
export const schema = {
  label: 'Add-ons',
  icon: 'grid',
  fields: [
    { id: 'products', type: 'product_list', label: 'Add-ons', help: 'Shows the treatment\'s up-sells.', max: 4, default: { from: 'up_sells', limit: 3 } },
  ],
} as const;

type Props = { t: Translate; products?: ProductList | null };

export default function TreatmentAddons({ t, products }: Props) {
  if (!products?.items?.length || !t('treatment.addons')) return null;
  return (
    <div>
      <h2 style={{ margin: '0 0 var(--uk-space-3)', fontFamily: 'var(--uk-font-heading)', fontSize: 'var(--uk-heading-sm)', fontWeight: 400, color: 'var(--uk-color-heading)' }}>{t('treatment.addons')}</h2>
      <SellList list={products} labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out'), rating: (average, count) => t('product.rated', { average, count }) }} />
    </div>
  );
}
