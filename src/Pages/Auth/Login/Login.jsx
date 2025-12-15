import authImage from "../../../assets/authImage.png";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../../../Hooks/useAuth";
import { useForm } from "react-hook-form";
import SocialLogin from "../SocialLogin/SocialLogin";
import Loading from "../../Shared/Loader/Loading";

const Login = () => {
  const { signInUser, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const handleLogin = (data) => {
    console.log(data);
    signInUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        navigate(location?.state || "/");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading></Loading>
      </div>
    );
  }
  return (
    <div className="w-full h-full grid grid-cols-1 md:grid-cols-2">
      {/* LEFT SECTION */}
      <div className="flex flex-col justify-center px-10 md:px-20">
        <h1 className="text-3xl font-semibold mb-2">Welcome Back</h1>
        <p className="text-gray-500 mb-6">Login with ZapShift</p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(handleLogin)}
          className="flex flex-col gap-4"
        >
          {/* EMAIL */}
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              {...register("email", { required: true })}
              placeholder="Email"
              className="w-full mt-1 border border-gray-300 rounded-md p-3"
            />
            {errors.email?.type === "required" && (
              <p className="text-red-400">Email is Required!!</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              {...register("password", { required: true, minLength: 6 })}
              placeholder="Password"
              className="w-full mt-1 border border-gray-300 rounded-md p-3"
            />
            {errors.password?.type === "minLength" && (
              <p className="text-red-400">
                Password must be atleast 6 charecters!!
              </p>
            )}
            {/* {
              errors.password?.type==='pattern' && <p className="text-red-400">Password must be 1 upperCase and 6 charecters!!</p>
            } */}
            {/* forget password */}
            <Link
              to="/forgetPassword"
              className="text-green-600 text-sm underline"
            >
              Forget Password!
            </Link>
          </div>

          <button
            type="submit"
            className="bg-[#CAEB66] btn hover:bg-[#CAEB66] text-black font-medium py-3 rounded-md"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-sm">
          Don’t have any account?{" "}
          <Link
            to="/register"
            state={location?.state}
            className="text-green-600"
          >
            Register
          </Link>
        </p>

        {/* GOOGLE LOGIN */}
        <SocialLogin></SocialLogin>

        <button
          onClick={() => navigate("/")}
          className="w-12 h-12 rounded-full bg-[#CAEB66] text-black flex items-center justify-center shadow-md mt-6"
        >
          ⬅
        </button>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="hidden md:flex items-center justify-center bg-green-50">
        <img src={authImage} alt="Auth" className="w-3/4" />
      </div>
    </div>
  );
};

export default Login;
