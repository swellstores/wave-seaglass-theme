import { CartLink, Container, Icon, NavMenu, Notice, safeUrl, sectionColours, telHref } from 'ui-kit';
import type { MenuData, SiteInfo, Translate } from 'ui-kit';

// The site's header with booking up front: the logo (the theme settings' image, else the store's name) links home, the
// store's menu (Swell's menu editor), search, the account, the cart and a Book button (to the theme setting book_href;
// none when it is empty). On wide screens a slim line above it carries the store's phone (from the store's settings) and
// the merchant's own short line (hours, a location). Unless the theme setting sticky_header is off, the header stays at
// the top of the window as the page scrolls (its section's wrapper is sticky, so it stays stuck on every page; it carries
// ui-kit's uk-header-sticky marker, so other sticky pieces and anchors clear it through --uk-header-sticky). The menu
// folds behind a menu button when it doesn't fit beside the rest (an estimate from the links' text). On phones the Book
// button can give way to the bottom booking bar. A button of the header's own (button_label and button_href, "Get a demo")
// takes the Book button's place; beside a cart it is in the menu on phones. A site with nothing to sell (site.shop false)
// has no search, no cart and, unless there is something to sign in for, no account. #main-content, after the header and
// before a failed action's notice, is where the platform's skip link goes.
export const schema = {
  label: 'Header with booking',
  fields: [
    { id: 'menu', type: 'menu', label: 'Menu', default: 'main_menu' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['left', 'centered'], default: 'left' },
    { id: 'top_line', type: 'text', label: 'Short line above the header on wide screens', help: 'For example, hours or a location.' },
    { id: 'show_phone', type: 'select', label: 'The store\'s phone above the header', options: ['show', 'hide'], default: 'show' },
    { id: 'button_label', type: 'text', label: 'Button label', help: 'With a link, this button takes the place of the Book button.' },
    { id: 'button_href', type: 'url', label: 'Button link' },
    { id: 'book_on_phones', type: 'select', label: 'Book button on phones', help: 'The bottom bar already has one.', options: ['hide', 'show'], default: 'hide' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& { position: relative; z-index: 50; }
&:has(.uk-header-sticky) { position: sticky; top: 0; }
& .bh-top { font-size: var(--uk-text-xs); color: var(--uk-color-text-muted); border-bottom: 1px solid var(--uk-color-line); }
& .bh-top a { color: inherit; text-decoration: none; }
& .bh-top a:hover { color: var(--uk-color-ink); text-decoration: underline; text-underline-offset: 3px; }
& .bh-icon { display: inline-grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 0; border-radius: var(--uk-radius-pill); background: transparent; color: var(--uk-color-ink); cursor: pointer; }
& .bh-icon:hover { background: var(--uk-color-muted-bg); }
& .bh-book { min-height: 42px; padding: 0 22px; }
& .bh-own { flex: none; margin-inline-start: clamp(0px, 2vw - 4px, 8px); width: max-content; max-width: 260px; padding-block: 6px; line-height: 1.2; text-align: center; white-space: normal; }
& .bh-own > span { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: anywhere; text-wrap: balance; }
& .bh-logo { flex: 0 1 auto; min-width: min(96px, 30vw); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--uk-font-heading); font-size: clamp(22px, 5.4vw, 28px); font-weight: 400; letter-spacing: -.01em; color: var(--uk-color-heading); text-decoration: none; }
& .bh-logo--two { min-width: 60px; }
& .bh-logo--long { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; font-size: clamp(16px, 5vw, 24px); line-height: 1.15; text-wrap: balance; white-space: normal; }
& .bh-centered > .bh-logo--long { text-align: center; }
& .bh-centered { grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); }
& .bh-centered--own { grid-template-columns: minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr); }
& .bh .uk-nav-link { font-size: var(--uk-text-sm); }
& .bh .uk-nav-link:hover { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
@media (prefers-reduced-motion: no-preference) {
  & .bh-icon { transition: background-color .2s ease; }
  & .bh .uk-nav-link { transition: color .2s ease; }
}
@media (max-width: 900px) {
  & .bh-top { display: none; }
  & .bh-centered { grid-template-columns: minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr); }
  & .bh-centered > .bh-logo { min-width: 0; }
  & .bh-book--wide { display: none; }
  & .bh-book { min-height: 38px; padding: 0 14px; font-size: 14px; }
  & .bh-own { max-width: min(260px, max(46vw - 68px, 100vw - var(--bh-beside), min(var(--bh-word), 28vw))); padding: 5px clamp(10px, 3.4vw - 2px, 14px); font-size: clamp(13px, 3.6vw, 14px); }
}
`;

type Props = {
  t: Translate; menu?: MenuData | null; layout?: string; top_line?: string; show_phone?: string; book_on_phones?: string; button_label?: string; button_href?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string; site?: SiteInfo;
};

// A text's width at 15 px, generously: a full-width character 15, a capital 10, any other 7.5.
const WIDE = /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/u;
const textWidth = (s: string) => [...s].reduce((w, c) => w + (WIDE.test(c) ? 15 : /\p{Lu}/u.test(c) ? 10 : 7.5), 0);
// Its longest word's.
const longest = (s: string) => Math.max(...s.split(/\s+/).map(textWidth));

// Whether the menu fits on the row beside the logo and the buttons: '' (from 901 px), uk-fold-lg (from 1200 px) or
// uk-fold-all (behind the menu button at every width). Each link's text with 32 px between links and 22 px for a
// dropdown's chevron, against the 1200 px container (or 901 px) less its gutters, the logo, the icons and the button
// (book: its width). Without a shop there is no search or cart to count, and the account only where it shows.
function foldOf(menu: MenuData | null | undefined, logo: number, book: number, centered: boolean, shop: boolean, account: boolean) {
  const items = (menu?.items ?? []).filter((i) => i && typeof i.name === 'string');
  if (!items.length) return '';
  const nav = items.reduce((w, i) => w + textWidth(i.name) + (i.items?.length ? 22 : 0), 0) + 32 * (items.length - 1);
  const rest = centered ? 0 : logo + (shop ? 3 * 40 + 70 + 5 * 24 : (account ? 40 : 0) + 3 * 24) + book;
  if (nav <= 901 - 96 - rest) return '';
  return nav <= 1200 - 96 - rest ? 'uk-fold-lg' : 'uk-fold-all';
}

export default function BookingHeader({ t, menu, layout = 'left', top_line, show_phone = 'show', book_on_phones = 'hide', button_label, button_href, site, ...colours }: Props) {
  const name = site?.store.name ?? '';
  const logo = site?.brand.logo ?? null;
  const width = site?.brand.logo_width ?? null;
  const mark = logo ? {
    src: logo.url.startsWith('https://cdn.swell.store/') && !logo.url.includes('?') ? `${logo.url}?width=${(width ?? 200) * 2}` : logo.url,
    alt: logo.alt || name || t('navigation.home') || 'Home',
    w: logo.width && logo.height ? (width ?? Math.round((44 * logo.width) / logo.height)) : undefined,
    h: logo.width && logo.height ? (width ? Math.round((width * logo.height) / logo.width) : 44) : undefined,
  } : null;
  const phone = show_phone !== 'hide' ? site?.store.support_phone ?? null : null;
  // the theme's settings (every one, defaults filled in; without them in the site data, the defaults)
  const ts = site?.theme_settings ?? {};
  // (on a site with nothing to sell, not the address the setting starts with: book_bar.tsx)
  const shopless = site?.shop === false, book = typeof ts.book_href === 'string' ? ts.book_href : '/pages/book';
  const link = { phone: telHref(phone), book: shopless && book === '/pages/book' ? undefined : safeUrl(book) };
  const sticky = ts.sticky_header !== false;
  // nothing to sell yet: no search and no cart; the account only on a site whose customers sign in to see it, on one that
  // sells plans, and for a customer who is signed in (as the core header)
  const shop = site?.shop !== false;
  const account = site?.store.accounts !== 'disabled' && (shop || site?.plans === true || !!site?.store_access || site?.shopper?.signed_in === true);
  const centered = layout === 'centered';
  const bookText = t('booking.book');
  // the header's own button, once it has both its words and its link
  const label = typeof button_label === 'string' ? button_label.trim() : '';
  const own = { label, url: label ? safeUrl(button_href) : undefined };
  // beside that button, or without a shop, a long name takes two lines rather than being cut: on phones, and where it is
  // too long for one on wide screens too, in the width the two need (nameMax)
  const two = !mark && (!!own.url || !shop);
  const long = two && textWidth(name) > 90;
  const nameMax = two && textWidth(name) > 190 ? Math.min(Math.ceil((textWidth(name) + longest(name)) * 0.7), 260) : 260;
  const room = nameMax < 260 ? nameMax : Math.min(Math.max(mark ? (mark.w ?? width ?? 220) : textWidth(name) * 1.9, 96), 240);
  const fold = foldOf(menu, room, own.url ? Math.min(textWidth(label) + 44, 260) + 8 : link.book && bookText ? textWidth(bookText) + 48 : 0, centered && !own.url, shop, account);
  const notice = site?.notice;
  const failed = !!t('errors.try_again') && (notice?.code === 'invalid' || notice?.code === 'unavailable');
  const logoLink = mark || name ? (
    <a className={long ? 'bh-logo bh-logo--two bh-logo--long' : two ? 'bh-logo bh-logo--two' : 'bh-logo'} href="/" style={{ maxWidth: mark ? room : nameMax }}>
      {mark ? (
        <img src={mark.src} alt={mark.alt} width={mark.w} height={mark.h} style={{ display: 'block', width: mark.w ?? 'auto', height: mark.w || width ? 'auto' : 44, maxWidth: !mark.w && width ? `min(${width}px, 100%)` : '100%', maxHeight: 'min(64px, 12vw)', aspectRatio: mark.w ? `${mark.w} / ${mark.h}` : undefined, objectFit: 'contain', objectPosition: centered ? 'center' : 'calc(50% - 50% * var(--uk-dir, 1)) center', margin: centered ? '0 auto' : undefined }} />
      ) : name}
    </a>
  ) : null;
  const inMenu = own.url && shop ? <li className="uk-only-sm"><a className="uk-button uk-button--primary uk-button--full" href={own.url}>{own.label}</a></li> : null;
  const nav = <NavMenu menu={menu} label={t('navigation.menu')} levels={2}>{inMenu}</NavMenu>;
  // on phones its label stays on one line where the logo, the menu button and the account leave it the room; else it
  // takes two, never narrower than its longest word (word)
  const beside = Math.ceil((mark ? room : Math.max(textWidth(name) * 1.35, 96)) + 112 + (account ? 44 : 0));
  const word = Math.min(Math.ceil(longest(label) * 0.87) + 20, 108);
  const button = own.url ? (
    <a className={shop ? 'uk-button uk-button--primary bh-book bh-own uk-hide-sm' : 'uk-button uk-button--primary bh-book bh-own'} href={own.url} style={{ '--bh-beside': `${beside}px`, '--bh-word': `${word}px` }}><span>{own.label}</span></a>
  ) : link.book && bookText ? <a className={book_on_phones === 'show' ? 'uk-button uk-button--primary bh-book' : 'uk-button uk-button--primary bh-book bh-book--wide'} href={link.book} style={{ marginInlineStart: 8 }}>{bookText}</a> : null;
  const actions = (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
      {shop ? (
        <form action="/search" role="search" aria-label={t('search.search') || 'Search'} style={{ display: 'flex' }}>
          <button type="submit" className="bh-icon" aria-label={t('search.search') || 'Search'}><Icon name="search" size={20} /></button>
        </form>
      ) : null}
      {account ? <a className="bh-icon bh-account" href="/account" aria-label={t('account.title') || 'Account'}><Icon name="user" size={20} /></a> : null}
      {shop ? <CartLink label={t('cart.title')} /> : null}
      {button}
    </div>
  );
  return (
    <>
      <div className={sticky ? 'bh uk-header-sticky' : 'bh'} style={{ background: 'var(--uk-color-bg)', borderBottom: '1px solid var(--uk-color-line)', ...sectionColours(colours) }}>
        {phone || top_line ? (
          <div className="bh-top">
            <Container>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, minHeight: 36 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>{top_line ? <><Icon name="clock" size={14} />{top_line}</> : null}</span>
                {phone && link.phone ? <a href={link.phone} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="phone" size={14} /><bdi>{phone}</bdi></a> : null}
              </div>
            </Container>
          </div>
        ) : null}
        <header style={{ position: 'relative' }}>
          <Container>
            {centered ? (
              <div className={own.url ? 'bh-centered bh-centered--own' : 'bh-centered'} style={{ display: 'grid', alignItems: 'center', gap: 'clamp(8px, 3vw, 32px)', minHeight: 80 }}>
                <div className={!menu?.items?.length ? undefined : own.url && fold === 'uk-fold-all' ? fold : 'uk-fold-lg'} style={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>{nav}</div>
                {logoLink}
                {actions}
              </div>
            ) : (
              <div className={fold || undefined} style={{ display: 'flex', alignItems: 'center', gap: 'clamp(8px, 3vw, 40px)', minHeight: 80 }}>
                {logoLink}
                {nav}
                <div style={{ marginInlineStart: 'auto' }}>{actions}</div>
              </div>
            )}
          </Container>
        </header>
      </div>
      <span id="main-content" tabIndex={-1} />
      {failed ? (
        <Container>
          <div style={{ paddingTop: 'var(--uk-space-4)' }}>
            <Notice notice={notice} messages={{ invalid: t('errors.try_again')!, unavailable: t('errors.try_again')! }} />
          </div>
        </Container>
      ) : null}
    </>
  );
}
