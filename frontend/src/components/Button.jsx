const Button = ({ children, type = "button", disabled, loading, className = "", ...props }) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors ${
        loading ? 'cursor-wait' : ''
      } ${className}`}
      {...props}
    >
      {loading ? 'در حال پردازش...' : children}
    </button>
  );
};

export default Button;