'use client';

interface GaugeProps {
  value: number;
  label: string;
  colorClass?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ScoreGauge({ value, label, colorClass = 'text-violet-500', size = 'md' }: GaugeProps) {
  const radius = size === 'sm' ? 20 : size === 'md' ? 30 : 40;
  const stroke = size === 'sm' ? 3 : size === 'md' ? 4 : 5;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  };

  const textClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl'
  };

  return (
    <div className="flex flex-col items-center">
      <div className={`relative flex items-center justify-center ${sizeClasses[size]}`}>
        <svg
          height={radius * 2}
          width={radius * 2}
          className="-rotate-90"
        >
          <circle
            stroke="currentColor"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="text-white/10"
          />
          <circle
            stroke="currentColor"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className={`${colorClass} transition-all duration-1000 ease-out`}
          />
        </svg>
        <span className={`absolute font-bold text-white ${textClasses[size]}`}>
          {value}
        </span>
      </div>
      <span className="text-xs font-medium text-gray-400 mt-2 uppercase tracking-wider">{label}</span>
    </div>
  );
}
