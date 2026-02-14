export default function LoadingSkeleton({ 
  count = 3, 
  height = 'h-20',
  className = '' 
}) {
  return (
    <div className={`space-y-4 ${className}`} role="status" aria-label="Loading content">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`bg-gray-800 rounded-lg ${height} animate-pulse`}
        ></div>
      ))}
    </div>
  );
}
