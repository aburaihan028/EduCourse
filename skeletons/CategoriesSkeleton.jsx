const CategoriesSkeleton = () => {
  return (
    <div className="mx-auto grid justify-center gap-4 grid-cols-2 md:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="rounded-lg border bg-background p-2 animate-pulse"
        >
          <div className="flex flex-col gap-4 items-center justify-between rounded-md p-6">
            <div className="w-25 h-25 bg-gray-300 rounded-md" />
            <div className="w-24 h-4 bg-gray-300 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoriesSkeleton;
