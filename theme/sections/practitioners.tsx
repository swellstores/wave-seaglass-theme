import type { ImageData, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, Image, safeUrl, sectionColours } from 'ui-kit';

// The people who give the treatments: a portrait (an arch by default), name, role, credentials, specialties, a short
// bio that opens in place (no script), and "Book with …" (the merchant's link: the booking page, or a practitioner's
// own calendar). Swell has no staff records, so the team is written here; nobody is invented, and without anyone
// added the section shows nothing. A person without a photo gets their initials on a soft tile.
export const schema = {
  label: 'Practitioners',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Meet the team' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    {
      id: 'people', type: 'list', label: 'People', max: 16,
      item: [
        { id: 'photo', type: 'image', label: 'Portrait' },
        { id: 'name', type: 'text', label: 'Name' },
        { id: 'role', type: 'text', label: 'Role', help: 'For example, massage therapist.' },
        { id: 'credentials', type: 'text', label: 'Credentials or experience' },
        { id: 'specialties', type: 'text', label: 'Specialties', help: 'Separate them with commas.' },
        { id: 'bio', type: 'textarea', label: 'Bio' },
        { id: 'book_href', type: 'url', label: 'Book link', help: 'Use their calendar or the booking page.' },
      ],
      default: [],
    },
    { id: 'columns', type: 'select', label: 'Across on wide screens', options: ['3', '4', '2'], default: '3' },
    { id: 'shape', type: 'select', label: 'Portrait shape', options: ['arch', 'rounded', 'circle'], default: 'arch' },
    { id: 'link_label', type: 'text', label: 'Link label', help: 'For example, the whole team.' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .pr-grid { display: grid; gap: var(--uk-space-7) var(--uk-space-5); margin: 0; padding: 0; list-style: none; grid-template-columns: repeat(var(--pr-cols, 3), minmax(0, 1fr)); }
& .pr-photo { aspect-ratio: 4 / 5; }
& .pr-arch { border-radius: 999px 999px var(--uk-radius-md) var(--uk-radius-md); }
& .pr-circle { aspect-ratio: 1 / 1; border-radius: 50%; }
& .pr-initials { font-family: var(--uk-font-heading); font-size: clamp(32px, 5vw, 56px); color: var(--uk-color-accent-strong); }
& .pr-name { margin: var(--uk-space-4) 0 0; font-family: var(--uk-font-heading); font-weight: 400; font-size: var(--uk-heading-sm); line-height: 1.2; color: var(--uk-color-heading); }
& .pr-role { margin: 2px 0 0; font-size: var(--uk-text-sm); font-weight: 600; color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .pr-cred { margin: 2px 0 0; font-size: var(--uk-text-xs); color: var(--uk-color-text-muted); }
& .pr-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: var(--uk-space-3) 0 0; padding: 0; list-style: none; }
& .pr-tags li { padding: 4px 10px; border-radius: var(--uk-radius-pill); background: var(--uk-color-accent-soft); color: var(--uk-color-accent-strong); font-size: 12.5px; }
& .pr-bio { margin-top: var(--uk-space-3); border: 0; }
& .pr-bio > summary { padding: 6px 0; font-size: var(--uk-text-sm); color: var(--uk-color-ink); }
& .pr-bio > p { margin: var(--uk-space-2) 0 0; font-size: var(--uk-text-sm); white-space: pre-line; }
& .pr-book { display: inline-flex; align-items: center; gap: 6px; margin-top: var(--uk-space-3); font-size: var(--uk-text-sm); font-weight: 600; color: var(--uk-color-accent-text, var(--uk-color-accent)); text-decoration: none; }
& .pr-book:hover { text-decoration: underline; text-underline-offset: 4px; }
& .pr-card .uk-media img { transition: none; }
@media (prefers-reduced-motion: no-preference) {
  & .pr-card .uk-media img { transition: transform 1.2s cubic-bezier(.2, .7, .2, 1); }
  & .pr-card:hover .uk-media img { transform: scale(1.03); }
}
@media (max-width: 900px) { & .pr-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--uk-space-6) var(--uk-space-4); } }
@media (max-width: 420px) { & .pr-tags li { font-size: 12px; } }
`;

type Person = { photo?: ImageData | null; name?: string; role?: string; credentials?: string; specialties?: string; bio?: string; book_href?: string };
type Props = {
  t: Translate; eyebrow?: string; heading?: string; intro?: string; people?: Person[]; columns?: string; shape?: string; link_label?: string; link_href?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]?.toUpperCase() ?? '').join('');
const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? name;

export default function Practitioners({ t, eyebrow, heading, intro, people = [], columns = '3', shape = 'arch', link_label, link_href, tone = 'page', ...colours }: Props) {
  const team = (Array.isArray(people) ? people : []).filter((x) => x && x.name);
  if (!team.length) return null;
  const cols = columns === '4' ? 4 : columns === '2' ? 2 : 3;
  const frame = shape === 'circle' ? 'uk-media pr-photo pr-circle' : shape === 'rounded' ? 'uk-media pr-photo' : 'uk-media pr-photo pr-arch';
  const more = { href: link_label ? safeUrl(link_href) : undefined };
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        {eyebrow || heading || intro || more.href ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'end', justifyContent: 'space-between', gap: 'var(--uk-space-4)', marginBottom: 'var(--uk-space-7)' }}>
            <div style={{ maxWidth: '40rem' }}>
              {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
              {heading ? <Heading level={2}>{heading}</Heading> : null}
              {intro ? <p className="uk-text uk-text--lg uk-text--muted" style={{ margin: 0 }}>{intro}</p> : null}
            </div>
            {more.href ? <a className="uk-link" href={more.href}>{link_label}</a> : null}
          </div>
        ) : null}
        <ul className="pr-grid" style={{ '--pr-cols': String(Math.min(cols, Math.max(team.length, 2))) }}>
          {team.map((x, i) => {
            const name = x.name ?? '';
            const tags = String(x.specialties ?? '').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 6);
            const book = { href: safeUrl(x.book_href) };
            return (
              <li key={i} className="pr-card">
                <div className={frame}>
                  {x.photo?.url ? <Image image={x.photo} alt={x.photo.alt || ''} sizes="(max-width: 900px) 50vw, 30vw" /> : <span className="pr-initials" aria-hidden="true">{initials(name)}</span>}
                </div>
                <h3 className="pr-name">{name}</h3>
                {x.role ? <p className="pr-role">{x.role}</p> : null}
                {x.credentials ? <p className="pr-cred">{x.credentials}</p> : null}
                {tags.length ? <ul className="pr-tags" aria-label={t('practitioner.specialties') || undefined}>{tags.map((s, j) => <li key={j}>{s}</li>)}</ul> : null}
                {x.bio ? (
                  <details className="uk-disclosure pr-bio">
                    <summary>{t('practitioner.about', { name: firstName(name) }) || name}<Icon name="chevron" size={16} /></summary>
                    <p>{x.bio}</p>
                  </details>
                ) : null}
                {book.href && t('practitioner.book_with') ? <a className="pr-book" href={book.href}><Icon name="clock" size={16} />{t('practitioner.book_with', { name: firstName(name) })}</a> : null}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
