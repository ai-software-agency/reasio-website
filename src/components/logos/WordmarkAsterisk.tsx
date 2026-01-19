interface WordmarkAsteriskProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  asteriskPosition?: 'prefix' | 'suffix' | 'superscript';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

export const WordmarkAsterisk = ({ size = 'lg', asteriskPosition = 'suffix' }: WordmarkAsteriskProps) => {
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      {asteriskPosition === 'prefix' && <span className="logo-mark-muted mr-0.5">*</span>}
      reasio
      {asteriskPosition === 'suffix' && <span className="logo-mark-muted">*</span>}
      {asteriskPosition === 'superscript' && (
        <span className="logo-mark-muted text-[0.5em] align-super ml-0.5">*</span>
      )}
    </span>
  );
};

export default WordmarkAsterisk;
