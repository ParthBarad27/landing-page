import { AlertCircle } from 'lucide-react';

export default function ErrorMessage({ 
  message = 'Something went wrong', 
  onRetry,
  className = '' 
}) {
  return (
    <div 
      className={`bg-[#222228] border-2 border-red-500 rounded-2xl p-6 ${className}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="text-red-500 flex-shrink-0" size={24} />
        <div className="flex-1">
          <h3 className="text-white font-semibold mb-1">Error</h3>
          <p className="text-[#9E9E9E] mb-4">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-300 font-medium"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
