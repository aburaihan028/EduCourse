import Image from "next/image";
import Link from "next/link";

const CategoriesSection = async ({ categories }) => {
  return (
    <div className="mx-auto grid justify-center gap-4 grid-cols-2  md:grid-cols-3 2xl:grid-cols-4">
      {categories
        .slice()
        .reverse()
        .map((category) => {
          return (
            <Link
              href={`/categories/${category.id}`}
              key={category.id}
              className="relative overflow-hidden rounded-lg border bg-background p-2 hover:scale-105 transition-all duration-500 ease-in-out"
            >
              <div className="flex flex-col gap-4 items-center justify-between rounded-md p-6">
                <Image
                  src={`/categories/${category?.thumbnail}`}
                  alt={category.title}
                  loading="eager"
                  width={100}
                  height={100}
                />
                <h3 className="font-bold">{category.title}</h3>
              </div>
            </Link>
          );
        })}
    </div>
  );
};

export default CategoriesSection;
