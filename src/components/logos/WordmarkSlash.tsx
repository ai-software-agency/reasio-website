interface WordmarkSlashProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkSlash = ({ size = 'lg' }: WordmarkSlashProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      <span className="logo-mark-muted">/</span>
      reasio
    </span>
  );
};

export default WordmarkSlash;
