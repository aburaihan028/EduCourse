"use client";
import { changePassword } from "@/app/actions/account";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
const ChangePassword = ({ email }) => {
  const [password, setPassword] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPassword({
      ...password,
      [name]: value,
    });
  };
  const passwordChange = async (e) => {
    e.preventDefault();

    if (password.newPassword !== password.confirmPassword) {
      toast.error("New passwords do not match", { position: "top-center" });
      return;
    }

    const res = await changePassword(email, password);

    if (res.success) {
      toast.success(res.message, { position: "top-center" });
      // Reset form
      setPassword({ oldPassword: "", newPassword: "", confirmPassword: "" });
      e.target.reset();
    } else {
      toast.error(res.message, { position: "top-center" });
    }
  };
  return (
    <div>
      <h5 className="text-lg font-semibold mb-4">Change password :</h5>
      <form onSubmit={passwordChange}>
        <div className="grid grid-cols-1 gap-5">
          <div>
            <Label className="mb-2 block">Old password :</Label>
            <Input
              type="password"
              id="oldPassword"
              name="oldPassword"
              onChange={handleChange}
              placeholder="Old password"
              required=""
            />
          </div>
          <div>
            <Label className="mb-2 block">New password :</Label>
            <Input
              type="password"
              id="newPassword"
              name="newPassword"
              onChange={handleChange}
              placeholder="New password"
              required=""
            />
          </div>
          <div>
            <Label className="mb-2 block">New confirm password :</Label>
            <Input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              onChange={handleChange}
              placeholder="Re-type New password"
              required=""
            />
          </div>
        </div>
        {/*end grid*/}
        <Button className="mt-5 cursor-pointer" type="submit">
          Save password
        </Button>
      </form>
    </div>
  );
};

export default ChangePassword;
