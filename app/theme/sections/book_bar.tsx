import { Icon, safeUrl, telHref } from 'ui-kit';
import type { SiteInfo, Translate } from 'ui-kit';

// Booking within thumb's reach: on phones a bar fixed to the bottom of the window with Call (the store's phone, from
// its settings), Directions (the merchant's map link) and Book (to the theme setting book_href); on wide screens nothing
// by default (the sticky header's Book button is in view there), or one floating Book button at the bottom right. None of the leading spa themes has
// one, and most of their visitors are on phones. It keeps room for itself at the end of the page on phones, so it never
// covers the footer's last line, and it stays off the booking page itself. On a site with nothing to sell (site.shop false)
// Book shows only once book_href is the merchant's own: the address it starts with is a page such a site may not have, and
// its header has the site's own button. Put it in the footer group so every page has it.
export const schema = {
  label: 'Booking bar',
  fields: [
    { id: 'show_call', type: 'select', label: 'Call button', help: 'Calls the store\'s phone number.', options: ['show', 'hide'], default: 'show' },
    { id: 'directions_href', type: 'url', label: 'Directions link', help: 'Use your map listing. Leave empty to hide the button.' },
    { id: 'wide', type: 'select', label: 'On wide screens', help: 'The header\'s Book button stays in view there.', options: ['hide', 'floating button'], default: 'hide' },
  ],
} as const;

export const styles = `
& .bb { inset-inline: 0; bottom: 0; z-index: 40; display: flex; gap: var(--uk-space-2); padding: 10px 16px calc(10px + env(safe-area-inset-bottom)); background: var(--uk-color-bg); border-top: 1px solid var(--uk-color-line); box-shadow: 0 -10px 28px color-mix(in srgb, var(--uk-color-ink) 9%, transparent); }
& .bb-room { height: calc(70px + env(safe-area-inset-bottom)); }
& .bb .uk-button { min-height: 48px; padding: 0 16px; }
& .bb-book { flex: 1 1 auto; }
& .bb-side { flex: 0 1 auto; }
& .bb--sides .bb-side { flex: 1 1 0; }
@media (min-width: 901px) {
  & .bb-room { display: none; }
  & .bb { inset-inline: auto 24px; bottom: 24px; padding: 0; background: transparent; border: 0; box-shadow: none; }
  & .bb-side { display: none; }
  & .bb-book { box-shadow: 0 10px 30px color-mix(in srgb, var(--uk-color-ink) 22%, transparent); }
  & .bb--narrow-only { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  & .bb-book { transition: transform .25s ease, filter .25s ease; }
  & .bb-book:hover { transform: translateY(-2px); }
}
`;

type Props = { t: Translate; site?: SiteInfo; show_call?: string; directions_href?: string; wide?: string };

export default function BookBar({ t, site, show_call = 'show', directions_href, wide = 'hide' }: Props) {
  const phone = show_call !== 'hide' ? site?.store.support_phone ?? null : null;
  // where Book goes: the theme's setting (its default without theme settings in the site data)
  const set = site?.theme_settings?.book_href, book = typeof set === 'string' ? set : '/pages/book';
  const own = site?.shop !== false || book !== '/pages/book';
  const link = { book: own ? safeUrl(book) : undefined, call: telHref(phone), map: safeUrl(directions_href) };
  const bookText = t('booking.book');
  // not on the booking page itself
  if (link.book && site?.page.path && link.book.split(/[?#]/)[0] === site.page.path) return null;
  if (!(link.book && bookText) && !link.call && !link.map) return null;
  return (
    <>
      <div className="bb-room" aria-hidden="true" />
      <nav className={!own ? 'bb bb--narrow-only bb--sides' : wide === 'hide' ? 'bb bb--narrow-only' : 'bb'} aria-label={(own && t('booking.bar')) || undefined} style={{ position: 'fixed' }}>
        {link.call ? (
          <a className="uk-button uk-button--secondary bb-side" href={link.call} aria-label={t('booking.call_named', { phone: phone ?? '' }) || undefined}>
            <Icon name="phone" size={18} />{t('booking.call')}
          </a>
        ) : null}
        {link.map ? (
          <a className="uk-button uk-button--secondary bb-side" href={link.map}>
            <Icon name="pin" size={18} />{t('booking.directions')}
          </a>
        ) : null}
        {link.book && bookText ? <a className="uk-button uk-button--primary bb-book" href={link.book}><Icon name="clock" size={18} />{bookText}</a> : null}
      </nav>
    </>
  );
}
