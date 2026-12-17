import type { SelectProps } from "../types";

const Select = ({
  id,
  type,
  name,
  style = "",
  value,
  label,
  lableStyle = "",
  options,
  onChange,
}: SelectProps) => {
  const isMultiple = type === "multiple";
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={lableStyle}>
        {label}
      </label>
      <select
        id={id}
        name={name}
        className={style}
        multiple={isMultiple}
        value={value}
        onChange={(e) => {
          const selectedValue = isMultiple
            ? Array.from(e.target.selectedOptions, (option) => option.value)
            : e.target.value;

          onChange(selectedValue);
        }}
      >
        {!isMultiple && <option value="">Select an option</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {type === "multiple" ? (
        <p className="text-xs text-gray-500">
          Hold Ctrl (Windows) or Command (Mac) to select multiple members.
        </p>
      ) : (
        ""
      )}
    </div>
  );
};

export default Select;
