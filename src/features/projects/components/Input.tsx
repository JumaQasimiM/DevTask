import type { InputProps } from "../types";

export const Input = ({
  type,
  value,
  name,
  placeholder,
  id,
  style = "",
  label,
  lableStyle = "",

  onChange,
}: InputProps) => {
  return (
    <div
      className={`flex flex-col gap-2 ${name === "title" ? "md:col-span-2" : ""}`}
    >
      <label htmlFor="title" className={lableStyle}>
        {label}
      </label>
      <input
        type={type}
        name={name}
        id={id}
        value={value}
        placeholder={placeholder}
        className={style}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};
