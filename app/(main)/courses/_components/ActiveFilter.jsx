import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

const ActiveFilter = ({ activeCategory = [] }) => {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {activeCategory.length > 0 &&
        activeCategory.map((category) => (
          <Button
            key={category}
            variant="ghost"
            className="text-xs h-7 bg-muted rounded-full gap-1 text-sky-700"
          >
            {category}
            <X className="w-3" />
          </Button>
        ))}
      {/* active prices */}
      {/* {filter.price.length > 0 &&
        filter.price.map((price) => (
          <Button
            key={price}
            variant="ghost"
            className="text-xs h-7 bg-muted rounded-full gap-1 text-sky-700"
            onClick={() => applyArrayFilter({ type: "price", value: price })}
          >
            {price}
            <X className="w-3" />
          </Button>
        ))} */}
    </div>
  );
};

export default ActiveFilter;
