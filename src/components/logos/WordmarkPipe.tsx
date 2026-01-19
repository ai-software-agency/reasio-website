interface WordmarkPipeProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  pipePosition?: 'prefix' | 'suffix' | 'both';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkPipe = ({ size = 'lg', pipePosition = 'prefix' }: WordmarkPipeProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      {(pipePosition === 'prefix' || pipePosition === 'both') && (
        <span className="logo-mark-muted mr-2">|</span>
      )}
      reasio
      {(pipePosition === 'suffix' || pipePosition === 'both') && (
        <span className="logo-mark-muted ml-2">|</span>
      )}
    </span>
  );
};

export default WordmarkPipe;
