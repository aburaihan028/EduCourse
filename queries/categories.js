import {
  replaceMongoIdInArray,
  replaceMongoIdInObject,
} from "@/lib/convertData";
import { Category } from "@/models/category.model";
import { dbConnect } from "@/service/mongo";

// get all categories
export async function getCategories() {
  try {
    await dbConnect();

    const categories = await Category.find({}).lean();
    return replaceMongoIdInArray(categories);
  } catch (error) {
    console.log("db error:", error);
    return []; // falback
  }
}

// get single categories
export async function getSingleCategories(categoryId) {
  try {
    await dbConnect();

    const category = await Category.findById(categoryId).lean();
    return replaceMongoIdInObject(category);
  } catch (error) {
    console.log("db error:", error);
    return []; // falback
  }
}
