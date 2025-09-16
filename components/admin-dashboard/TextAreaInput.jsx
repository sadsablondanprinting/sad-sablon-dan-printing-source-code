const TextAreaInput = ({ id, name, value, onHandleChange, disabled }) => (
  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 place-items-baseline">
    <label className="sm:col-span-4 text-gray-600 font-medium" htmlFor={id}>
      {name}
    </label>

    <textarea
      className="sm:col-span-8 rounded p-1 w-full border-2 border-gray-400 hover:border-gray-600 active:border-gray-800 focus:outline-1 focus:outline-gray-600"
      id={id}
      placeholder={name}
      rows={6}
      value={value}
      onChange={onHandleChange}
      disabled={disabled}
    />
  </div>
);

export default TextAreaInput;
