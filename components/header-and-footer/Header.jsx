import { Plaster, Alegreya } from "next/font/google";

const plaster = Plaster({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const alegreya = Alegreya({
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});

const Header = async ({ children }) => {
  return (
    <header className="bg-gray-200 fixed z-2 top-0 shadow-lg w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-18 gap-y-12 mx-auto p-4 lg:px-30 place-content-center md:place-content-between place-items-center">
        <h1 className="flex flex-wrap place-items-end gap-2 text-xl font-bold">
          <span className={`text-4xl ${plaster.className}`}>SAD</span>
          <span className={`text-2xl ${alegreya.className}`}>
            Sablon & Printing
          </span>
        </h1>

        <nav
          className={`flex flex-wrap gap-x-12 gap-y-6 place-content-between text-xl ${alegreya.className}`}
        >
          {children}
        </nav>
      </div>
    </header>
  );
};

export default Header;
