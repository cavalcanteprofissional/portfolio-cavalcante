const tags = {
  div: 'div',
  section: 'section',
  p: 'p',
  h2: 'h2',
  h3: 'h3',
  span: 'span',
  li: 'li',
  a: 'a',
  ul: 'ul',
} as const;

type ElementTag = keyof typeof tags;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  as?: ElementTag;
}

export function Reveal({ children, className, as = 'div' }: RevealProps) {
  const Tag = tags[as];
  return <Tag className={className}>{children}</Tag>;
}
