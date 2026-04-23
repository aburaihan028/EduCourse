import ParsonalDetails from "../_components/PersonalDetails";
import ContactInfo from "../_components/ContactInfo";
import ChangePassword from "../_components/ChangePassword";
import { auth } from "@/auth";
import { getUserByEmail } from "@/queries/user";
import { redirect } from "next/navigation";

async function Profile() {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }
  const loggedInUser = await getUserByEmail(session?.user?.email);

  return (
    <>
      <div className="p-6 rounded-md shadow dark:shadow-gray-800 bg-white dark:bg-slate-900">
        <ParsonalDetails userInfo={loggedInUser} />
        {/*end form*/}
      </div>
      <div className="p-6 rounded-md shadow dark:shadow-gray-800 bg-white dark:bg-slate-900 mt-7.5">
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-5">
          <ContactInfo />
          {/*end col*/}
          <ChangePassword email={loggedInUser?.email} />
          {/*end col*/}
        </div>
        {/*end row*/}
      </div>
    </>
  );
}

export default Profile;
