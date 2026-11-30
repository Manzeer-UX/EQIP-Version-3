import { Fragment, type ElementType, type ReactNode, type HTMLAttributes } from 'react';
import { cssVars } from '@/lib/utils';

type SplitProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  /** Text to animate word by word. `|` starts a new line, `*…*` marks the accent (em) part. */
  text: string;
};

/**
 * Headline that reveals word by word (the v1 `[data-split]` effect).
 * Example: text="From hidden logic|to *a living ontology.*"
 */
export function Split({ as: Tag = 'h2', text, ...rest }: SplitProps) {
  let index = 0;

  const words = (segment: string): ReactNode[] =>
    segment.trim().split(/\s+/).filter(Boolean).flatMap((word, k) => [
      k > 0 ? ' ' : null,
      <span className="w" key={`w${index}`}>
        <span className="wi" style={cssVars({ '--i': index++ })}>{word}</span>
      </span>,
    ]);

  const line = (source: string): ReactNode[] =>
    source.split(/(\*[^*]+\*)/).filter((s) => s.trim()).flatMap((segment, k) => {
      const isEm = segment.startsWith('*');
      const content = words(isEm ? segment.slice(1, -1) : segment);
      const node = isEm ? <em key={`e${k}`}>{content}</em> : <Fragment key={`t${k}`}>{content}</Fragment>;
      return k > 0 ? [' ', node] : [node];
    });

  const lines = text.split('|');
  const children = lines.length > 1
    ? lines.map((l, k) => (
        <Fragment key={k}>
          {k > 0 && ' '}
          <span className="line">{line(l)}</span>
        </Fragment>
      ))
    : line(lines[0]);

  return <Tag data-split="" {...rest}>{children}</Tag>;
}

type HighlightProps = HTMLAttributes<HTMLElement> & { as?: ElementType; text: string };

/** Paragraph whose words light up as it scrolls through the viewport (v1 `[data-highlight]`). */
export function Highlight({ as: Tag = 'p', text, ...rest }: HighlightProps) {
  const list = text.trim().split(/\s+/);
  return (
    <Tag data-highlight="" {...rest}>
      {list.map((w, k) => (
        <span className="hw" key={k}>{w}{k < list.length - 1 ? ' ' : ''}</span>
      ))}
    </Tag>
  );
}

/** Mono eyebrow label with optional section index. */
export function Eyebrow({ idx, children, dark }: { idx?: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`eyebrow${dark ? ' eyebrow--dark' : ''}`} data-reveal="">
      {idx && <span className="eyebrow__idx">{idx}</span>}
      <b className="qtail" aria-hidden="true" />
      {children}
    </p>
  );
}

export function Arrow({ className = 'btn__arrow' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'signal' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  className?: string;
  tabIndex?: number;
  onClick?: () => void;
};

export function Button({ href, children, variant = 'signal', size = 'md', magnetic, className = '', tabIndex, onClick }: ButtonProps) {
  const cls = ['btn', `btn--${variant}`, size !== 'md' ? `btn--${size}` : '', className].filter(Boolean).join(' ');
  return (
    <a className={cls} href={href} data-magnetic={magnetic ? '' : undefined} tabIndex={tabIndex} onClick={onClick}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}
