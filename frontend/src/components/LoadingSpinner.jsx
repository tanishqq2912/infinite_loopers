export default function LoadingSpinner({ size = 'md', message = 'Loading...' }) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`${sizeClasses[size]} relative`}>
        <div className="absolute inset-0 rounded-full border-4 border-cyan-glow/20"></div>
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-glow animate-spin"></div>
      </div>
      {message && (
        <p className="mt-4 text-cyan-light animate-pulse">{message}</p>
      )}
    </div>
  );
}
