import React from "react";
import useAuth from "../../Hooks/useAuth";
import Loading from "../Shared/Loader/Loading";

const Rider = () => {
  const { loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading></Loading>
      </div>
    );
  }
  return <div>rider</div>;
};

export default Rider;
