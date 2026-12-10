import type { ViewportOptions } from 'motion/react';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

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
  direction?: Direction;
  distance?: number;
  delay?: number;
  blur?: boolean;
  scale?: boolean;
  amount?: number;
  viewport?: ViewportOptions;
}

export function Reveal({
  children,
  className,
  as = 'div',
}: RevealProps) {
  const Tag = tags[as];
  return <Tag className={className}>{children}</Tag>;
}
