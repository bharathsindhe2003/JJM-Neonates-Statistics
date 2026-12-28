import * as echarts from "echarts/core";
import {
  BarChart,
  BoxplotChart,
  LineChart,
  PieChart,
  ScatterChart,
} from "echarts/charts";
import {
  DataZoomComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([
  BarChart,
  BoxplotChart,
  LineChart,
  PieChart,
  ScatterChart,
  DataZoomComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  CanvasRenderer,
]);

export function getChart(element) {
  return (
    echarts.getInstanceByDom(element) ||
    echarts.init(element, null, { renderer: "canvas" })
  );
}

export function getChartInstance(element) {
  if (!element) return null;
  return echarts.getInstanceByDom(element);
}

export function hasChartData(values) {
  if (Array.isArray(values)) return values.some(hasChartData);
  if (values && typeof values === "object")
    return Object.values(values).some(hasChartData);
  if (values == null || values === "") return false;

  const value = Number(values);
  return Number.isFinite(value) && value !== 0;
}

export function showNoData(chart) {
  chart.clear();
  chart.setOption(
    {
      graphic: {
        elements: [
          {
            type: "text",
            left: "center",
            top: "middle",
            silent: true,
            style: {
              text: "No Data",
              fill: "#999",
              fontSize: 16,
              fontWeight: "normal",
            },
          },
        ],
      },
    },
    true,
  );
}
