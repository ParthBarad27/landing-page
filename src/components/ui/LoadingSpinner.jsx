export default function LoadingSpinner({ 
  size = 'md', 
  text = 'Loading...',
  fullScreen = false 
}) {
  const sizes = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
  };

  const spinner = (
    <div className="text-center">
      <div 
        className={`inline-block animate-spin rounded-full border-4 border-[#3B3B42] border-t-[#FF9898] ${sizes[size]}`}
        role="status"
        aria-label={text}
      ></div>
      {text && <p className="mt-4 text-[#9E9E9E]">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-[#222228] border border-[#3B3B42] rounded-2xl p-8">
          {spinner}
        </div>
      </div>
    );
  }

  return spinner;
}
