import React from 'react';

const GRADIENTS = [
  'from-indigo-500 to-purple-600',
  'from-blue-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-violet-500 to-fuchsia-600',
  'from-cyan-500 to-blue-600',
  'from-rose-500 to-pink-600',
  'from-amber-500 to-orange-600',
];

const getGradient = (str = '') => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % GRADIENTS.length;
  return GRADIENTS[index];
};

const SIZES = {
  xs: 'w-7 h-7 text-xs',
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-base font-semibold',
  xl: 'w-20 h-20 text-xl font-bold',
};

const BADGE_SIZES = {
  xs: 'w-2 h-2 ring-1',
  sm: 'w-2.5 h-2.5 ring-1.5',
  md: 'w-3 h-3 ring-2',
  lg: 'w-3.5 h-3.5 ring-2',
  xl: 'w-5 h-5 ring-3',
};

const Avatar = ({
  name = '',
  src = '',
  size = 'md',
  isOnline = false,
  showStatus = false,
  className = '',
}) => {
  const initials = name
    ? name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0].toUpperCase())
        .join('')
    : '?';

  const gradientClass = getGradient(name || 'Chattrix');

  return (
    <div className={`relative inline-flex flex-shrink-0 select-none ${className}`}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={`${SIZES[size]} rounded-2xl object-cover ring-1 ring-slate-200/60 dark:ring-slate-700/60 shadow-sm`}
        />
      ) : (
        <div
          className={`${SIZES[size]} rounded-2xl bg-gradient-to-tr ${gradientClass} text-white font-medium flex items-center justify-center shadow-sm tracking-wide`}
        >
          {initials}
        </div>
      )}

      {showStatus && (
        <span
          className={`absolute bottom-0 right-0 rounded-full ring-white dark:ring-[#0B0F19] ${
            BADGE_SIZES[size]
          } ${isOnline ? 'bg-emerald-500 shadow-sm' : 'bg-slate-400 dark:bg-slate-600'}`}
        >
          {isOnline && (
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
          )}
        </span>
      )}
    </div>
  );
};

export default Avatar;
