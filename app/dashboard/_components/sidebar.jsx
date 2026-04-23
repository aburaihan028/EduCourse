import Image from "next/image";
import { SidebarRoutes } from "./sidebar-routes";
import Logo from "@/public/lwsLogo.jpg";
import Link from "next/link";

const Sidebar = () => {
  return (
    <div className="h-full border-r flex flex-col overflow-y-auto bg-white shadow-sm">
      <div className="">
        <Link href="/">
          <Image
            src={Logo}
            alt="Logo"
            width={65}
            height={20}
            className="object-contain w-65 h-20"
            priority
          />
        </Link>
      </div>
      <div className="flex flex-col w-full">
        <SidebarRoutes />
      </div>
    </div>
  );
};

export default Sidebar;
