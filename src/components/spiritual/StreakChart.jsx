import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StreakChart({ streak }) {
  // Gerar dados simulados dos últimos 30 dias
  const generateChartData = () => {
    const data = [];
    const today = new Date();
    const currentStreak = streak?.current_streak || 0;
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      const dayName = date.toLocaleDateString('pt-BR', { weekday: 'short' });
      const dayNumber = date.getDate();
      
      // Simular dados de streak (assumindo que o streak atual é válido)
      let streakValue = 0;
      if (i < currentStreak) {
        streakValue = currentStreak - i;
      }
      
      data.push({
        name: `${dayName} ${dayNumber}`,
        streak: streakValue,
        date: date.toISOString()
      });
    }
    
    return data;
  };

  const data = generateChartData();

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Evolução da Sequência</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 10 }}
              interval="preserveStartEnd"
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: 'none', 
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="streak" 
              stroke="#f97316" 
              strokeWidth={3}
              dot={{ fill: '#f97316', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 flex items-center justify-center gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span>Dias consecutivos</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}