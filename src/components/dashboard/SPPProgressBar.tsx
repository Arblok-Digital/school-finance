import React from 'react';
import { Card, CardHeader } from '@/components/ui/Card';
import { GraduationCap } from 'lucide-react';

interface SPPProgressBarProps {
  totalSiswa: number;
  lunas: number;
  belum: number;
  sebagian: number;
}

export function SPPProgressBar({ totalSiswa, lunas, belum, sebagian }: SPPProgressBarProps) {
  const lunasPercent = totalSiswa > 0 ? (lunas / totalSiswa) * 100 : 0;
  const sebagianPercent = totalSiswa > 0 ? (sebagian / totalSiswa) * 100 : 0;
  const belumPercent = totalSiswa > 0 ? (belum / totalSiswa) * 100 : 0;

  return (
    <Card>
      <CardHeader
        title="Progress SPP Bulan Ini"
        subtitle={`${totalSiswa} siswa terdaftar`}
        icon={<GraduationCap size={20} />}
      />

      {/* Progress bar */}
      <div className="h-4 rounded-full overflow-hidden bg-gray-100 mb-4 flex">
        <div
          className="bg-green-500 transition-all duration-500"
          style={{ width: `${lunasPercent}%` }}
          title={`Lunas: ${lunas}`}
        />
        <div
          className="bg-yellow-400 transition-all duration-500"
          style={{ width: `${sebagianPercent}%` }}
          title={`Sebagian: ${sebagian}`}
        />
        <div
          className="bg-red-400 transition-all duration-500"
          style={{ width: `${belumPercent}%` }}
          title={`Belum: ${belum}`}
        />
      </div>

      {/* Legend */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="text-xs text-gray-500">Lunas</span>
          </div>
          <p className="text-base font-bold text-gray-900">{lunas}</p>
          <p className="text-xs text-gray-400">{lunasPercent.toFixed(0)}%</p>
        </div>
        <div>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <span className="text-xs text-gray-500">Sebagian</span>
          </div>
          <p className="text-base font-bold text-gray-900">{sebagian}</p>
          <p className="text-xs text-gray-400">{sebagianPercent.toFixed(0)}%</p>
        </div>
        <div>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <span className="text-xs text-gray-500">Belum</span>
          </div>
          <p className="text-base font-bold text-gray-900">{belum}</p>
          <p className="text-xs text-gray-400">{belumPercent.toFixed(0)}%</p>
        </div>
      </div>
    </Card>
  );
}
