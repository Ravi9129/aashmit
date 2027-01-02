export interface CategoryCommission {
  categoryId: number;
  label: string;
  departmentLabel: string;
  /** `null` means the default. */
  commissionPercent: number | null;
}
