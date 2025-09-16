const InputData = ({ id, name, type, value, onHandleInput }) => (
  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 place-content-between place-items-center">
    <label className="sm:col-span-3 w-full text-lg" htmlFor={id}>
      {name}
    </label>

    <input
      className="sm:col-span-9 rounded px-1 w-full bg-white text-lg"
      id={id}
      type={type}
      value={value}
      onChange={onHandleInput}
    />
  </div>
);

export default InputData;
