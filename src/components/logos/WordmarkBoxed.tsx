interface WordmarkBoxedProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

const boxSizes = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-7 h-7',
  xl: 'w-10 h-10',
};

const innerDotSizes = {
  sm: 'w-1.5 h-1.5',
  md: 'w-2 h-2',
  lg: 'w-2.5 h-2.5',
  xl: 'w-4 h-4',
};

export const WordmarkBoxed = ({ size = 'lg' }: WordmarkBoxedProps) => {
  return (
    <span className={`logo-container gap-1.5 ${sizeClasses[size]}`}>
      <span className={`${boxSizes[size]} border-2 border-logo-primary rounded-sm flex items-center justify-center`}>
        <span className={`${innerDotSizes[size]} rounded-full bg-logo-primary`} />
      </span>
      <span className="logo-wordmark font-medium relative -top-0.5">reasio</span>
    </span>
  );
};

export default WordmarkBoxed;
