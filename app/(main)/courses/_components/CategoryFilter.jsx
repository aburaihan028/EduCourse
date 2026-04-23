"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import React from "react";

const PRICE_OPTIONS = [
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" },
];

const CATEGORY_OPTIONS = [
  { id: 1, label: "Design", value: "design" },
  { id: 3, label: "Development", value: "development" },
  { id: 4, label: "Marketing", value: "marketing" },
  { id: 5, label: "IT & Software", value: "it-software" },
  { id: 6, label: "Personal Development", value: "personal-development" },
  { id: 7, label: "Business", value: "business" },
  { id: 8, label: "Photography", value: "photography" },
  { id: 9, label: "Music", value: "music" },
];

const CategoryFilter = ({ selectedCategories = [] }) => {
  const categories = Array.isArray(selectedCategories)
    ? selectedCategories
    : [selectedCategories];

  // const prices = Array.isArray(selectedPrices)
  //   ? selectedPrices
  //   : [selectedPrices];

  return (
    /* Wrap everything in one Form */

    <Accordion defaultValue={["categories"]} type="multiple">
      {/* Category Filter Section */}
      <AccordionItem value="categories">
        <AccordionTrigger className="py-3 text-sm text-gray-400 hover:text-gray-500">
          <span className="font-medium text-gray-900">Categories</span>
        </AccordionTrigger>
        <AccordionContent className="pt-2 animate-none">
          <ul className="space-y-4">
            {CATEGORY_OPTIONS.map((option) => (
              <li key={option.value} className="flex items-center">
                <Checkbox
                  name="category"
                  value={option.value}
                  id={`category-${option.value}`}
                  defaultChecked={categories.includes(option.value)}
                />
                <label
                  htmlFor={`category-${option.value}`}
                  className="ml-3 text-sm text-gray-600 cursor-pointer"
                >
                  {option.label}
                </label>
              </li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>

      {/* Price Filter Section */}
      <AccordionItem value="price">
        <AccordionTrigger className="py-3 text-sm text-gray-400 hover:text-gray-500">
          <span className="font-medium text-gray-900">Price</span>
        </AccordionTrigger>
        <AccordionContent className="pt-2 animate-none">
          <ul className="space-y-4">
            {PRICE_OPTIONS.map((option) => (
              <li key={option.value} className="flex items-center">
                <Checkbox
                  name="price"
                  value={option.value}
                  id={`price-${option.value}`}
                />
                <label
                  htmlFor={`price-${option.value}`}
                  className="ml-3 text-sm text-gray-600 cursor-pointer"
                >
                  {option.label}
                </label>
              </li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default CategoryFilter;
