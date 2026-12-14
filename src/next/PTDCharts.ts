import type { IPTDEChartsInputParams, IPTDECharts } from '@pivottabledev/js';

export const PTDCharts = {
  async ECharts(chart: object, params: IPTDEChartsInputParams): Promise<IPTDECharts> {
    const { PTDCharts } = await import('@pivottabledev/react');
    return PTDCharts.ECharts(chart, params);
  },
};
