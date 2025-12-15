import { createBrowserRouter } from "react-router";
import RootLayout from "../LayOuts/RootLayout";
import Home from "../Pages/Home/Home/Home";
import Coverage from "../Pages/Coverage/Coverage";
import Error from "../Components/Error/Error";
import AuthLaout from "../LayOuts/AuthLaout";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import PrivateRouts from "./PrivateRouts";
import Rider from "../Pages/Rider/Rider";
import ChangePassword from "../Pages/Auth/ChangePassword/ChangePassword";
import SendPercel from "../Pages/SendPercel/SendPercel";
import DashboardLayout from "../LayOuts/DashboardLayout";
import MyParcels from "../Pages/Dashboard/MyParcels/MyParcels";
import Payment from "../Pages/Dashboard/Payment/Payment";
import PaymentSuccess from "../Pages/Dashboard/Payment/PaymentSuccess";
import PaymentCancelled from "../Pages/Dashboard/Payment/PaymentCancelled";
import PaymentHistory from "../Pages/Dashboard/PaymentHistory/PaymentHistory";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/coverage",
        element: (
          <PrivateRouts>
            <Coverage></Coverage>,
          </PrivateRouts>
        ),
        loader: () => fetch("/serviceCenter.json"),
      },
      {
        path: "/rider",
        element: (
          <PrivateRouts>
            <Rider></Rider>
          </PrivateRouts>
        ),
      },
      {
        path: "/sendPercel",
        element: (
          <PrivateRouts>
            <SendPercel></SendPercel>
          </PrivateRouts>
        ),
        loader: () => fetch("/serviceCenter.json"),
      },
      {
        path: "*",
        element: <Error></Error>,
      },
    ],
  },
  {
    path: "/",
    Component: AuthLaout,
    children: [
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/forgetPassword",
        element: <ChangePassword></ChangePassword>,
      },
    ],
  },
  {
    path: "/dashboard",
    element: 
      <PrivateRouts>
        <DashboardLayout></DashboardLayout>
      </PrivateRouts>,
      children: [
        {
            path: '/dashboard/my-parcels',
            element: <MyParcels></MyParcels>
        },
        {
          path: '/dashboard/payment-history',
          Component: PaymentHistory
        },
        {
          path: '/dashboard/payment/:parcelId',
          Component: Payment,
        },
        {
          path: 'payment-success',
          Component: PaymentSuccess
        },
        {
          path: 'payment-cancelled',
          Component: PaymentCancelled
        }
      ]
  },
]);
