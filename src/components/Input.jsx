import React from 'react'

function Input({
  label,
  superScript = "",
  id,
  required,
  margin = 4,
  value = "",
  type = "text",
  placeholder = " ",
  onChange,
  ...props
}) {
  return (
    <div className={`relative w-full mb-${margin}`}>
      <input
        type={type}
        id={id}
        required={required}
        onChange={onChange}
        placeholder={placeholder}
        className="peer w-full  px-4 pt-3 pb-2 border-[2px] border-[#CBCBCB] rounded-md focus:border-[#6C25FF] focus:ring-1 focus:ring-purple-500 outline-none"
        {...props}
      />

      {label ?
        <label htmlFor={id} className="after-element text-base  absolute left-4  bg-[#F7F8F9] bottom-9  text-[#6C25FF] peer-placeholder-shown:text-sm transition-all">
          {label}<sup className='text-[#DD4A3D]'>{superScript}</sup>
        </label>
        : null}
    </div>
  );
}

export default Input;

