import { useNavigate } from "react-router-dom";
import { MainWrapper } from "@asset_pro/ui"; // or your correct import path
import { getBillingSidebarItems } from "../layout/sidebarItems";
import logo from "../assets/icons/logowhite.svg";
import DashboardPage from "../pages";
import AssetsPage from "../pages/AssetsPage";
import InvoicesPage from "../pages/InvoicePage";
import CustomersPage from "../pages/CustomerPage";
import LeadsPage from "../pages/LeadsPage";
import VendorsPage from "../pages/Vendors Page";
import TransactionsPage from "../pages/TransactionPage.tsx";
import TicketsPage from "../pages/TicketsPage/index.tsx";

export const protectedRoutes = () => {
  const navigate = useNavigate();

  return [
    {
      path: "/",
      element: (
        <MainWrapper
          sidebarItems={getBillingSidebarItems(navigate)}
          logo={logo}
        />
      ),
      children: [
        { path: "/", element: <DashboardPage /> },
        {
          path: "/assets",
          element: <AssetsPage />,
        },
        {
          path: "/invoices",
          element: <InvoicesPage />,
        },
        {
          path: "/customer",
          element: <CustomersPage />,
        },
        {
          path: "/leads",
          element: <LeadsPage />,
        },
        {
          path: "/bills",
          element: <TransactionsPage />,
        },

        {
          path: "/vendors",
          element: <VendorsPage />,
        },

        {
          path: "/tickets",
          element: <TicketsPage />,
        },
      ],
    },
  ];
};
