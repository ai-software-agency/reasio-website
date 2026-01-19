interface WordmarkAtProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  atPosition?: 'prefix' | 'suffix';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkAt = ({ size = 'lg', atPosition = 'prefix' }: WordmarkAtProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      {atPosition === 'prefix' && <span className="logo-mark-muted mr-0.5">@</span>}
      reasio
      {atPosition === 'suffix' && <span className="logo-mark-muted ml-0.5">@</span>}
    </span>
  );
};

export default WordmarkAt;
