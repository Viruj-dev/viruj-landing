import { SiAppstore, SiGoogleplay } from "react-icons/si";

const stores = [
  { name: "App Store", Icon: SiAppstore, className: "apple-store-logo" },
  { name: "Google Play", Icon: SiGoogleplay, className: "google-play-logo" },
];

export default function AppStoreBadges() {
  return (
    <ul className="app-store-badges" aria-label="Mobile app availability" role="list">
      {stores.map(({ name, Icon, className }) => (
        <li key={name}>
          <span className={`app-store-logo ${className}`}>
            <Icon size={20} aria-hidden="true" />
          </span>
          <span className="app-store-label">
            <strong>{name}</strong>
            <span>Coming soon</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
