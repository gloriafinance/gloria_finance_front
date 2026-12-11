import React from 'react';
import type { ContributionStatus } from '../../services/contributionsApiService';
import { Badge } from '../ui';

const VARIANTS: Record<
  string,
  'success' | 'warning' | 'danger' | 'info' | 'neutral'
> = {
  PROCESSED: 'success',
  PENDING_VERIFICATION: 'warning',
  REJECTED: 'danger',
  REFUNDED: 'info',
};

interface ContributionStatusBadgeProps {
  status: ContributionStatus | string;
  label: string;
}

export const ContributionStatusBadge: React.FC<
  ContributionStatusBadgeProps
> = ({ status, label }) => (
  <Badge variant={VARIANTS[status] ?? 'neutral'} size="sm">
    {label}
  </Badge>
);
