interface WordmarkDashProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  dashStyle?: 'single' | 'double' | 'em';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

const dashes = {
  single: '-',
  double: '--',
  em: '—',
};

export const WordmarkDash = ({ size = 'lg', dashStyle = 'double' }: WordmarkDashProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      <span className="logo-mark-muted mr-2">{dashes[dashStyle]}</span>
      reasio
    </span>
  );
};

export default WordmarkDash;
