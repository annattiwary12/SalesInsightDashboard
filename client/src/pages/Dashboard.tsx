import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { KPICard } from "@/components/KPICard";
import { SalesTrendChart } from "@/components/SalesTrendChart";
import { RegionalComparisonChart } from "@/components/RegionalComparisonChart";
import { ProductDistributionChart } from "@/components/ProductDistributionChart";
import { FilterBar } from "@/components/FilterBar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { DollarSign, MapPin, Package, AlertCircle } from "lucide-react";
import type { Sale } from "@shared/schema";

export default function Dashboard() {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const buildQueryString = () => {
    const params = new URLSearchParams();
    if (selectedRegion && selectedRegion !== "all") {
      params.append("region", selectedRegion);
    }
    if (startDate) {
      params.append("startDate", startDate);
    }
    if (endDate) {
      params.append("endDate", endDate);
    }
    const queryString = params.toString();
    return queryString ? `?${queryString}` : "";
  };

  const { data: sales = [], isLoading, isError, error } = useQuery<Sale[]>({
    queryKey: ["/api/sales", selectedRegion, startDate, endDate],
    queryFn: async () => {
      const response = await fetch(`/api/sales${buildQueryString()}`);
      if (!response.ok) {
        throw new Error("Failed to fetch sales data");
      }
      return response.json();
    },
  });

  const hasActiveFilters = selectedRegion !== "all" || startDate !== "" || endDate !== "";

  const clearFilters = () => {
    setSelectedRegion("all");
    setStartDate("");
    setEndDate("");
  };

  const metrics = useMemo(() => {
    if (!sales.length) {
      return {
        totalSales: 0,
        topRegion: { name: "N/A", revenue: 0 },
        topProduct: { name: "N/A", revenue: 0 },
        salesTrend: [],
        regionalData: [],
        productData: [],
      };
    }

    const totalSales = sales.reduce((sum, sale) => sum + parseFloat(sale.revenue), 0);

    const regionMap = new Map<string, number>();
    sales.forEach(sale => {
      const current = regionMap.get(sale.region) || 0;
      regionMap.set(sale.region, current + parseFloat(sale.revenue));
    });

    const productMap = new Map<string, number>();
    sales.forEach(sale => {
      const current = productMap.get(sale.product) || 0;
      productMap.set(sale.product, current + parseFloat(sale.revenue));
    });

    const topRegionEntry = Array.from(regionMap.entries())
      .sort((a, b) => b[1] - a[1])[0];
    const topProductEntry = Array.from(productMap.entries())
      .sort((a, b) => b[1] - a[1])[0];

    const dateMap = new Map<string, number>();
    sales.forEach(sale => {
      const current = dateMap.get(sale.date) || 0;
      dateMap.set(sale.date, current + parseFloat(sale.revenue));
    });

    const salesTrend = Array.from(dateMap.entries())
      .map(([date, revenue]) => ({ date, revenue }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const regionalData = Array.from(regionMap.entries())
      .map(([region, revenue]) => ({ region, revenue }))
      .sort((a, b) => b.revenue - a.revenue);

    const productData = Array.from(productMap.entries())
      .map(([product, revenue]) => ({ product, revenue }))
      .sort((a, b) => b.revenue - a.revenue);

    return {
      totalSales,
      topRegion: { name: topRegionEntry?.[0] || "N/A", revenue: topRegionEntry?.[1] || 0 },
      topProduct: { name: topProductEntry?.[0] || "N/A", revenue: topProductEntry?.[1] || 0 },
      salesTrend,
      regionalData,
      productData,
    };
  }, [sales]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold" data-testid="text-dashboard-title">
                Sales Insight Dashboard
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Real-time analytics and performance tracking
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <FilterBar
            selectedRegion={selectedRegion}
            onRegionChange={setSelectedRegion}
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
          />

          {isError && (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6" data-testid="error-state">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-semibold text-destructive">Error Loading Data</h3>
                  <p className="text-sm text-destructive/90 mt-1">
                    {error instanceof Error ? error.message : "Unable to fetch sales data. Please try again later."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {!isError && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KPICard
                  title="Total Sales"
                  value={`$${metrics.totalSales.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  icon={<DollarSign className="w-6 h-6 text-primary" />}
                  isLoading={isLoading}
                />
                <KPICard
                  title="Top Region"
                  value={metrics.topRegion.name}
                  changeLabel={`$${metrics.topRegion.revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  icon={<MapPin className="w-6 h-6 text-chart-2" />}
                  isLoading={isLoading}
                />
                <KPICard
                  title="Top Product"
                  value={metrics.topProduct.name}
                  changeLabel={`$${metrics.topProduct.revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  icon={<Package className="w-6 h-6 text-chart-3" />}
                  isLoading={isLoading}
                />
              </div>

              {!isLoading && sales.length === 0 && (
                <div className="text-center py-12 border rounded-lg bg-muted/20" data-testid="empty-state">
                  <div className="max-w-sm mx-auto space-y-4">
                    <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                      <Package className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold">No sales data found</h3>
                    <p className="text-sm text-muted-foreground">
                      {hasActiveFilters
                        ? "Try adjusting your filters to see results"
                        : "Sales data will appear here once available"}
                    </p>
                    {hasActiveFilters && (
                      <button
                        onClick={clearFilters}
                        className="text-sm text-primary hover:underline"
                        data-testid="button-reset-filters"
                      >
                        Reset Filters
                      </button>
                    )}
                  </div>
                </div>
              )}

              {(isLoading || sales.length > 0) && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="lg:col-span-2">
                    <SalesTrendChart data={metrics.salesTrend} isLoading={isLoading} />
                  </div>
                  <RegionalComparisonChart data={metrics.regionalData} isLoading={isLoading} />
                  <ProductDistributionChart data={metrics.productData} isLoading={isLoading} />
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
