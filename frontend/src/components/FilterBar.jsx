import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

const FilterBar = ({ options, filters, onFilterChange, onReset }) => {
  return (
    <Card className="mb-6 overflow-hidden">
      {/* Header */}
      <CardHeader className="px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-start justify-between gap-4">
          {/* Title */}
          <div className="min-w-0">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <SlidersHorizontal className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
              <span>Dashboard Filters</span>
            </CardTitle>

            <CardDescription className="mt-1 text-xs sm:text-sm">
              Filter analytics by business dimensions
            </CardDescription>
          </div>

          {/* Reset */}
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            className="shrink-0"
          >
            <RotateCcw className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" />
            Reset
          </Button>
        </div>
      </CardHeader>

      {/* Filters */}
      <CardContent className="px-4 pb-4 pt-0 sm:px-6 sm:pb-6">
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4 sm:gap-y-5 lg:grid-cols-5">
          {/* Region */}
          <div className="min-w-0 space-y-1.5">
            <label className="text-xs font-medium sm:text-sm">Region</label>

            <Select
              value={filters.region}
              onValueChange={(value) =>
                onFilterChange("region", value === "all" ? "" : value)
              }
            >
              <SelectTrigger className="h-9 w-full text-xs sm:h-10 sm:text-sm">
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>

                {options.regions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div className="min-w-0 space-y-1.5">
            <label className="text-xs font-medium sm:text-sm">Category</label>

            <Select
              value={filters.category}
              onValueChange={(value) =>
                onFilterChange("category", value === "all" ? "" : value)
              }
            >
              <SelectTrigger className="h-9 w-full text-xs sm:h-10 sm:text-sm">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>

                {options.categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Segment */}
          <div className="min-w-0 space-y-1.5">
            <label className="text-xs font-medium sm:text-sm">Segment</label>

            <Select
              value={filters.segment}
              onValueChange={(value) =>
                onFilterChange("segment", value === "all" ? "" : value)
              }
            >
              <SelectTrigger className="h-9 w-full text-xs sm:h-10 sm:text-sm">
                <SelectValue placeholder="All Segments" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">All Segments</SelectItem>

                {options.segments.map((segment) => (
                  <SelectItem key={segment} value={segment}>
                    {segment}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Start Year */}
          <div className="min-w-0 space-y-1.5">
            <label className="text-xs font-medium sm:text-sm">Start Year</label>

            <Select
              value={filters.startYear}
              onValueChange={(value) =>
                onFilterChange("startYear", value === "all" ? "" : value)
              }
            >
              <SelectTrigger className="h-9 w-full text-xs sm:h-10 sm:text-sm">
                <SelectValue placeholder="All Years" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>

                {options.years.map((year) => (
                  <SelectItem
                    key={year}
                    value={String(year)}
                    disabled={filters.endYear && year > Number(filters.endYear)}
                  >
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* End Year */}
          <div className="min-w-0 space-y-1.5">
            <label className="text-xs font-medium sm:text-sm">End Year</label>

            <Select
              value={filters.endYear}
              onValueChange={(value) =>
                onFilterChange("endYear", value === "all" ? "" : value)
              }
            >
              <SelectTrigger className="h-9 w-full text-xs sm:h-10 sm:text-sm">
                <SelectValue placeholder="All Years" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>

                {options.years.map((year) => (
                  <SelectItem
                    key={year}
                    value={String(year)}
                    disabled={
                      filters.startYear && year < Number(filters.startYear)
                    }
                  >
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FilterBar;
