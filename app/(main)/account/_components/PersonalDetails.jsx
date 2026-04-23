"use client";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { updatedUserInfo } from "@/app/actions/account";
import { toast } from "sonner";
const ParsonalDetails = ({ userInfo }) => {
  const [infoState, setInfoState] = useState({
    first_name: userInfo?.first_name || "",
    last_name: userInfo?.last_name || "",
    email: userInfo?.email || "",
    designation: userInfo?.designation || "",
    bio: userInfo?.bio || "",
  });

  // handle change implement
  const handleChange = (e) => {
    const { name, value } = e.target;

    setInfoState({
      ...infoState,
      [name]: value,
    });
  };

  // form submit
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await updatedUserInfo(userInfo?.email, infoState);
      if (res.success) {
        toast.success("User details updated successfully.", {
          position: "top-center",
        });
      } else {
        toast.error("❌ Something went wrong ");
      }
    } catch (error) {
      console.error("updatesubmit:", error);
    }
  };

  return (
    <>
      <h5 className="text-lg font-semibold mb-4">Personal Detail :</h5>
      <form onSubmit={handleUpdate}>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-5">
          <div>
            <Label className="mb-2 block">
              First Name : <span className="text-red-600">*</span>
            </Label>
            <Input
              type="text"
              placeholder="First Name:"
              id="first_name"
              name="first_name"
              value={infoState?.first_name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <Label className="mb-2 block">
              Last Name : <span className="text-red-600">*</span>
            </Label>
            <Input
              type="text"
              placeholder="Last Name:"
              name="last_name"
              value={infoState?.last_name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <Label className="mb-2 block">
              Your Email : <span className="text-red-600">*</span>
            </Label>
            <Input
              type="email"
              placeholder="Email"
              name="email"
              value={infoState?.email}
              disabled
              required
            />
          </div>
          <div>
            <Label className="mb-2 block">Occupation :</Label>
            <Input
              type="text"
              name="designation"
              id="designation"
              value={infoState?.designation}
              onChange={handleChange}
              placeholder="Occupation :"
            />
          </div>
        </div>
        {/*end grid*/}
        <div className="grid grid-cols-1">
          <div className="mt-5">
            <Label className="mb-2 block">Bio :</Label>
            <Textarea
              id="bio"
              name="bio"
              value={infoState?.bio}
              onChange={handleChange}
              placeholder="Message :"
            />
          </div>
        </div>
        {/*end row*/}
        <Button className="mt-5 cursor-pointer" asChild>
          <input type="submit" name="send" value="Save Changes" />
        </Button>
      </form>
    </>
  );
};

export default ParsonalDetails;
