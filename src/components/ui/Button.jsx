export default function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled = false, 
  type = 'button',
  className = '',
  ...props 
}) {
  const baseStyles = 'px-6 py-3 rounded-lg font-bold transition transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-pink-to-purple text-white hover:shadow-lg hover:scale-105 focus:ring-pink-500',
    secondary: 'bg-gray-800 text-white border border-gray-700 hover:bg-gray-700 hover:border-pink-400 focus:ring-pink-500',
    ghost: 'bg-transparent text-white hover:bg-gray-800 focus:ring-pink-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
