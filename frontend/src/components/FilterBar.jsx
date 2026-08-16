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
    <Card className="mb-6">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5" />
            Dashboard Filters
          </CardTitle>
          <CardDescription>
            Filter analytics by business dimensions
          </CardDescription>
        </div>

        <Button variant="outline" onClick={onReset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Region */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Region</label>

            <Select
              value={filters.region}
              onValueChange={(value) =>
                onFilterChange("region", value === "all" ? "" : value)
              }
            >
              <SelectTrigger>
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
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>

            <Select
              value={filters.category}
              onValueChange={(value) =>
                onFilterChange("category", value === "all" ? "" : value)
              }
            >
              <SelectTrigger>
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
          <div className="space-y-2">
            <label className="text-sm font-medium">Segment</label>

            <Select
              value={filters.segment}
              onValueChange={(value) =>
                onFilterChange("segment", value === "all" ? "" : value)
              }
            >
              <SelectTrigger>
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
          <div className="space-y-2">
            <label className="text-sm font-medium">Start Year</label>

            <Select
              value={filters.startYear}
              onValueChange={(value) =>
                onFilterChange("startYear", value === "all" ? "" : value)
              }
            >
              <SelectTrigger>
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
          <div className="space-y-2">
            <label className="text-sm font-medium">End Year</label>

            <Select
              value={filters.endYear}
              onValueChange={(value) =>
                onFilterChange("endYear", value === "all" ? "" : value)
              }
            >
              <SelectTrigger>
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
