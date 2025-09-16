"use client";

import { use, Fragment } from "react";

import {
  InitialModalTextContext,
  PostScreenPrintingServiceModalContext,
  PostScreenPrintingServiceModalTextContext,
  UsePostScreenPrintingServiceContext,
} from "@/contexts/admin/screen-printing-services/Context";

import TextInput from "@/components/admin-dashboard/TextInput";
import ImageInput from "@/components/admin-dashboard/ImageInput";
import TextAreaInput from "@/components/admin-dashboard/TextAreaInput";
import SelectInput from "@/components/admin-dashboard/SelectInput";
import Minus from "@/components/svg/Minus";
import Plus from "@/components/svg/Plus";

const PostScreenPrintingServiceModal = () => {
  const { initialModalText } = use(InitialModalTextContext);
  const { postScreenPrintingServiceModal, setPostScreenPrintingServiceModal } =
    use(PostScreenPrintingServiceModalContext);
  const {
    postScreenPrintingServiceModalText,
    setPostScreenPrintingServiceModalText,
  } = use(PostScreenPrintingServiceModalTextContext);
  const { setUsePostScreenPrintingService } = use(
    UsePostScreenPrintingServiceContext
  );

  const handleText = (event) => {
    setPostScreenPrintingServiceModalText((previousData) => ({
      ...previousData,
      [event.target.id]: event.target.value,
    }));
  };

  const handleFile = ({ event, index }) => {
    setPostScreenPrintingServiceModalText((previousData) => ({
      ...previousData,
      images: previousData.images.map((data, i) =>
        i === index
          ? {
              ...data,
              file: event.target.files[0],
              title: event.target.files[0]?.name,
            }
          : data
      ),
    }));
  };

  return (
    <div
      className={`${
        !postScreenPrintingServiceModal
          ? "hidden"
          : "fixed inset-0 z-2 max-h-screen py-17 flex flex-wrap place-content-center place-items-center bg-white/50"
      }`}
    >
      <form
        className="space-y-16 rounded-lg w-full max-w-180 max-h-full overflow-y-auto bg-gray-200 p-5 sm:p-10"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <h2 className="text-2xl text-center font-medium">
          Tambah Data Jasa Sablon
        </h2>

        <div className="space-y-10">
          <TextInput
            id="name"
            name="Nama Jasa Sablon"
            value={postScreenPrintingServiceModalText.name}
            onHandleChange={handleText}
            disabled={false}
          />

          <div className="space-y-3">
            {postScreenPrintingServiceModalText.images.map((_, index) => (
              <Fragment key={index}>
                <ImageInput
                  id={`post-image-${index}`}
                  name={`Gambar Jasa Sablon (${index + 1})`}
                  onHandleChange={handleFile}
                  index={index}
                />
              </Fragment>
            ))}

            <div className="sm:pl-1 grid grid-cols-1 sm:grid-cols-12">
              <div className="hidden sm:block sm:col-span-4"></div>

              <div className="sm:col-span-8 grid xs:grid-flow-col rounded w-full cursor-pointer border-2 border-gray-400">
                <button
                  className="px-2 py-1 cursor-pointer rounded sm:rounded-r-none bg-orange-300 hover:bg-orange-500 hover:text-white active:bg-orange-700 active:text-white focus:outline-2 focus:outline-orange-700 group"
                  type="button"
                  onClick={() => {
                    const images = [
                      ...postScreenPrintingServiceModalText.images,
                    ];

                    images.length > 1 && images.pop();

                    setPostScreenPrintingServiceModalText((previousData) => ({
                      ...previousData,
                      images: images,
                    }));
                  }}
                >
                  <div className="flex flex-wrap place-items-center gap-3">
                    <Minus
                      size={30}
                      className="rounded-full p-1 bg-gray-200 group-hover:bg-gray-400 group-active:bg-gray-600 text-black group-hover:text-white group-active:text-white"
                    />
                    <span>Gambar Jasa Sablon</span>
                  </div>
                </button>

                <button
                  className="px-2 py-1 cursor-pointer rounded sm:rounded-l-none bg-green-300 hover:bg-green-500 hover:text-white active:bg-green-700 active:text-white focus:outline-2 focus:outline-green-700 group"
                  type="button"
                  onClick={() => {
                    const images = [
                      ...postScreenPrintingServiceModalText.images,
                      ...initialModalText.images,
                    ];

                    setPostScreenPrintingServiceModalText((previousData) => ({
                      ...previousData,
                      images: images,
                    }));
                  }}
                >
                  <div className="flex flex-wrap place-items-center gap-3">
                    <Plus
                      size={30}
                      className="rounded-full p-1 bg-gray-200 group-hover:bg-gray-400 group-active:bg-gray-600 text-black group-hover:text-white group-active:text-white"
                    />
                    <span>Gambar Jasa Sablon</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <TextAreaInput
            id="description"
            name="Deskripsi Jasa Sablon"
            value={postScreenPrintingServiceModalText.description}
            onHandleChange={handleText}
            disabled={false}
          />

          <TextInput
            id="price"
            name="Harga Jasa Sablon"
            value={postScreenPrintingServiceModalText.price}
            onHandleChange={handleText}
            disabled={false}
          />

          <SelectInput
            id="availability"
            name="Ketersediaan Jasa Sablon"
            value={postScreenPrintingServiceModalText.availability}
            onHandleChange={handleText}
          />
        </div>

        <div className="flex flex-wrap place-content-between gap-8">
          <button
            className="px-6 py-1 rounded cursor-pointer bg-blue-500 text-white hover:bg-blue-700 active:bg-blue-900 focus:outline-2 focus:outline-blue-900"
            type="button"
            onClick={() => setUsePostScreenPrintingService(true)}
          >
            Tambah Data
          </button>

          <button
            className="px-6 py-1 rounded cursor-pointer bg-gray-500 text-white hover:bg-gray-700 active:bg-gray-900 focus:outline-2 focus:outline-gray-900"
            type="button"
            onClick={() => setPostScreenPrintingServiceModal(false)}
          >
            Keluar
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostScreenPrintingServiceModal;
