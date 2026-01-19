interface WordmarkCursorProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  cursorStyle?: 'block' | 'line' | 'underscore';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

const cursorSizes = {
  sm: { block: 'w-2 h-4', line: 'w-0.5 h-4' },
  md: { block: 'w-3 h-5', line: 'w-0.5 h-5' },
  lg: { block: 'w-4 h-8', line: 'w-0.5 h-8' },
  xl: { block: 'w-6 h-12', line: 'w-1 h-12' },
};

export const WordmarkCursor = ({ size = 'lg', cursorStyle = 'block' }: WordmarkCursorProps) => {
  return (
    <span className={`logo-container gap-1 ${sizeClasses[size]}`}>
      <span className="logo-wordmark font-medium">reasio</span>
      {cursorStyle === 'block' && (
        <span className={`${cursorSizes[size].block} bg-logo-primary opacity-60`} />
      )}
      {cursorStyle === 'line' && (
        <span className={`${cursorSizes[size].line} bg-logo-primary opacity-60`} />
      )}
      {cursorStyle === 'underscore' && (
        <span className="logo-mark-muted">_</span>
      )}
    </span>
  );
};

export default WordmarkCursor;
