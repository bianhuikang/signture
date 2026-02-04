import { Card } from './Card';

export interface VerificationRecord {
  id: number;
  timestamp: string;
  matchScore: number;
  threshold: number;
  mode: string;
  result: 'success' | 'failed';
}

interface RecordsProps {
  records: VerificationRecord[];
}

export function Records({ records }: RecordsProps) {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <Card title="最近验证记录" icon="📋">
      {records.length === 0 ? (
        <div className="text-center py-8 text-slate-400">
          暂无验证记录
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="text-left py-3 px-2 text-sm font-semibold text-slate-600">时间</th>
                <th className="text-center py-3 px-2 text-sm font-semibold text-slate-600">匹配度</th>
                <th className="text-center py-3 px-2 text-sm font-semibold text-slate-600">阈值</th>
                <th className="text-center py-3 px-2 text-sm font-semibold text-slate-600">模式</th>
                <th className="text-center py-3 px-2 text-sm font-semibold text-slate-600">结果</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="py-3 px-2 text-sm text-slate-600">
                    {formatTime(record.timestamp)}
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span
                      className={`font-bold ${
                        record.matchScore >= record.threshold
                          ? 'text-emerald-600'
                          : 'text-red-500'
                      }`}
                    >
                      {record.matchScore}%
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center text-sm text-slate-600">
                    {record.threshold}%
                  </td>
                  <td className="py-3 px-2 text-center text-sm text-slate-600">
                    {record.mode}
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        record.result === 'success'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {record.result === 'success' ? '✅ 通过' : '❌ 失败'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
