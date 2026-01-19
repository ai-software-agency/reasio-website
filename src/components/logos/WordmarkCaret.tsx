interface WordmarkCaretProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  caretStyle?: 'up' | 'right';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

const carets = {
  up: '^',
  right: '›',
};

export const WordmarkCaret = ({ size = 'lg', caretStyle = 'up' }: WordmarkCaretProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      reasio
      <span className="logo-mark-muted ml-1">{carets[caretStyle]}</span>
    </span>
  );
};

export default WordmarkCaret;
