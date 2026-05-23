import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { SPPStatus } from '@/types/spp';
import { SPP_STATUS_LABELS } from '@/constants/spp';

interface SPPStatusBadgeProps {
  status: SPPStatus;
}

const statusColor: Record<SPPStatus, 'green' | 'red' | 'yellow'> = {
  [SPPStatus.LUNAS]: 'green',
  [SPPStatus.BELUM]: 'red',
  [SPPStatus.SEBAGIAN]: 'yellow',
};

export function SPPStatusBadge({ status }: SPPStatusBadgeProps) {
  return (
    <Badge color={statusColor[status]} dot>
      {SPP_STATUS_LABELS[status]}
    </Badge>
  );
}
