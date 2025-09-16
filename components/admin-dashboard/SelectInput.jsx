const SelectInput = ({ id, name, value, onHandleChange }) => (
  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 place-items-baseline">
    <label className="sm:col-span-4 text-gray-600 font-medium" htmlFor={id}>
      {name}
    </label>

    <select
      className="sm:col-span-8 rounded p-1 w-full cursor-pointer border-2 border-gray-400 hover:border-gray-600 active:border-gray-800 focus:outline-1 focus:outline-gray-600"
      id={id}
      value={value}
      onChange={onHandleChange}
    >
      <option value={false}>Tidak Tersedia</option>
      <option value={true}>Tersedia</option>
    </select>
  </div>
);

export default SelectInput;
