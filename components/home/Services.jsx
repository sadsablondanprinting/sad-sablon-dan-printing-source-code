"use client";

import { use } from "react";

import { PrintingServicesContext } from "@/contexts/home/printing-services/Context";
import { ScreenPrintingServicesContext } from "@/contexts/home/screen-printing-services/Context";
import { LocalStorageServicesViewContext } from "@/contexts/home/local-storage/Context";

import UseGetPrintingServices from "@/hooks/home/printing-services/UseGetPrintingServices";
import UseGetScreenPrintingServices from "@/hooks/home/screen-printing-services/UseGetScreenPrintingServices";

import ItemListServices from "@/components/home/ItemListServices";

const Services = ({ children }) => {
  const { printingServices } = use(PrintingServicesContext);
  const { screenPrintingServices } = use(ScreenPrintingServicesContext);
  const { localStorageServicesView } = use(LocalStorageServicesViewContext);

  UseGetPrintingServices();
  UseGetScreenPrintingServices();

  return (
    <section id="services" className="py-8 bg-white">
      <div className="md:container mx-auto p-8">
        <h3 className="mb-15 text-3xl font-bold text-center">Layanan Kami</h3>

        <div className="mb-15">
          <ItemListServices
            name="Jasa Cetak"
            item_list={printingServices}
            category="cetak"
            view={localStorageServicesView.printing_services_view}
            local_storage_services="printing_services"
            local_storage_services_view="printing_services_view"
          />
        </div>

        <div className="mb-15">
          <ItemListServices
            name="Jasa Sablon"
            item_list={screenPrintingServices}
            category="sablon"
            view={localStorageServicesView.screen_printing_services_view}
            local_storage_services="screen_printing_services"
            local_storage_services_view="screen_printing_services_view"
          />
        </div>

        {children}
      </div>
    </section>
  );
};

export default Services;
