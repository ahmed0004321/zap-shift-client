import React from "react";
import { FadeLoader } from "react-spinners";

const Loading = () => {
  return (
    <div style={styles.container}>
      <FadeLoader />
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    width: "100%",
  },
};

export default Loading;
