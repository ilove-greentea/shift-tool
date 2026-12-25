import "./FeatureMenu.css";
import FeatureButton from "./FeatureButton";

type Feature = {
  label: string;
  icon: string;
  to: string;
};

type FeatureMenuProps = {
  features: Feature[];
};

function FeatureMenu({ features }: FeatureMenuProps) {
  return (
    <div className="feature-menu">
      {features.map((feature) => (
        <FeatureButton
          key={feature.to}
          label={feature.label}
          icon={feature.icon}
          to={feature.to}
        />
      ))}
    </div>
  );
}

export default FeatureMenu;
