interface WordmarkDotProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  dotPosition?: 'prefix' | 'suffix' | 'both';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

const dotSizes = {
  sm: 'w-1 h-1',
  md: 'w-1.5 h-1.5',
  lg: 'w-2 h-2',
  xl: 'w-3 h-3',
};

export const WordmarkDot = ({ size = 'lg', dotPosition = 'suffix' }: WordmarkDotProps) => {
  const Dot = () => (
    <span className={`inline-block ${dotSizes[size]} rounded-full bg-logo-primary`} />
  );
  
  return (
    <span className={`logo-container gap-2 ${sizeClasses[size]}`}>
      {(dotPosition === 'prefix' || dotPosition === 'both') && <Dot />}
      <span className="logo-wordmark font-medium">reasio</span>
      {(dotPosition === 'suffix' || dotPosition === 'both') && <Dot />}
    </span>
  );
};

export default WordmarkDot;
