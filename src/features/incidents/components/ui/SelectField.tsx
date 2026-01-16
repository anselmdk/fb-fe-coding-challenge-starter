import { inputBase } from "../../classes/SelectFieldClasses.ts";
import { labelBase, errorBase } from "../../classes/CommonClasses.ts";

type SelectFieldProps<T extends string> = {
  id: string;
  label: string;
  value: T;
  onChange: (next: T) => void;
  onBlur?: () => void;
  options: ReadonlyArray<{ value: T; label: string }>;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
};

const SelectField = <T extends string>({
  id,
  label,
  value,
  onChange,
  onBlur,
  options,
  error,
  disabled,
  required,
}: SelectFieldProps<T>) => {
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = errorId || undefined;

  return (
    <div>
      <label className={labelBase} htmlFor={id}>
        {label}
        {required ? (
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <select
        id={id}
        className={inputBase}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        disabled={disabled}
        required={required}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      {error ? (
        <div id={errorId} className={errorBase}>
          {error}
        </div>
      ) : null}
    </div>
  );
};

export default SelectField;
