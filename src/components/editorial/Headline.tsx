import { clsx } from 'clsx';

interface HeadlineProps {
  as?: 'h1' | 'h2';
  id?: string;
  lines: [string, string];
  className?: string;
  lineClassName?: [string?, string?];
}

/** Two-line display headline: roman, then italic. Lines rise out of their own clip. */
export function Headline({
  as: Tag = 'h2',
  id,
  lines,
  className,
  lineClassName = [],
}: HeadlineProps) {
  return (
    <Tag id={id} className={clsx('display', className)} data-headline>
      <span className={clsx('display-line', lineClassName[0])}>
        <span>{lines[0]}</span>
      </span>{' '}
      <span className={clsx('display-line', lineClassName[1])}>
        <span>{Tag === 'h1' ? lines[1] : <em>{lines[1]}</em>}</span>
      </span>
    </Tag>
  );
}
