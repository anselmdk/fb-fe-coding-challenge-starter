type ActionButtonProps = {
  onClick: () => void;
  name?: string;
};

export const ActionButton = ({
  onClick,
  name = "New Incident",
}: ActionButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-8 w-full rounded-md bg-danskebank-accent px-3 text-sm font-semibold text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-danskebank-accent/30 sm:ml-auto sm:w-auto"
    >
      {name}
    </button>
  );
};

export default ActionButton;
