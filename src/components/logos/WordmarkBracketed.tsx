interface WordmarkBracketedProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  bracketStyle?: 'square' | 'angle' | 'paren';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

const brackets = {
  square: { open: '[', close: ']' },
  angle: { open: '‹', close: '›' },
  paren: { open: '(', close: ')' },
};

export const WordmarkBracketed = ({ size = 'lg', bracketStyle = 'square' }: WordmarkBracketedProps) => {
  const { open, close } = brackets[bracketStyle];
  
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      <span className="logo-mark-muted font-light">{open}</span>
      reasio
      <span className="logo-mark-muted font-light">{close}</span>
    </span>
  );
};

export default WordmarkBracketed;
