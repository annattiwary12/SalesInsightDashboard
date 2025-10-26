import { Card } from "@/components/ui/card";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface ProductDistributionChartProps {
  data: { product: string; revenue: number }[];
  isLoading?: boolean;
}

export function ProductDistributionChart({ data, isLoading }: ProductDistributionChartProps) {
  if (isLoading) {
    return (
      <Card className="p-6" data-testid="card-product-distribution">
        <div className="space-y-4">
          <div className="h-6 w-36 bg-muted animate-pulse rounded" />
          <div className="h-[400px] bg-muted/30 animate-pulse rounded" />
        </div>
      </Card>
    );
  }

  const chartData = {
    labels: data.map(d => d.product),
    datasets: [
      {
        label: 'Revenue',
        data: data.map(d => d.revenue),
        backgroundColor: [
          'hsl(var(--chart-1))',
          'hsl(var(--chart-2))',
          'hsl(var(--chart-3))',
          'hsl(var(--chart-4))',
          'hsl(var(--chart-5))',
        ],
        borderColor: 'hsl(var(--background))',
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          color: 'hsl(var(--foreground))',
          padding: 16,
          font: {
            size: 12,
            weight: 500,
          },
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        backgroundColor: 'hsl(var(--popover))',
        titleColor: 'hsl(var(--popover-foreground))',
        bodyColor: 'hsl(var(--popover-foreground))',
        borderColor: 'hsl(var(--popover-border))',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: (context: any) => {
            const value = context.parsed;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `$${value.toLocaleString()} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <Card className="p-6" data-testid="card-product-distribution">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold" data-testid="text-product-distribution-title">Product Revenue Share</h3>
        <div className="h-[400px] flex items-center justify-center" data-testid="chart-product-distribution">
          <Doughnut data={chartData} options={options} />
        </div>
      </div>
    </Card>
  );
}
