import * as React from "react";
import { inputBase } from "../../classes/TextFieldClasses.ts";
import { labelBase, errorBase } from "../../classes/CommonClasses.ts";

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
};

const TextField = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      id,
      label,
      value,
      onChange,
      onBlur,
      placeholder,
      error,
      disabled,
      required,
    },
    ref,
  ) => {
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

        <input
          id={id}
          ref={ref}
          className={inputBase}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          disabled={disabled}
          required={required}
        />

        {error ? (
          <div id={errorId} className={errorBase}>
            {error}
          </div>
        ) : null}
      </div>
    );
  },
);

TextField.displayName = "TextField";

export default TextField;
