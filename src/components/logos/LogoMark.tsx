interface LogoMarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'boxed-dot' | 'brackets' | 'r-minimal';
}

const sizeClasses = {
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
};

const innerSizes = {
  sm: 'w-2 h-2',
  md: 'w-3 h-3',
  lg: 'w-4 h-4',
  xl: 'w-6 h-6',
};

const textSizes = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-xl',
  xl: 'text-3xl',
};

export const LogoMark = ({ size = 'lg', variant = 'boxed-dot' }: LogoMarkProps) => {
  if (variant === 'boxed-dot') {
    return (
      <span className={`${sizeClasses[size]} border-2 border-logo-primary rounded flex items-center justify-center`}>
        <span className={`${innerSizes[size]} rounded-full bg-logo-primary`} />
      </span>
    );
  }
  
  if (variant === 'brackets') {
    return (
      <span className={`${sizeClasses[size]} border-2 border-logo-primary rounded flex items-center justify-center font-display ${textSizes[size]} font-light text-logo-primary`}>
        [ ]
      </span>
    );
  }
  
  if (variant === 'r-minimal') {
    return (
      <span className={`${sizeClasses[size]} bg-logo-primary rounded flex items-center justify-center font-display ${textSizes[size]} font-medium text-background`}>
        r
      </span>
    );
  }
  
  return null;
};

export default LogoMark;
