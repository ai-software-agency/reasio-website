interface WordmarkColonProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  colonPosition?: 'prefix' | 'suffix';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkColon = ({ size = 'lg', colonPosition = 'suffix' }: WordmarkColonProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      {colonPosition === 'prefix' && <span className="logo-mark-muted">:</span>}
      reasio
      {colonPosition === 'suffix' && <span className="logo-mark-muted">:</span>}
    </span>
  );
};

export default WordmarkColon;
