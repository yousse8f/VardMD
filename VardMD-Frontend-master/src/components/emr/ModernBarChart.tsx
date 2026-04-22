import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface BarChartData {
  day: string;
  patients: number;
  telemedicine: number;
}

interface ModernBarChartProps {
  data: BarChartData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const total = payload.reduce((sum: number, entry: any) => sum + entry.value, 0);
    return (
      <div className="bg-background/95 backdrop-blur-sm border-2 border-border/50 rounded-xl p-4 shadow-2xl">
        <p className="font-bold mb-3 text-base">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-3 text-sm mb-2">
            <div 
              className="w-3 h-3 rounded-sm shadow-md" 
              style={{ 
                backgroundColor: entry.color,
                boxShadow: `0 0 8px ${entry.color}40`
              }}
            />
            <span className="text-muted-foreground min-w-[90px]">{entry.name}:</span>
            <span className="font-bold">{entry.value}</span>
          </div>
        ))}
        <div className="pt-2 mt-2 border-t border-border/50 flex items-center gap-3 text-sm">
          <div className="w-3 h-3" />
          <span className="text-muted-foreground min-w-[90px]">Total:</span>
          <span className="font-bold">{total}</span>
        </div>
      </div>
    );
  }
  return null;
};

export function ModernBarChart({ data }: ModernBarChartProps) {
  const [hoveredBar, setHoveredBar] = useState<{ type: string; index: number } | null>(null);
  
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart 
        data={data}
        margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
        barGap={6}
      >
        <defs>
          {/* Gradient for In-Person bars - Subtle Purple matching pie chart */}
          <linearGradient id="inPersonGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity={1} />
            <stop offset="50%" stopColor="#a78bfa" stopOpacity={1} />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.95} />
          </linearGradient>
          
          {/* Gradient for Telemedicine bars - Subtle Lime matching pie chart */}
          <linearGradient id="telemedicineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d9f99d" stopOpacity={1} />
            <stop offset="50%" stopColor="#bef264" stopOpacity={1} />
            <stop offset="100%" stopColor="#a3e635" stopOpacity={0.95} />
          </linearGradient>
          
          {/* Glow filters for hover effect */}
          <filter id="barGlowPurple">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <filter id="barGlowLime">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        <CartesianGrid 
          strokeDasharray="3 3" 
          className="stroke-muted/20" 
          vertical={false}
        />
        
        <XAxis 
          dataKey="day" 
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
          dy={8}
        />
        
        <YAxis 
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
          dx={-8}
        />
        
        <Tooltip 
          content={<CustomTooltip />} 
          cursor={{ fill: 'hsl(var(--muted))', opacity: 0.08, radius: 0 }} 
        />
        
        <Bar 
          dataKey="patients" 
          fill="url(#inPersonGradient)" 
          radius={[0, 0, 0, 0]} 
          name="In-Person"
          maxBarSize={45}
        >
          {data.map((entry, index) => {
            const isHovered = hoveredBar?.type === 'patients' && hoveredBar?.index === index;
            return (
              <Cell 
                key={`cell-patients-${index}`} 
                className="transition-all duration-300 cursor-pointer"
                style={{ 
                  filter: isHovered 
                    ? 'url(#barGlowPurple) drop-shadow(0 6px 16px rgba(167, 139, 250, 0.5))' 
                    : 'drop-shadow(0 2px 6px rgba(167, 139, 250, 0.25))',
                  opacity: hoveredBar === null ? 1 : isHovered ? 1 : 0.6,
                  transform: isHovered ? 'scaleY(1.05)' : 'scaleY(1)',
                  transformOrigin: 'bottom'
                }}
                onMouseEnter={() => setHoveredBar({ type: 'patients', index })}
                onMouseLeave={() => setHoveredBar(null)}
              />
            );
          })}
        </Bar>
        
        <Bar 
          dataKey="telemedicine" 
          fill="url(#telemedicineGradient)" 
          radius={[0, 0, 0, 0]} 
          name="Telemedicine"
          maxBarSize={45}
        >
          {data.map((entry, index) => {
            const isHovered = hoveredBar?.type === 'telemedicine' && hoveredBar?.index === index;
            return (
              <Cell 
                key={`cell-telemedicine-${index}`} 
                className="transition-all duration-300 cursor-pointer"
                style={{ 
                  filter: isHovered 
                    ? 'url(#barGlowLime) drop-shadow(0 6px 16px rgba(163, 230, 53, 0.5))' 
                    : 'drop-shadow(0 2px 6px rgba(163, 230, 53, 0.25))',
                  opacity: hoveredBar === null ? 1 : isHovered ? 1 : 0.6,
                  transform: isHovered ? 'scaleY(1.05)' : 'scaleY(1)',
                  transformOrigin: 'bottom'
                }}
                onMouseEnter={() => setHoveredBar({ type: 'telemedicine', index })}
                onMouseLeave={() => setHoveredBar(null)}
              />
            );
          })}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
