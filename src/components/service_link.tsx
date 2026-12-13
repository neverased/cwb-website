import Link from "next/link";

import styles from "@/app/(frontend)/subpage.module.css";
import { findService, type ServiceId, servicePath } from "@/lib/services";

import { Arrow } from "./arrow";

export function ServiceLink({
  id,
  anchor = false,
}: {
  id: ServiceId;
  anchor?: boolean;
}) {
  const service = findService(id)!;
  return (
    <Link
      id={anchor ? id : undefined}
      className={styles.catalogLink}
      href={servicePath(id)}
    >
      <span>
        <strong>{service.label}</strong>
        <span>{service.intro}</span>
      </span>
      <Arrow size={23} />
    </Link>
  );
}
