const ImageInput = ({ id, name, onHandleChange, index }) => (
  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 place-items-baseline">
    <label className="sm:col-span-4 text-gray-600 font-medium" htmlFor={id}>
      {name}
    </label>

    <input
      className="sm:col-span-8 rounded w-full cursor-pointer border-2 border-gray-400 hover:border-gray-600 active:border-gray-800 focus:outline-1 focus:outline-gray-600 file:border-r-2 file:border-gray-400 file:p-1 file:cursor-pointer hover:file:bg-gray-500 hover:file:text-white"
      id={id}
      type="file"
      onChange={(event) =>
        onHandleChange({
          event,
          index,
        })
      }
    />
  </div>
);

export default ImageInput;
