interface WordmarkUnderscoreProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  underscorePosition?: 'prefix' | 'suffix' | 'both';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkUnderscore = ({ size = 'lg', underscorePosition = 'suffix' }: WordmarkUnderscoreProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      {(underscorePosition === 'prefix' || underscorePosition === 'both') && (
        <span className="logo-mark-muted">_</span>
      )}
      reasio
      {(underscorePosition === 'suffix' || underscorePosition === 'both') && (
        <span className="logo-mark-muted">_</span>
      )}
    </span>
  );
};

export default WordmarkUnderscore;
