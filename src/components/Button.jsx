
const Button = ({text, variant="primary", onClick}) => {
  let className = "font-bold py-2 px-4 w-fit cursor-pointer ";
    if (variant === "primary") {
        className += "bg-blue-500 text-white  rounded";
    } else if (variant === "secondary") { 
        className += "bg-yellow-500 text-white rounded";
    }
  return <button className={className} onClick={onClick} type="button">{text}</button>
};

export default Button;
