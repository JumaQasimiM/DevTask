import type { InputProps } from "../types";

export const Input = ({
  type,
  value,
  name,
  placeholder,
  id,
  style = "",
  onChange,
}: InputProps) => {
  return (
    <input
      type={type}
      name={name}
      id={id}
      value={value}
      placeholder={placeholder}
      className={style}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
