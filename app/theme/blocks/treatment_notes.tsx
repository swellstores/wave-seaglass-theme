import { Icon } from 'ui-kit';

// The merchant's notes on every treatment (arrival, what to bring), each with an icon. Only what the merchant writes;
// nothing without any.
export const schema = {
  label: 'Notes',
  icon: 'list',
  fields: [
    {
      id: 'points', type: 'list', label: 'Notes', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['clock', 'leaf', 'heart', 'check', 'shield', 'chat'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
  ],
} as const;

const ICONS = ['clock', 'leaf', 'heart', 'check', 'shield', 'chat'] as const;
const iconOf = (v: unknown) => ((ICONS as readonly string[]).includes(v as string) ? (v as (typeof ICONS)[number]) : 'check');

type Props = { points?: { icon?: string; text?: string }[] };

export default function TreatmentNotes({ points }: Props) {
  const notes = (points ?? []).filter((x) => x && x.text);
  if (!notes.length) return null;
  return (
    <ul className="td-notes">
      {notes.map((n, i) => <li key={i}><span style={{ display: 'inline-grid', color: 'var(--uk-color-accent)' }}><Icon name={iconOf(n.icon)} size={18} /></span>{n.text}</li>)}
    </ul>
  );
}
