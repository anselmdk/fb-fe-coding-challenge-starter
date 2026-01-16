import { textareaBase, hintBase } from "../../classes/TextAreaFieldClasses.ts";
import { labelBase, errorBase } from "../../classes/CommonClasses.ts";

type TextAreaFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  helperText?: string;
  error?: string | null;
  disabled?: boolean;
};

const TextAreaField = ({
  id,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  helperText,
  error,
  disabled,
}: TextAreaFieldProps) => {
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label className={labelBase} htmlFor={id}>
        {label}
      </label>

      <textarea
        id={id}
        className={textareaBase}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        disabled={disabled}
      />

      {error ? (
        <div id={errorId} className={errorBase}>
          {error}
        </div>
      ) : helperText ? (
        <div id={helperId} className={hintBase}>
          {helperText}
        </div>
      ) : null}
    </div>
  );
};

export default TextAreaField;
