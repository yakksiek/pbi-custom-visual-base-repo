import powerbi from 'powerbi-visuals-api';
import DataViewCategorical = powerbi.DataViewCategorical;

import { ICategoryData, IMeasureData } from '../types';

// Get category with metadata by role name
export const getCategoryDataByRole = (
  categorical: DataViewCategorical | undefined,
  roleName: string
): ICategoryData => {
  const column = categorical?.categories?.find(
    (cat) => cat.source.roles?.[roleName]
  );
  return {
    values: (column?.values as string[]) ?? [],
    displayName: column?.source.displayName ?? '',
    format: column?.source.format ?? null,
    column,
  };
};

// Get measure with metadata by role name
export const getMeasureData = (
  categorical: DataViewCategorical | undefined,
  roleName: string
): IMeasureData => {
  const column = categorical?.values?.find(
    (col) => col.source.roles?.[roleName]
  );
  return {
    values: (column?.values as number[]) ?? [],
    displayName: column?.source.displayName ?? '',
    format: column?.source.format ?? null,
    column,
    highlights: (column?.highlights as (number | null)[]) ?? null,
  };
};

export interface ISingleValueResult {
  value: number | null;
  displayName: string | null;
  format: string | null;
}

export const getSingleValue = (
  dataView: powerbi.DataView | undefined,
  roleName: string
): ISingleValueResult => {
  if (!dataView) {
    return { value: null, displayName: null, format: null };
  }

  const value = (dataView.single?.value as number) ?? null;

  const metadata = dataView.metadata?.columns?.find(
    (col) => col.roles?.[roleName]
  );

  return {
    value,
    displayName: metadata?.displayName ?? null,
    format: metadata?.format ?? null,
  };
};

export interface AggregatedMeasureResult {
  value: number | null;
  displayName: string | null;
  format: string | null;
}

export const getAggregatedMeasure = (
  categorical: powerbi.DataViewCategorical | undefined,
  roleName: string
): AggregatedMeasureResult => {
  if (!categorical?.values) {
    return { value: null, displayName: null, format: null };
  }

  const column = categorical.values.find((col) => col.source.roles?.[roleName]);

  if (!column) {
    return { value: null, displayName: null, format: null };
  }

  const values = (column.values as number[]) ?? [];
  const total = values.reduce((sum, val) => sum + (val ?? 0), 0);

  return {
    value: total || null,
    displayName: column.source.displayName ?? null,
    format: column.source.format ?? null,
  };
};

export const getMeasureDisplayName = (
  categorical: powerbi.DataViewCategorical | undefined,
  roleName: string
): string | null => {
  if (!categorical?.values) {
    return null;
  }

  const column = categorical.values.find((col) => col.source.roles?.[roleName]);

  return column?.source.displayName ?? null;
};
