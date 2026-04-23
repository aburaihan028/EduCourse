"use client";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Form from "next/form";

const SearchCourse = ({ query }) => {
  return (
    <Form action="/courses" className="relative h-10 max-lg:w-full">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 z-10 h-4 w-4" />
      <Input
        name="query"
        type="text"
        placeholder="Search courses..."
        className="pl-9 pr-3 py-2 text-sm"
        defaultValue={query}
      />
    </Form>
  );
};

export default SearchCourse;
