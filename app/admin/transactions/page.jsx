import Link from "next/link";

import TransactionsContextProvider from "@/contexts/admin/transactions/ContextProvider";

import Header from "@/components/header-and-footer/Header";
import SignOutButton from "@/components/header-and-footer/SignOutButton";
import SidebarContainer from "@/components/admin-dashboard/SidebarContainer";
import Sidebar from "@/components/admin-dashboard/Sidebar";
import Main from "@/components/admin-dashboard/Main";
import Transactions from "@/components/admin-dashboard/transactions/Transactions";
import Footer from "@/components/header-and-footer/Footer";

const Page = async () => (
  <TransactionsContextProvider>
    <div className="min-h-screen">
      <Header>
        <Link href="/">Beranda</Link>

        <SignOutButton />
      </Header>

      <div className="pt-37 lg:pt-18">
        <div className="grid grid-cols-1 xl:grid-cols-12">
          <SidebarContainer>
            <Sidebar />
          </SidebarContainer>

          <Main>
            <Transactions />
          </Main>
        </div>
      </div>

      <Footer />
    </div>
  </TransactionsContextProvider>
);

export default Page;
