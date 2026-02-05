import React from 'react';
import type { VerificationRecord } from '@/types';

interface RecordListProps {
  records: VerificationRecord[];
}

export const RecordList: React.FC<RecordListProps> = ({ records }) => {
  return (
    <div className="flex flex-col gap-3.5">
      {records.map((record) => (
        <div
          key={record.id}
          className="
            flex justify-between items-center
            p-4 rounded-xl
            bg-gradient-to-r from-slate-50 to-slate-100
            border border-slate-200
            transition-all duration-300
            hover:-translate-y-0.5 hover:shadow-md
          "
        >
          <span className="text-slate-500 font-medium text-sm">{record.time}</span>
          <span
            className={`
              px-4 py-2 rounded-full
              font-bold text-sm tracking-wide
              ${record.success
                ? 'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700'
                : 'bg-gradient-to-r from-red-100 to-red-200 text-red-700'
              }
            `}
          >
            {record.success ? '通过' : '未通过'}
          </span>
        </div>
      ))}
    </div>
  );
};

export default RecordList;
