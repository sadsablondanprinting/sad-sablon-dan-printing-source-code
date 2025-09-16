"use client";

const ViewServicesButton = () => (
  <button
    className="rounded px-6 py-1 text-white font-medium cursor-pointer bg-gray-500 hover:bg-gray-700 active:bg-gray-900 focus:outline-2 focus:outline-gray-900"
    type="button"
    onClick={() =>
      document.querySelector("#services").scrollIntoView({
        block: "start",
        behavior: "smooth",
      })
    }
  >
    Lihat Layanan
  </button>
);

export default ViewServicesButton;
