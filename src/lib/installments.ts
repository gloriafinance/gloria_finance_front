import { Installment } from '../types/gloria';

export function generateInstallments(
  total: number,
  count: number,
  firstDueDateStr: string
): Installment[] {
  if (isNaN(total) || total <= 0 || isNaN(count) || count <= 0) {
    return [];
  }

  const baseAmount = Math.floor(total / count);
  const remainder = total - baseAmount * count;
  const firstDate = firstDueDateStr ? new Date(firstDueDateStr) : new Date();

  const newInsts: Installment[] = [];
  for (let i = 0; i < count; i++) {
    const dueDateObj = new Date(firstDate);
    dueDateObj.setMonth(dueDateObj.getMonth() + i);
    const dueDateStr = dueDateObj.toISOString().slice(0, 10);
    const instAmount = i === 0 ? baseAmount + remainder : baseAmount;

    newInsts.push({
      id: `inst-gen-${Date.now()}-${i + 1}`,
      sequence: i + 1,
      dueDate: dueDateStr,
      amount: instAmount,
      amountPaid: 0,
      amountPending: instAmount,
      status: 'pending',
    });
  }

  return newInsts;
}

export function calculateInstallmentsTotal(
  installments: Installment[],
  selectedIds?: string[]
): number {
  const target = selectedIds && selectedIds.length > 0
    ? installments.filter((i) => selectedIds.includes(i.id))
    : installments;

  return target.reduce((sum, i) => sum + (i.amountPending ?? i.amount), 0);
}
