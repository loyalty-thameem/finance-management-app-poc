import { useForm } from 'react-hook-form';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useDispatch } from 'react-redux';
import { setUser } from '../app/features/auth/authSlice';
import '../styles/auth.scss';
import { auth } from '../firebase/config';
import { Link, useNavigate } from 'react-router-dom';
import CustomInput from '../common/CustomInput';
import CustomButton from '../common/CustomButton';

type FormData = {
  email: string;
  password: string;
};

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      const res = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );
      dispatch(setUser(res.user.email));
      alert('Logged in!');
      navigate('/dashboard');
    } catch (error: any) {
      alert('Invalid login credential. Please register.');
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomInput
          label="Email"
          name="email"
          type="email"
          register={register}
          error={errors.email?.message}
          validation={{ required: 'Email is required' }}
        />

        <CustomInput
          label="Password"
          name="password"
          type="password"
          register={register}
          error={errors.password?.message}
          validation={{ required: 'Password is required' }}
        />

        <p style={{ textAlign: 'right', marginBottom: '12px' }}>
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>

        <CustomButton label="Login" type="submit" variant="primary" />
      </form>

      <CustomButton
        label="Sign Up"
        onClick={() => navigate('/register')}
        variant="secondary"
        className="signup-button"
      />
    </div>
  );
};

export default Login;
