const Button = ({ text, icon, isOutline, type = "button" }) => {
  return (
    <button type={type}>
      {icon}
      {text}
    </button>
  );
};

export default Button;