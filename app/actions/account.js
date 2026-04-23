"use server";

import { User } from "@/models/user.model";
import { dbConnect } from "@/service/mongo";
import bcrypt from "bcrypt";
import { revalidatePath } from "next/cache";

export async function updatedUserInfo(email, updatedData) {
  try {
    await dbConnect();

    // filter by email
    const filter = { email: email };
    // update user
    const updatedUser = await User.findOneAndUpdate(
      filter,
      { $set: updatedData },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ).lean();

    revalidatePath("/account");

    return {
      success: true,
    };
  } catch (error) {
    console.log("accountInfo:", error);
    return {
      success: false,
      message: error.message,
    };
  }
}

// user password change
export async function changePassword(email, passwordData) {
  try {
    await dbConnect();
    const { oldPassword, newPassword, confirmPassword } = passwordData;

    // Check new password match
    if (newPassword !== confirmPassword) {
      return { success: false, message: "New passwords do not match" };
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error("User not found");
    }

    // Verify Old Password
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return { success: false, message: "Current password is incorrect." };
    }

    //  hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 15);

    // Update Database
    user.password = hashedPassword;
    await user.save();
    revalidatePath("/account");
    return { success: true, message: "Password updated successfully!" };
  } catch (error) {
    console.error("change password:", error);
    return { success: false, message: "An internal error occurred." };
  }
}
