import PrintingServicesContextProvider from "@/contexts/home/printing-services/ContextProvider";
import ScreenPrintingServicesContextProvider from "@/contexts/home/screen-printing-services/ContextProvider";
import ShoppingCartContextProvider from "@/contexts/shopping-cart/ContextProvider";

import Header from "@/components/header-and-footer/Header";
import ShoppingCartNavbar from "@/components/header-and-footer/ShoppingCartNavbar";
import ShoppingCart from "@/components/shopping-cart/ShoppingCart";
import Footer from "@/components/header-and-footer/Footer";

const Page = async () => {
  return (
    <PrintingServicesContextProvider>
      <ScreenPrintingServicesContextProvider>
        <ShoppingCartContextProvider>
          <div className="min-h-screen">
            <Header>
              <ShoppingCartNavbar />
            </Header>

            <div className="pt-37 lg:pt-18 pb-17">
              <ShoppingCart />
            </div>

            <div className="w-full fixed bottom-0">
              <Footer />
            </div>
          </div>
        </ShoppingCartContextProvider>
      </ScreenPrintingServicesContextProvider>
    </PrintingServicesContextProvider>
  );
};

export default Page;
