interface WordmarkTildeProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  tildePosition?: 'prefix' | 'suffix';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkTilde = ({ size = 'lg', tildePosition = 'prefix' }: WordmarkTildeProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      {tildePosition === 'prefix' && <span className="logo-mark-muted mr-1">~</span>}
      reasio
      {tildePosition === 'suffix' && <span className="logo-mark-muted ml-1">~</span>}
    </span>
  );
};

export default WordmarkTilde;
