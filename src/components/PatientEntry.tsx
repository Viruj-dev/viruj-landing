import Link from "next/link";
import { destinations } from "@/data/destinations";

export default function PatientEntry() {
  return (
    <div className="patient-entry">
      <a href={destinations.webApp} className="action action-primary patient-entry-phone">
        Find a doctor
      </a>
      <Link href="/find-care" className="action action-primary patient-entry-desktop">
        Find a doctor on your phone
      </Link>
    </div>
  );
}
