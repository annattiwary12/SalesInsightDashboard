import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  isLoading?: boolean;
}

export function KPICard({ title, value, change, changeLabel, icon, isLoading }: KPICardProps) {
  if (isLoading) {
    return (
      <Card className="p-6" data-testid={`card-kpi-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className="space-y-3">
          <div className="h-4 w-24 bg-muted animate-pulse rounded" />
          <div className="h-12 w-32 bg-muted animate-pulse rounded" />
          <div className="h-3 w-20 bg-muted animate-pulse rounded" />
        </div>
      </Card>
    );
  }

  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <Card className="p-6 hover-elevate transition-shadow" data-testid={`card-kpi-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide" data-testid={`text-kpi-label-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {title}
          </p>
          <p className="text-4xl font-bold font-mono" data-testid={`text-kpi-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {value}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-2">
              {isPositive && <TrendingUp className="w-4 h-4 text-chart-2" />}
              {isNegative && <TrendingDown className="w-4 h-4 text-destructive" />}
              <span 
                className={`text-xs font-medium ${isPositive ? 'text-chart-2' : isNegative ? 'text-destructive' : 'text-muted-foreground'}`}
                data-testid={`text-kpi-change-${title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {isPositive ? '+' : ''}{change.toFixed(1)}% {changeLabel}
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div className="p-3 bg-primary/10 rounded-lg">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
