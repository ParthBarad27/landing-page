export default function Card({ 
  children, 
  className = '', 
  hover = false,
  padding = 'p-6',
  ...props 
}) {
  return (
    <div
      className={`
        bg-gray-900 border border-gray-800 rounded-lg
        ${hover ? 'hover:border-pink-400 transition' : ''}
        ${padding}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
