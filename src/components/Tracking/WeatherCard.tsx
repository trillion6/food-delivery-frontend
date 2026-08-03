import { CloudSun, Car } from 'lucide-react';
import { MOCK_WEATHER } from '@/data/trackingMockData';

export function WeatherCard() {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50 border border-border/50">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
          <CloudSun className="size-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold">{MOCK_WEATHER.temp} & {MOCK_WEATHER.condition}</span>
          <span className="text-xs text-muted-foreground">Perfect weather for delivery</span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm font-medium text-green-600 bg-green-500/10 px-3 py-1.5 rounded-full">
        <Car className="size-4" />
        {MOCK_WEATHER.traffic}
      </div>
    </div>
  );
}
