import Image from "next/image";

import React from "react";

const Hero = ({ children }) => (
  <section id="hero" className="py-8 bg-gray-100">
    <div className="container mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-8 order-2 lg:order-1 grid place-content-between place-items-start">
        <h2 className="mb-8 font-bold text-4xl">Terima Jasa Cetak & Sablon</h2>

        <p className="mb-12 text-lg text-justify w-full lg:w-3/4">
          Kami menyediakan layanan cetak dan sablon berkualitas untuk berbagai
          kebutuhan, baik untuk keperluan pribadi, komunitas, maupun perusahaan.
          Dengan dukungan peralatan modern dan teknologi terkini, kami siap
          membantu Anda mewujudkan desain yang Anda impikan menjadi karya nyata.
          Setiap hasil cetakan kami dikerjakan dengan presisi tinggi, warna yang
          tajam, dan daya tahan maksimal, memastikan kualitas terbaik di setiap
          detailnya.
        </p>

        {children}
      </div>

      <div className="lg:col-span-4 order-1 lg:order-2">
        <Image
          className="w-auto h-auto"
          src="/images/hero-image.jpeg"
          alt="Hero Image"
          width={350}
          height={350}
          priority={true}
        />
      </div>
    </div>
  </section>
);

export default Hero;
