import Form from "next/form";

export default function SortComponent({ sort }) {
  return (
    <Form action="/courses" className="border-b inline-block">
      <button type="submit" className="ml-2 text-sm underline">
        <select name="sort" defaultValue={sort} className="bg-transparent p-1">
          <option name="sort" value="price-asc">
            Price: Low to High
          </option>
          <option name="sort" value="price-desc">
            Price: High to Low
          </option>
        </select>
      </button>
    </Form>
  );
}
