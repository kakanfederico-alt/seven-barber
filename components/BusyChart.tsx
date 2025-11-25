import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getBusyStats } from '../services/mockApi';
import { DayStats } from '../types';

const BusyChart: React.FC = () => {
  const [data, setData] = useState<DayStats[]>([]);

  useEffect(() => {
    getBusyStats().then(setData);
  }, []);

  return (
    <div className="w-full h-48 bg-zinc-900/50 p-4 rounded-lg border border-zinc-800">
      <h4 className="text-xs font-bold text-zinc-500 uppercase mb-4 tracking-widest">Días Populares</h4>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis 
            dataKey="name" 
            stroke="#52525b" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', color: '#fff' }}
            cursor={{fill: '#27272a'}}
          />
          <Bar dataKey="busyLevel" radius={[2, 2, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.busyLevel > 80 ? '#fff' : '#52525b'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BusyChart;