import { Input } from "@/components/ui/input";
import Image from "next/image";

const ProfilePicture = () => {
  return (
    <div className="profile-pic mb-5 ">
      <Input
        id="pro-img"
        name="profile-image"
        type="file"
        className="hidden"
        // onchange="loadFile(event)"
      />
      <div>
        <div className="relative size-28 mx-auto ">
          <Image
            src="/profile.jpg"
            className="object-cover w-28 h-28 rounded-full shadow dark:shadow-gray-800 ring-4 ring-slate-50 dark:ring-slate-800"
            id="profile-banner"
            name="profile-banner"
            alt="profile-image"
            width={112}
            height={112}
            loading="eager"
          />

          <label
            className="absolute inset-0 cursor-pointer"
            htmlFor="pro-img"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePicture;
