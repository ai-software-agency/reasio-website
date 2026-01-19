interface WordmarkSemicolonProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkSemicolon = ({ size = 'lg' }: WordmarkSemicolonProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      reasio
      <span className="logo-mark-muted">;</span>
    </span>
  );
};

export default WordmarkSemicolon;
