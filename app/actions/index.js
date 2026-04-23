"use server";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { createUser } from "@/queries/user";
import bcrypt from "bcrypt";
import { revalidatePath } from "next/cache";

// regiter for user
export const registerUser = async (prevState, formData) => {
  try {
    const user = Object.fromEntries(formData);

    // ✅ validation
    if (user.password !== user.confirmPassword) {
      return { error: "Password not match" };
    }

    // 🔒 hash password
    const hashedPassword = await bcrypt.hash(user.password, 15);

    // 🧹 clean data
    delete user.confirmPassword;

    const newUser = {
      ...user,
      password: hashedPassword,
    };

    const response = await createUser(newUser);

    //  Check if User Already Exists
    if (response?.error) {
      return { error: response.error };
    }

    if (response?._id) {
      return { success: "Registration successful" };
    }

    return { error: "Failed to register" };
  } catch (error) {
    console.error("Action:", error);
    return { error: "Something went wrong" };
  }
};

// user login student or instructor
// export const loginUser = async (prevState, formData) => {
//   try {
//     const credential = {};
//     credential.email = formData.get("email");
//     credential.password = formData.get("password");

//     if (!credential?.email || !credential?.password) {
//       return { error: "All fields are required" };
//     }
//     const findUser = await findLoginUser(credential);

//     if (findUser?.error) {
//       return { error: findUser?.error };
//     }

//     return {
//       success: "Login successful",
//       user: {
//         id: findUser?.id,
//         name: `${findUser?.first_name} ${findUser?.last_name}`,
//         email: findUser?.email,
//         role: findUser?.role,
//       },
//     };
//   } catch (error) {
//     console.error("loginuser:", error);
//     return { error: "Something went wrong" };
//   }
// };
export const loginUser = async (prevState, formData) => {
  try {
    const email = formData.get("email");
    const password = formData.get("password");

    if (!email || !password) {
      return { error: "Email and password required" };
    }

    const response = await signIn("credentials", {
      email,
      password,
      redirectTo: "/courses",
    });
    revalidatePath("/");

    return response;
  } catch (error) {
    console.error("login user:", error);

    // এখানে 'CredentialsSignin' চেক করার পাশাপাশি সাধারণ চেকও রাখুন
    if (error instanceof AuthError || error.type === "CredentialsSignin") {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Invalid email or password." };
        default:
          return { error: "Something went wrong." };
      }
      // return { error: "Invalid email or password" };
    }

    // Next.js এর ইন্টারনাল রিডাইরেক্ট এরর হ্যান্ডলিং
    if (error.message?.includes("NEXT_REDIRECT")) {
      throw error;
    }

    return { error: "An unexpected error occurred" };
  }
};
