import { Inbox } from 'lucide-react';

export default function EmptyState({ 
  icon: Icon = Inbox,
  title = 'No data found',
  message = 'There is nothing to display here yet.',
  action,
  className = '' 
}) {
  return (
    <div 
      className={`text-center py-12 px-4 ${className}`}
      role="status"
      aria-live="polite"
    >
      <Icon className="mx-auto text-[#9E9E9E] mb-4" size={64} />
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-[#9E9E9E] mb-6 max-w-md mx-auto">{message}</p>
      {action && <div>{action}</div>}
    </div>
  );
}
