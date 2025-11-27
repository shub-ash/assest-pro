// import MainWrapper from "../../../../packages/ui/src/layout";
// import Homepage from "../pages";

// export const protectedRoutes = [
//   {
//     path: "/",
//     element: <MainWrapper />,
//     children: [
//       { path: "/", element: <Homepage /> },

//       { path: "/customers/list", element: <Homepage /> },
//       { path: "/customers/add", element: <Homepage /> },

//       { path: "/bills/create", element: <Homepage /> },
//       { path: "/bills/history", element: <Homepage /> },
//       { path: "/bills/pending", element: <Homepage /> },

//       { path: "/payments/received", element: <Homepage /> },
//       { path: "/payments/refunds", element: <Homepage /> },
//       { path: "/reports/summary", element: <Homepage /> },
//       { path: "/reports/monthly", element: <Homepage /> },

//       { path: "/settings", element: <Homepage /> },
//     ],
//   },
// ];

import React from "react";
import { useNavigate } from "react-router-dom";
import { MainWrapper } from "@asset_pro/ui"; // or your correct import path
import { getBillingSidebarItems } from "../layout/sidebarItems";
import Homepage from "../pages";
import "../../../../packages/ui/src/index.css";

export const protectedRoutes = () => {
  const navigate = useNavigate();

  return [
    {
      path: "/",
      element: (
        <MainWrapper
          title="Billing App"
          sidebarItems={getBillingSidebarItems(navigate)}
        />
      ),
      children: [{ path: "/home", element: <Homepage /> }],
    },
  ];
};
