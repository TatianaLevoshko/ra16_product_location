export default function IconSwitch({ icon, onSwitch }) {
  return (
    <i className="material-icons icon-switch" onClick={onSwitch} role="button" aria-label="switch layout">
      {icon}
    </i>
  );
}
