interface WordmarkVersionProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  versionStyle?: 'v' | 'semver' | 'hash';
}

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
  xl: 'text-6xl',
};

const versionSuffixes = {
  v: 'v',
  semver: '.0',
  hash: '@',
};

export const WordmarkVersion = ({ size = 'lg', versionStyle = 'v' }: WordmarkVersionProps) => {
  const isPrefix = versionStyle === 'v' || versionStyle === 'hash';
  
  return (
    <span className={`logo-wordmark ${sizeClasses[size]} font-medium`}>
      {isPrefix && <span className="logo-mark-muted">{versionSuffixes[versionStyle]}</span>}
      reasio
      {!isPrefix && <span className="logo-mark-muted">{versionSuffixes[versionStyle]}</span>}
    </span>
  );
};

export default WordmarkVersion;
