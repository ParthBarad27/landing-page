export default function Input({
  label,
  error,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  className = '',
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label 
          htmlFor={name} 
          className="block text-sm font-medium text-white mb-2"
        >
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`
          w-full bg-gray-800 border rounded-lg px-4 py-3 text-white placeholder-gray-600 
          transition focus:outline-none
          ${error 
            ? 'border-red-500 focus:border-red-400' 
            : 'border-gray-700 focus:border-pink-400'
          }
          ${className}
        `}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="text-red-400 text-sm mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
