interface WordmarkDoubleColonProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  colonPosition?: 'prefix' | 'suffix';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkDoubleColon = ({ size = 'lg', colonPosition = 'prefix' }: WordmarkDoubleColonProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      {colonPosition === 'prefix' && <span className="logo-mark-muted mr-1">::</span>}
      reasio
      {colonPosition === 'suffix' && <span className="logo-mark-muted ml-1">::</span>}
    </span>
  );
};

export default WordmarkDoubleColon;
