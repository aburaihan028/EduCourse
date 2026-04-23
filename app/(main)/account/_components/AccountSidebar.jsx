import ProfilePicture from "./ProfilePicture";
import Menu from "./account-menu";
import { auth } from "@/auth";
import { getUserByEmail } from "@/queries/user";

const AccountSidebar = async () => {
  const session = await auth();

  const loggedInUser = await getUserByEmail(session?.user?.email);

  return (
    <div className="lg:w-1/4 md:px-3">
      <div className="relative">
        <div className="p-6 rounded-md shadow dark:shadow-gray-800 bg-white dark:bg-slate-900">
          <ProfilePicture />
          <div className="mt-4 text-center">
            <h5 className="text-lg font-semibold">{`${loggedInUser?.first_name} ${loggedInUser?.last_name}`}</h5>
            <p className="text-slate-400">{loggedInUser?.email}</p>
          </div>
          <div className="border-t border-gray-100 dark:border-gray-700">
            <Menu />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSidebar;
