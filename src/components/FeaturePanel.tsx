import React from 'react';
import type { SignatureFeatures } from '@/types';

interface FeaturePanelProps {
  features: SignatureFeatures;
}

export const FeaturePanel: React.FC<FeaturePanelProps> = ({ features }) => {
  const featureItems = [
    { label: '笔画速度', value: features.strokeSpeed > 0 ? `${features.strokeSpeed} px/s` : '-' },
    { label: '笔画压力', value: features.strokePressure > 0 ? `${features.strokePressure}%` : '-' },
    { label: '笔画顺序', value: features.strokeOrder > 0 ? features.strokeOrder : '-' },
    { label: '签名时长', value: features.signDuration > 0 ? `${features.signDuration}s` : '-' },
  ];

  return (
    <div className="flex flex-col gap-4">
      {featureItems.map((item) => (
        <div
          key={item.label}
          className="
            flex justify-between items-center
            p-4 rounded-xl
            bg-gradient-to-r from-slate-50 to-slate-100
            border-l-[5px] border-blue-500
            transition-all duration-300
            hover:translate-x-1 hover:shadow-md
          "
        >
          <span className="font-semibold text-slate-900 text-[15px]">{item.label}</span>
          <span className="font-semibold text-slate-500 text-[15px]">{item.value}</span>
        </div>
      ))}
    </div>
  );
};

export default FeaturePanel;
