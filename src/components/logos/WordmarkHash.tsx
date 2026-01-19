interface WordmarkHashProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  hashPosition?: 'prefix' | 'suffix';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkHash = ({ size = 'lg', hashPosition = 'prefix' }: WordmarkHashProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      {hashPosition === 'prefix' && <span className="logo-mark-muted mr-1">#</span>}
      reasio
      {hashPosition === 'suffix' && <span className="logo-mark-muted ml-1">#</span>}
    </span>
  );
};

export default WordmarkHash;
