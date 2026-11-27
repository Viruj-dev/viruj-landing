export default function AppStoreBadges() {
  return (
    <ul className="app-store-badges" aria-label="Mobile app availability" role="list">
      {["App Store", "Google Play"].map((store) => (
        <li key={store}>
          <span>{store}</span>
          <span>Coming soon</span>
        </li>
      ))}
    </ul>
  );
}
