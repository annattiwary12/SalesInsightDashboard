import { Card } from "@/components/ui/card";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface RegionalComparisonChartProps {
  data: { region: string; revenue: number }[];
  isLoading?: boolean;
}

export function RegionalComparisonChart({ data, isLoading }: RegionalComparisonChartProps) {
  if (isLoading) {
    return (
      <Card className="p-6" data-testid="card-regional-comparison">
        <div className="space-y-4">
          <div className="h-6 w-40 bg-muted animate-pulse rounded" />
          <div className="h-[400px] bg-muted/30 animate-pulse rounded" />
        </div>
      </Card>
    );
  }

  const chartData = {
    labels: data.map(d => d.region),
    datasets: [
      {
        label: 'Revenue by Region',
        data: data.map(d => d.revenue),
        backgroundColor: [
          'hsl(var(--chart-1))',
          'hsl(var(--chart-2))',
          'hsl(var(--chart-3))',
          'hsl(var(--chart-4))',
        ],
        borderColor: [
          'hsl(var(--chart-1))',
          'hsl(var(--chart-2))',
          'hsl(var(--chart-3))',
          'hsl(var(--chart-4))',
        ],
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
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
          label: (context: any) => `Revenue: $${context.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'hsl(var(--border))',
          drawBorder: false,
        },
        ticks: {
          color: 'hsl(var(--muted-foreground))',
          font: {
            family: 'var(--font-mono)',
          },
          callback: (value: any) => `$${value.toLocaleString()}`,
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'hsl(var(--muted-foreground))',
          font: {
            weight: 500,
          },
        },
      },
    },
  };

  return (
    <Card className="p-6" data-testid="card-regional-comparison">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold" data-testid="text-regional-comparison-title">Regional Performance</h3>
        <div className="h-[400px]" data-testid="chart-regional-comparison">
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </Card>
  );
}
