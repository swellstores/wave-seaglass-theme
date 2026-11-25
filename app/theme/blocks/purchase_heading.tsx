// A small heading over the buying blocks (prepay, or give it as a gift). Empty: nothing.
export const schema = {
  label: 'Buying heading',
  icon: 'text',
  fields: [
    { id: 'text', type: 'text', label: 'Heading', default: 'Prepay, or give it as a gift' },
  ],
} as const;

type Props = { text?: string };

export default function PurchaseHeading({ text }: Props) {
  const value = typeof text === 'string' ? text.trim() : '';
  if (!value) return null;
  return <h2 style={{ margin: '0 0 calc(var(--uk-space-3) - var(--uk-space-5))', fontSize: 'var(--uk-text-sm)', fontWeight: 700, letterSpacing: '.04em', color: 'var(--uk-color-heading)' }}>{value}</h2>;
}
