interface WordmarkArrowProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  arrowStyle?: 'right' | 'prompt';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

const arrows = {
  right: '→',
  prompt: '>',
};

export const WordmarkArrow = ({ size = 'lg', arrowStyle = 'right' }: WordmarkArrowProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      reasio
      <span className="logo-mark-muted ml-1">{arrows[arrowStyle]}</span>
    </span>
  );
};

export default WordmarkArrow;
