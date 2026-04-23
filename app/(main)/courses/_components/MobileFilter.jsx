// import React, { useState } from "react";
// import { Filter } from "lucide-react";

// const PRICE_OPTIONS = [
//   { label: "Free", value: "free" },
//   { label: "Paid", value: "paid" },
// ];

// const SIZE_FILTERS = {
//   id: "size",
//   name: "Size",
//   options: [
//     { value: "S", label: "S" },
//     { value: "M", label: "M" },
//     { value: "L", label: "L" },
//   ],
// };

// const CATEGORY_OPTIONS = [
//   {
//     id: 1,
//     label: "Design",
//     value: "design",
//   },

//   {
//     id: 3,
//     label: "Development",
//     value: "development",
//   },
//   {
//     id: 4,
//     label: "Marketing",
//     value: "marketing",
//   },
//   {
//     id: 5,
//     label: "IT & Software",
//     value: "it-software",
//   },
//   {
//     id: 6,
//     label: "Personal Development",
//     value: "personal-development",
//   },
//   {
//     id: 7,
//     label: "Business",
//     value: "business",
//   },
//   {
//     id: 8,
//     label: "Photography",
//     value: "photography",
//   },
//   {
//     id: 9,
//     label: "Music",
//     value: "music",
//   },
// ];
// const courses = [
//   {
//     id: 1,
//     title: "Design",
//     thumbnail: "/assets/images/categories/design.jpg",
//   },

//   {
//     id: 3,
//     title: "Development",
//     thumbnail: "/assets/images/categories/development.jpg",
//   },
//   {
//     id: 4,
//     title: "Marketing",
//     thumbnail: "/assets/images/categories/marketing.jpg",
//   },
//   {
//     id: 5,
//     title: "IT & Software",
//     thumbnail: "/assets/images/categories/it_software.jpg",
//   },
//   {
//     id: 6,
//     title: "Personal Development",
//     thumbnail: "/assets/images/categories/personal_development.jpg",
//   },
//   {
//     id: 7,
//     title: "Business",
//     thumbnail: "/assets/images/categories/business.jpg",
//   },
//   {
//     id: 8,
//     title: "Photography",
//     thumbnail: "/assets/images/categories/photography.jpg",
//   },
//   {
//     id: 9,
//     title: "Music",
//     thumbnail: "/assets/images/categories/music.jpg",
//   },
// ];
// const MobileFilter = ({
//   CATEGORY_OPTIONS,
//   PRICE_OPTIONS,
//   filter,
//   applyArrayFilter,
// }) => {
//   const [open, setOpen] = useState(false);
//   const [openSection, setOpenSection] = useState({
//     categories: true,
//     price: false,
//   });

//   const toggleSection = (key) => {
//     setOpenSection((prev) => ({
//       ...prev,
//       [key]: !prev[key],
//     }));
//   };

//   return (
//     <div className="lg:hidden">
//       {/* Trigger */}
//       <button onClick={() => setOpen(true)}>
//         <Filter className="h-6 w-6" />
//       </button>

//       {/* Overlay */}
//       {open && (
//         <div className="fixed inset-0 z-50 flex">
//           {/* Sidebar */}
//           <div className="w-80 bg-white h-full shadow-lg p-4 overflow-y-auto">
//             {/* Header */}
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-lg font-semibold">Filter Courses</h2>
//               <button onClick={() => setOpen(false)}>✕</button>
//             </div>

//             {/* Categories */}
//             <div className="border-b">
//               <button
//                 onClick={() => toggleSection("categories")}
//                 className="w-full text-left py-3 text-sm text-gray-500 hover:text-gray-700"
//               >
//                 <span className="font-medium text-gray-900">Categories</span>
//               </button>

//               {openSection.categories && (
//                 <ul className="space-y-4 pb-4">
//                   {CATEGORY_OPTIONS.map((option, idx) => (
//                     <li key={option.value} className="flex items-center">
//                       <input
//                         type="checkbox"
//                         id={`category-${idx}`}
//                         onChange={() =>
//                           applyArrayFilter({
//                             type: "categories",
//                             value: option.value,
//                           })
//                         }
//                         checked={filter.categories.includes(option.value)}
//                         className="h-4 w-4"
//                       />
//                       <label
//                         htmlFor={`category-${idx}`}
//                         className="ml-3 text-sm text-gray-600 cursor-pointer"
//                       >
//                         {option.label}
//                       </label>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>

//             {/* Price */}
//             <div className="border-b">
//               <button
//                 onClick={() => toggleSection("price")}
//                 className="w-full text-left py-3 text-sm text-gray-500 hover:text-gray-700"
//               >
//                 <span className="font-medium text-gray-900">Price</span>
//               </button>

//               {openSection.price && (
//                 <ul className="space-y-4 pb-4">
//                   {PRICE_OPTIONS.map((option, idx) => (
//                     <li key={option.value} className="flex items-center">
//                       <input
//                         type="checkbox"
//                         id={`price-${idx}`}
//                         onChange={() =>
//                           applyArrayFilter({
//                             type: "price",
//                             value: option.value,
//                           })
//                         }
//                         checked={filter.price.includes(option.value)}
//                         className="h-4 w-4"
//                       />
//                       <label
//                         htmlFor={`price-${idx}`}
//                         className="ml-3 text-sm text-gray-600 cursor-pointer"
//                       >
//                         {option.label}
//                       </label>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </div>

//           {/* Backdrop */}
//           <div
//             className="flex-1 bg-black/40"
//             onClick={() => setOpen(false)}
//           ></div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MobileFilter;
