type LoadingSpinnerProps = {
  label?: string;
};

const LoadingSpinner=({ label = "Loading" }: LoadingSpinnerProps)=> {
  return (
    <div className="flex min-h-[200px] items-center justify-center">
      <div className="flex items-center gap-3">
        <span
          className="inline-block h-5 w-5 animate-spin rounded-full
                     border-2 border-danskebank-primary border-t-transparent"
          aria-hidden="true"
        />
        <span className="text-sm text-slate-600">{label}</span>
      </div>
    </div>
  );
}

export default LoadingSpinner;