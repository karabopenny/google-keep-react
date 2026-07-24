const SideButton = ({ text, icon }) => {
  return (
    <div className="side-button">
      <span className="material-icons-outlined">
        {icon}
      </span>

      <span>{text}</span>
    </div>
  );
};

export default SideButton;