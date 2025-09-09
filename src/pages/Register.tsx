import { useForm } from "react-hook-form";
import { createUserWithEmailAndPassword } from "firebase/auth";
import "../styles/auth.scss";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import CustomInput from "../common/CustomInput";
import CustomButton from "../common/CustomButton";

type FormData = {
  email: string;
  password: string;
  confirmPassword: string;
};

const Register = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  const password = watch("password");

  const onSubmit = async (data: FormData) => {
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      alert("User registered!");
      navigate("/login");
    } catch (error: any) {
      console.log("error", error);
      alert(error.message);
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomInput
          label="Email"
          name="email"
          type="email"
          register={register}
          error={errors.email?.message}
          validation={{ required: "Email is required" }}
        />

        <CustomInput
          label="Password"
          name="password"
          type="password"
          register={register}
          error={errors.password?.message}
          validation={{
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          }}
        />

        <CustomInput
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          register={register}
          error={errors.confirmPassword?.message}
          validation={{
            required: "Please confirm your password",
            validate: (value: string) =>
              value === password || "Passwords do not match",
          }}
        />

        <CustomButton label="Register" type="submit" variant="primary" />
      </form>

      <CustomButton
        label="Back to Login"
        onClick={() => navigate("/login")}
        variant="secondary"
        className="login-button"
      />
    </div>
  );
};

export default Register;
