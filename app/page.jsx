import PrintingServicesContextProvider from "@/contexts/home/printing-services/ContextProvider";
import ScreenPrintingServicesContextProvider from "@/contexts/home/screen-printing-services/ContextProvider";
import ServiceDetailModalContextProvider from "@/contexts/home/service-detail-modal/ContextProvider";
import LocalStorageContextProvider from "@/contexts/home/local-storage/ContextProvider";

import Header from "@/components/header-and-footer/Header";
import ShoppingCartNavbar from "@/components/header-and-footer/ShoppingCartNavbar";
import Carousel from "@/components/home/Carousel";
import Hero from "@/components/home/Hero";
import ViewServicesButton from "@/components/home/ViewServicesButton";
import Services from "@/components/home/Services";
import Footer from "@/components/header-and-footer/Footer";

const Page = () => (
  <PrintingServicesContextProvider>
    <ScreenPrintingServicesContextProvider>
      <ServiceDetailModalContextProvider>
        <LocalStorageContextProvider>
          <div className="min-h-screen">
            <Header>
              <ShoppingCartNavbar />
            </Header>

            <div className="bg-gray-100 pt-37 lg:pt-18">
              <div className="bg-gray-100 px-8 pt-16">
                <Carousel />
              </div>

              <Hero>
                <ViewServicesButton />
              </Hero>

              <Services>{/* <SendToWhatsAppButton /> */}</Services>
            </div>

            <Footer />
          </div>
        </LocalStorageContextProvider>
      </ServiceDetailModalContextProvider>
    </ScreenPrintingServicesContextProvider>
  </PrintingServicesContextProvider>
);

export default Page;
