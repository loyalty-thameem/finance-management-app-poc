import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { getAuth, updatePassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "../styles/profile-settings.scss";

import type { RootState } from "../app/store";
import { updateProfile } from "../app/features/profileSlice";
import CustomFileInput from "../common/CustomFileInput";
import CustomInput from "../common/CustomInput";
import CustomSelect from "../common/CustomSelect";
import CustomButton from "../common/CustomButton";

type FormData = {
  username: string;
  email: string;
  password: string;
  currency: string;
  notifications: boolean;
  profilePicture: FileList;
};

const ProfileSettings = () => {
  const profile = useSelector((state: RootState) => state.profile);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      username: profile.username,
      email: profile.email,
      password: "",
      currency: profile.currency,
      notifications: profile.notifications,
    },
  });

  const profilePicture = watch("profilePicture");

  useEffect(() => {
    if (profilePicture && profilePicture.length > 0) {
      const file = profilePicture[0];
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  }, [profilePicture]);

  const onSubmit = async (data: FormData) => {
    const file = data.profilePicture?.[0];
    const imageUrl = file ? URL.createObjectURL(file) : previewUrl;

    const updatedData = {
      username: data.username,
      email: data.email,
      currency: data.currency,
      notifications: data.notifications,
      profilePicture: imageUrl,
    };

    dispatch(updateProfile(updatedData));
    localStorage.setItem("userProfile", JSON.stringify(updatedData));

    if (data.password && data.password.trim().length > 0) {
      const auth = getAuth();
      const user = auth.currentUser;

      if (user) {
        try {
          await updatePassword(user, data.password);
          alert("Password updated successfully!");
        } catch (error: any) {
          alert(`Password update failed: ${error.message}`);
        }
      } else {
        alert("No user is signed in.");
      }
    } else {
      alert("Profile updated (password unchanged).");
    }
  };

  return (
    <div className="profile-settings">
      <h2>Profile</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomFileInput
          label="Profile Picture"
          name="profilePicture"
          register={register}
          accept="image/*"
        />
        {errors.profilePicture && (
          <span className="error">{errors.profilePicture.message}</span>
        )}

        <CustomInput
          label="User Name"
          name="username"
          register={register}
          error={errors.username?.message}
          validation={{ required: "Username is required" }}
        />

        <CustomInput
          label="Email Address"
          name="email"
          type="email"
          register={register}
          error={errors.email?.message}
          validation={{
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/, message: "Invalid email" },
          }}
        />

        <CustomInput
          label="New Password"
          name="password"
          type="password"
          register={register}
          error={errors.password?.message}
          validation={{
            minLength: { value: 6, message: "Min 6 characters" },
          }}
        />

        <CustomSelect
          label="Currency Preference"
          name="currency"
          options={["INR", "USD", "EUR", "GBP"]}
          register={register}
        />

        <label className="checkbox">
          <input type="checkbox" {...register("notifications")} />
          Enable Notifications
        </label>

        <div className="actions">
          <CustomButton label="Save Changes" type="submit" variant="success" />
          <CustomButton
            label="Log Out"
            type="button"
            variant="danger"
            className="logout"
            onClick={() => navigate("/login")}
          />
        </div>
      </form>
    </div>
  );
};

export default ProfileSettings;
