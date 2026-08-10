const COLORS = [
  'bg-purple-500', 'bg-blue-500', 'bg-emerald-500',
  'bg-orange-500', 'bg-pink-500', 'bg-cyan-500',
];

function colorFor(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

export function Avatar({ name, size = 'sm' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const sizeClass = size === 'lg' ? 'h-14 w-14 text-lg' : size === 'md' ? 'h-9 w-9 text-sm' : 'h-6 w-6 text-[10px]';
  return (
    <div
      className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-full font-medium text-white ${colorFor(
        name || '?',
      )}`}
      title={name}
    >
      {initials || '?'}
    </div>
  );
}
