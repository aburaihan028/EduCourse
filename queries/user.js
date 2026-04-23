import { replaceMongoIdInObject } from "@/lib/convertData";
import { User } from "@/models/user.model";
import { dbConnect } from "@/service/mongo";

// user registration
export const createUser = async (user) => {
  await dbConnect();
  try {
    // check if user already exists
    const existingUser = await User.findOne({ email: user?.email });

    if (existingUser) {
      return {
        error: "User already exists",
      };
    }

    // 💾 save DB
    const createUser = await User.create(user);

    return createUser;
  } catch (error) {
    console.error("createUser:", error);
  }
};

// find user by email
export const getUserByEmail = async (email) => {
  try {
    await dbConnect();

    const user = await User.findOne({ email }).lean();
    return replaceMongoIdInObject(user);
  } catch (error) {
    console.error("user email:", error);
  }
};
