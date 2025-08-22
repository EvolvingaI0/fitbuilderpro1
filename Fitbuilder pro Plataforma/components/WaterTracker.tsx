
import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';

interface WaterTrackerProps {
  current: number; // in ml
  goal: number; // in ml
  onAddWater: (amount: number) => void;
  className?: string;
  style?: React.CSSProperties;
}

const GlassIcon: React.FC<{ percentage: number }> = ({ percentage }) => {
  const height = Math.max(0, Math.min(100, percentage));
  return (
    <div className="relative w-16 h-24 border-2 border-blue-300 rounded-b-xl rounded-t-md mx-auto">
      <div
        className="absolute bottom-0 left-0 w-full bg-blue-500 transition-all duration-500 ease-in-out rounded-b-lg"
        style={{ height: `${height}%` }}
      ></div>
       <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
        {Math.round(height)}%
      </div>
    </div>
  );
};

const WaterTracker: React.FC<WaterTrackerProps> = ({ current, goal, onAddWater, className, style }) => {
  const percentage = goal > 0 ? (current / goal) * 100 : 0;
  
  return (
    <Card className={`flex flex-col items-center justify-center text-center ${className}`} style={style}>
      <h3 className="text-xl font-bold mb-3">Acompanhamento de Hidratação</h3>
      <GlassIcon percentage={percentage} />
      <p className="font-semibold text-lg my-3">
        {current / 1000}L / <span className="text-text-secondary">{goal / 1000}L</span>
      </p>
      <div className="flex gap-2">
        <Button onClick={() => onAddWater(250)} variant="secondary" className="!bg-blue-600 hover:!bg-blue-700 !focus:ring-blue-500">
          +1 Copo (250ml)
        </Button>
      </div>
    </Card>
  );
};

export default WaterTracker;