import { useForm } from "react-hook-form";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import "../styles/auth.scss";
import CustomInput from "../common/CustomInput";
import CustomButton from "../common/CustomButton";

type FormData = {
  email: string;
};

const ForgotPassword = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      await sendPasswordResetEmail(auth, data.email);
      alert("Password reset email sent!");
      navigate("/login");
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <div className="auth-container">
      <h2>Forgot Password</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomInput
          label="Email"
          name="email"
          type="email"
          register={register}
          error={errors.email?.message}
          validation={{ required: "Email is required" }}
        />

        <CustomButton label="Send Reset Link" type="submit" variant="primary" />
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

export default ForgotPassword;
