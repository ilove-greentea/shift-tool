import { Link } from "react-router-dom";
import "./FeatureButton.css";

type FeatureButtonProps = {
  label: string;
  icon: string;
  to: string;
};

function FeatureButton({ label, icon, to }: FeatureButtonProps) {
  return (
    <Link to={to} className="feature-button">
      <img src={icon} alt="" />
      <span>{label}</span>
    </Link>
  );
}

export default FeatureButton;
