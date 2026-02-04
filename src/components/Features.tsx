import { Card } from './Card';

export interface FeatureData {
  strokeCount: number;
  totalDistance: number;
  duration: number;
  avgSpeed: number;
  pressure: string;
}

interface FeaturesProps {
  features: FeatureData | null;
}

export function Features({ features }: FeaturesProps) {
  const featureItems = features
    ? [
        { label: '笔画数', value: features.strokeCount, unit: '笔' },
        { label: '总距离', value: features.totalDistance.toFixed(2), unit: 'px' },
        { label: '书写时长', value: features.duration.toFixed(2), unit: '秒' },
        { label: '平均速度', value: features.avgSpeed.toFixed(2), unit: 'px/s' },
        { label: '压力感应', value: features.pressure, unit: '' },
      ]
    : [
        { label: '笔画数', value: '-', unit: '笔' },
        { label: '总距离', value: '-', unit: 'px' },
        { label: '书写时长', value: '-', unit: '秒' },
        { label: '平均速度', value: '-', unit: 'px/s' },
        { label: '压力感应', value: '-', unit: '' },
      ];

  return (
    <Card title="识别特征" icon="🔍">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {featureItems.map((item, index) => (
          <div
            key={index}
            className="text-center p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300"
          >
            <div className="text-sm text-slate-500 mb-1 font-medium">{item.label}</div>
            <div className="text-xl font-bold text-slate-800">
              {item.value}
              <span className="text-sm text-slate-400 ml-1">{item.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
