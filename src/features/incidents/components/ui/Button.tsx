import {
  disabledClasses,
  enabledPrimary,
  enabledSecondary,
} from "../../classes/ButtonClasses.ts";

type Variant = "primary" | "secondary";

type ButtonProps = {
  name: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant: Variant;
};

const Button = ({
  name,
  onClick,
  type = "button",
  disabled,
  variant,
}: ButtonProps) => {
  const classes = disabled
    ? disabledClasses
    : variant === "primary"
      ? enabledPrimary
      : enabledSecondary;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {name}
    </button>
  );
};

export default Button;
