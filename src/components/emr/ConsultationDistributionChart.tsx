import React, { useState } from 'react';

interface ConsultationData {
  name: string;
  value: number;
  color: string;
  description: string;
}

interface ConsultationDistributionChartProps {
  data: ConsultationData[];
}

export function ConsultationDistributionChart({ data }: ConsultationDistributionChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Calculate total and percentages
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  // Calculate stroke dasharray for each segment
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  
  // Start from top (12 o'clock = -90 degrees)
  let currentOffset = circumference * 0.25; 
  const segments = data.map((item) => {
    const percentage = (item.value / total) * 100;
    const dashLength = (percentage / 100) * circumference;
    const offset = currentOffset;
    currentOffset += dashLength;
    
    return {
      ...item,
      percentage: percentage.toFixed(0),
      dashLength,
      offset
    };
  });

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-full max-w-[900px] flex items-center justify-center" style={{ minHeight: '450px' }}>
        
        {/* Title - Centered Above */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 text-center">
          <h2 className="tracking-[0.3em] text-muted-foreground/80 uppercase text-xs font-semibold">
            Consultation Distribution
          </h2>
        </div>

        {/* Center Pie Chart */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <svg width="260" height="260" viewBox="0 0 260 260" className="transform -rotate-90">
            {/* Background circle */}
            <defs>
              {/* Subtle gradient definitions for each segment */}
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c4b5fd" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fcd34d" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
              <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fdba74" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
              <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="100%" stopColor="#a3e635" />
              </linearGradient>
              
              {/* Hover glow filters */}
              <filter id="glow1">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            <circle
              cx="130"
              cy="130"
              r={radius}
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="34"
              opacity="0.06"
            />
            
            {/* Colored Segments with sharp edges */}
            {segments.map((segment, index) => {
              const gapSize = 1;
              const adjustedDashLength = segment.dashLength - gapSize;
              const isHovered = hoveredIndex === index;
              
              return (
                <g key={segment.name}>
                  <circle
                    cx="130"
                    cy="130"
                    r={radius}
                    fill="none"
                    stroke={`url(#gradient${index + 1})`}
                    strokeWidth={isHovered ? "38" : "34"}
                    strokeDasharray={`${adjustedDashLength} ${circumference - adjustedDashLength}`}
                    strokeDashoffset={-segment.offset}
                    className="transition-all duration-300 cursor-pointer"
                    style={{
                      filter: isHovered ? 'url(#glow1) drop-shadow(0 6px 20px rgba(0,0,0,0.25))' : 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))',
                      opacity: hoveredIndex === null ? 1 : isHovered ? 1 : 0.5,
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  />
                </g>
              );
            })}
          </svg>
          
          {/* Center Label - Shows hovered segment info */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {hoveredIndex !== null ? (
              <div className="text-center animate-in fade-in zoom-in duration-200">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                  {segments[hoveredIndex].name}
                </p>
                <p className="text-3xl font-bold mb-1" style={{ color: data[hoveredIndex].color }}>
                  {segments[hoveredIndex].percentage}%
                </p>
                <p className="text-sm text-muted-foreground">
                  {segments[hoveredIndex].value} cases
                </p>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                  Total
                </p>
                <p className="text-3xl font-bold text-foreground mb-1">
                  {total}
                </p>
                <p className="text-sm text-muted-foreground">
                  Consultations
                </p>
              </div>
            )}
          </div>
        </div>

        {/* OPTION A - Top Left */}
        <div className="absolute left-0 top-[20%] w-[200px] hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <svg 
              className="absolute left-full top-[18px] w-[calc(50vw-420px)] min-w-[80px] max-w-[140px]" 
              height="2" 
              viewBox="0 0 140 2"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--border))" stopOpacity="0.3" />
                  <stop offset="100%" stopColor={data[0]?.color || '#d946ef'} stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <line x1="0" y1="1" x2="90" y2="1" stroke="url(#lineGradient1)" strokeWidth="2" />
              <line x1="90" y1="1" x2="135" y2="1" stroke={data[0]?.color || '#d946ef'} strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />
              <circle cx="135" cy="1" r="4" fill={data[0]?.color || '#d946ef'} stroke="hsl(var(--background))" strokeWidth="2" className="drop-shadow-lg" />
            </svg>
            
            <div className="text-left pr-2">
              <h3 className="uppercase tracking-wider mb-3 font-semibold text-sm" style={{ color: data[0]?.color || '#d946ef' }}>
                {data[0]?.name || 'OPTION A'}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                {data[0]?.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
              </p>
              <div className="flex items-center gap-2 bg-muted/30 rounded-full px-3 py-1.5 w-fit">
                <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: data[0]?.color }} />
                <span className="text-sm font-semibold">{segments[0]?.percentage}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* OPTION B - Bottom Left */}
        <div className="absolute left-0 bottom-[20%] w-[200px] hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <svg 
              className="absolute left-full top-[18px] w-[calc(50vw-420px)] min-w-[80px] max-w-[140px]" 
              height="2" 
              viewBox="0 0 140 2"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--border))" stopOpacity="0.3" />
                  <stop offset="100%" stopColor={data[1]?.color || '#f59e0b'} stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <line x1="0" y1="1" x2="90" y2="1" stroke="url(#lineGradient2)" strokeWidth="2" />
              <line x1="90" y1="1" x2="135" y2="1" stroke={data[1]?.color || '#f59e0b'} strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />
              <circle cx="135" cy="1" r="4" fill={data[1]?.color || '#f59e0b'} stroke="hsl(var(--background))" strokeWidth="2" className="drop-shadow-lg" />
            </svg>
            
            <div className="text-left pr-2">
              <h3 className="uppercase tracking-wider mb-3 font-semibold text-sm" style={{ color: data[1]?.color || '#f59e0b' }}>
                {data[1]?.name || 'OPTION B'}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                {data[1]?.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
              </p>
              <div className="flex items-center gap-2 bg-muted/30 rounded-full px-3 py-1.5 w-fit">
                <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: data[1]?.color }} />
                <span className="text-sm font-semibold">{segments[1]?.percentage}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* OPTION C - Top Right */}
        <div className="absolute right-0 top-[20%] w-[200px] hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <svg 
              className="absolute right-full top-[18px] w-[calc(50vw-420px)] min-w-[80px] max-w-[140px]" 
              height="2" 
              viewBox="0 0 140 2"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="lineGradient3" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--border))" stopOpacity="0.3" />
                  <stop offset="100%" stopColor={data[2]?.color || '#fb923c'} stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <circle cx="5" cy="1" r="4" fill={data[2]?.color || '#fb923c'} stroke="hsl(var(--background))" strokeWidth="2" className="drop-shadow-lg" />
              <line x1="5" y1="1" x2="50" y2="1" stroke={data[2]?.color || '#fb923c'} strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />
              <line x1="50" y1="1" x2="140" y2="1" stroke="url(#lineGradient3)" strokeWidth="2" />
            </svg>
            
            <div className="text-right pl-2">
              <h3 className="uppercase tracking-wider mb-3 font-semibold text-sm" style={{ color: data[2]?.color || '#fb923c' }}>
                {data[2]?.name || 'OPTION C'}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                {data[2]?.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
              </p>
              <div className="flex items-center gap-2 justify-end bg-muted/30 rounded-full px-3 py-1.5 w-fit ml-auto">
                <span className="text-sm font-semibold">{segments[2]?.percentage}%</span>
                <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: data[2]?.color }} />
              </div>
            </div>
          </div>
        </div>

        {/* OPTION D - Bottom Right */}
        <div className="absolute right-0 bottom-[20%] w-[200px] hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <svg 
              className="absolute right-full top-[18px] w-[calc(50vw-420px)] min-w-[80px] max-w-[140px]" 
              height="2" 
              viewBox="0 0 140 2"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="lineGradient4" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--border))" stopOpacity="0.3" />
                  <stop offset="100%" stopColor={data[3]?.color || '#84cc16'} stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <circle cx="5" cy="1" r="4" fill={data[3]?.color || '#84cc16'} stroke="hsl(var(--background))" strokeWidth="2" className="drop-shadow-lg" />
              <line x1="5" y1="1" x2="50" y2="1" stroke={data[3]?.color || '#84cc16'} strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />
              <line x1="50" y1="1" x2="140" y2="1" stroke="url(#lineGradient4)" strokeWidth="2" />
            </svg>
            
            <div className="text-right pl-2">
              <h3 className="uppercase tracking-wider mb-3 font-semibold text-sm" style={{ color: data[3]?.color || '#84cc16' }}>
                {data[3]?.name || 'OPTION D'}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                {data[3]?.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
              </p>
              <div className="flex items-center gap-2 justify-end bg-muted/30 rounded-full px-3 py-1.5 w-fit ml-auto">
                <span className="text-sm font-semibold">{segments[3]?.percentage}%</span>
                <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: data[3]?.color }} />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet View - Stacked Legend Below */}
        <div className="lg:hidden absolute top-[280px] left-0 right-0 px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {segments.map((segment, index) => (
              <div 
                key={segment.name} 
                className="group relative flex items-start gap-3 p-4 rounded-xl border-2 bg-card/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer overflow-hidden"
                style={{ borderColor: segment.color + '30' }}
              >
                {/* Gradient background on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ 
                    background: `linear-gradient(135deg, ${segment.color}00 0%, ${segment.color} 100%)`
                  }}
                />
                
                <div 
                  className="h-4 w-4 rounded-full mt-0.5 flex-shrink-0 animate-pulse shadow-lg" 
                  style={{ 
                    backgroundColor: segment.color,
                    boxShadow: `0 0 12px ${segment.color}50`
                  }} 
                />
                <div className="flex-1 min-w-0 relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 
                      className="text-sm uppercase tracking-wide font-semibold" 
                      style={{ color: segment.color }}
                    >
                      {segment.name}
                    </h4>
                    <div className="bg-muted/50 rounded-full px-2.5 py-0.5">
                      <span className="text-sm font-bold">{segment.percentage}%</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {segment.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
