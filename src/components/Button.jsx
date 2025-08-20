function Button({
    children,
    type = "button",
    bgColor = "bg-[#6C25FF]",
    textColor = "text-white",
    margin = "m-",
    handleclick,
    ...props
}) {
    return (
        <button type={type} onClick={handleclick} className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${margin}  w-full `} {...props}>
            {children}
        </button>
    )
}

export default Button