'use client';
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface DataItem {
  name: string;
  value: number;
  color: string;
}

interface QuizResultChartProps {
  data: DataItem[];
}

const QuizResultChart: React.FC<QuizResultChartProps> = ({ data }) => {
  // Calculate percentages
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const dataWithPercentage = data.map(item => ({
    ...item,
    percentage: Math.round((item.value / total) * 100),
  }));

  // Custom label component for percentage
  const renderCustomizedLabel = (props: any) => {
    const { cx, cy, innerRadius, outerRadius, midAngle, percentage, color } = props;

    if (percentage === 0) {
      return null;
    }

    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    // iOS-compatible text measurements
    const text = `${percentage}%`;
    const fontSize = typeof window !== 'undefined' && window.innerWidth < 768 ? 12 : 16;
    const padding = 6;
    const textWidth = text.length * (fontSize * 0.6);
    const textHeight = fontSize * 1.2;
    const rectWidth = textWidth + padding * 2;
    const rectHeight = textHeight + padding * 1;
    const textXOffset = 14;
    const textYOffset = 1;

    return (
      <g>
        <rect
          x={x + (x > cx ? textXOffset : -textXOffset) - rectWidth / 2}
          y={y - rectHeight / 2}
          width={rectWidth}
          height={rectHeight}
          fill={color}
          fillOpacity={0.8}
          stroke="rgba(255, 255, 255, 0.4)"
          strokeWidth="1"
          rx={4}
          ry={4}
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
          }}
        />
        <text
          x={x + (x > cx ? textXOffset : -textXOffset)}
          y={y + textYOffset}
          fill="white"
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-[0.7rem] md:text-sm font-medium"
          style={{
            WebkitTextStroke: '0.5px transparent',
            textShadow: '0 0 1px rgba(0,0,0,0.3)',
          }}
        >
          {text}
        </text>
      </g>
    );
  };

  return (
    <div 
      className="w-full aspect-square relative"
      style={{
        WebkitTransform: 'translateZ(0)',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
        perspective: '1000px',
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart
          style={{
            isolation: 'isolate',
          }}
        >
          <defs>
            <filter id="glassBlur">
              <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blurred" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.5" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="blurred" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <Pie
            data={dataWithPercentage}
            cx="50%"
            cy="50%"
            innerRadius="50%"
            outerRadius="85%"
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            labelLine={false}
            label={renderCustomizedLabel}
            animationDuration={1000}
            style={{
              transformOrigin: 'center center',
            }}
          >
            {dataWithPercentage.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color}
                strokeWidth={0}
                {...({ cornerRadius: 4 } as any)}
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: 'center',
                }}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default QuizResultChart;