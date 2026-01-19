interface WordmarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'light' | 'medium' | 'semibold';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

const weightClasses = {
  light: 'font-light',
  medium: 'font-medium',
  semibold: 'font-semibold',
};

export const WordmarkPrimary = ({ size = 'lg', weight = 'medium' }: WordmarkProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} ${weightClasses[weight]}`}>
      reasio
    </span>
  );
};

export default WordmarkPrimary;
