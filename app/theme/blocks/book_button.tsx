import type { SectionContext, Translate } from 'ui-kit';
import { Icon, sectionProduct } from 'ui-kit';

// The Book button: to the booking section on this page (#book) or the booking page. With it on the page, the buying
// blocks under it sit in a box (the section's styles), as the second way to act.
export const schema = {
  label: 'Book button',
  icon: 'calendar',
  fields: [
    { id: 'href', type: 'url', label: 'Link', help: 'Use #book for the booking section on this page.', default: '#book' },
  ],
} as const;

type Props = { t: Translate; section?: SectionContext; href?: string };

export default function BookButton({ t, section, href }: Props) {
  const item = sectionProduct(section);
  if (!item || !href || !t('booking.book')) return null;
  return (
    <a className="uk-button uk-button--primary uk-button--full" href={href} aria-label={t('booking.book_named', { name: item.name }) || undefined}>
      <Icon name="clock" size={18} />{t('booking.book')}
    </a>
  );
}
