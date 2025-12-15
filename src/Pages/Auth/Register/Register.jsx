import authImage from "../../../assets/authImage.png";
import { Link, useLocation, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import useAuth from "../../../Hooks/useAuth";
import SocialLogin from "../SocialLogin/SocialLogin";
import Loading from "../../Shared/Loader/Loading";
import axios from "axios";

const Register = () => {
  const { createUser, user, loading, updateUserProfile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  // console.log(user);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const handleRegistration = (data) => {
    console.log(data);
    const profileImg = data.photo[0];
    createUser(data.email, data.password).then((result) => {
      console.log(result.user);
      //store the image and get the photo url
      const formData = new FormData();
      formData.append("image", profileImg);
      //sending the photo to store in imagebb and get the url
      const image_API_URL = `https://api.imgbb.com/1/upload?key=${
        import.meta.env.VITE_image_host_key
      }`;
      axios
        .post(image_API_URL, formData)
        .then((res) => {
          console.log("after image upload", res.data.data.url);
          //update users profile here::
          const userProfile = {
            displayName: data.name,
            photoURL: res.data.data.url,
          };
          updateUserProfile(userProfile)
            .then(() => {
              console.log("user profile updated done");
              navigate(location?.state ? location?.state : "/");
            })
            .catch((err) => {
              console.log(err);
            });
        })
        .catch((err) => {
          console.log(err);
        });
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
        <h1 className="text-3xl font-semibold mb-2">Create Account</h1>
        <p className="text-gray-500 mb-6">Register with ZapShift</p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(handleRegistration)}
          className="flex flex-col gap-4"
        >
          {/* NAME */}
          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              {...register("name", { required: true })}
              placeholder="Your Name"
              className="w-full mt-1 border border-gray-300 rounded-md p-3"
            />
            {errors.name?.type === "required" && (
              <p className="text-red-400">Name is Required!!</p>
            )}
          </div>
          {/* Photo field */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Add Photo
            </label>

            <input
              type="file"
              {...register("photo", { required: true })}
              className="w-full border border-gray-300 rounded-md p-2 file-input file:border-none file:bg-gray-100 file:px-4"
            />

            {errors.photo && (
              <p className="text-red-500 text-sm mt-1">Photo is required!</p>
            )}
          </div>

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
          </div>

          <button
            type="submit"
            className="bg-[#CAEB66] btn hover:bg-[#CAEB66] text-black font-medium py-3 rounded-md"
          >
            Register
          </button>
        </form>

        <p className="mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" state={location?.state} className="text-green-600">
            Login
          </Link>
        </p>

        {/* GOOGLE REGISTER */}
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
        <img
          src={authImage}
          alt="Authentication Illustration"
          className="w-3/4"
        />
      </div>
    </div>
  );
};

export default Register;
