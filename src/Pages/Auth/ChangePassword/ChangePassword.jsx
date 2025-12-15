import React from "react";
import useAuth from "../../../Hooks/useAuth";
import Loading from "../../Shared/Loader/Loading";
import authImage from '../../../assets/authImage.png'
import { Link } from "react-router";
import { useForm } from "react-hook-form";

const ChangePassword = () => {
  const { user, resetPassword, loading } = useAuth();
  const {register, handleSubmit} = useForm();
  const handleResetPassword = (data) => {
    // console.log(data);
    resetPassword(data.email)
    .then(() => {
      console.log('password reset successfully');
    })
    .catch((err) => {
      console.log(err);
    })
  }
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
       
      <p className="text-gray-500 mb-6 text-3xl">Forget Paasword!!</p>

      {/* FORM */}
      <form onSubmit={handleSubmit(handleResetPassword)}
        className="flex flex-col gap-4"
      >
        {/* EMAIL */}
        <div>
          <label className="text-sm text-gray-600">Email</label>
          <input
            type="email"
            {...register('email')}
            defaultValue={user?.email}
            placeholder="Email"
            className="w-full mt-1 border border-gray-300 rounded-md p-3"
          />
           
        </div>

        {/* PASSWORD */}

        <button
          type="submit"
          className="bg-[#CAEB66] btn hover:bg-[#CAEB66] text-black font-medium py-3 rounded-md"
        >
          Forget Password
        </button>
      </form>

      <p className="mt-4 text-sm">
        Don’t have any account?{" "}
        <Link to="/register" state={location?.state} className="text-green-600">
          Register
        </Link>
      </p>

      
    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="hidden md:flex items-center justify-center bg-green-50">
      <img src={authImage} alt="Auth" className="w-3/4" />
    </div>
  </div>
  );
};

export default ChangePassword;
