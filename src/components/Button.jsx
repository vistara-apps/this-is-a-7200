function Button({ 
  children, 
  onClick, 
  disabled = false, 
  variant = 'primary',
  className = ''
}) {
  const baseClasses = "inline-flex items-center justify-center px-6 py-3 rounded-md font-medium text-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed"
  
  const variants = {
    primary: "bg-accent hover:bg-accent/90 text-white focus:ring-accent/50",
    secondary: "bg-primary hover:bg-primary/80 text-white border border-gray-600 focus:ring-primary/50",
    iconOnly: "p-2 bg-primary hover:bg-primary/80 text-white focus:ring-primary/50"
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button