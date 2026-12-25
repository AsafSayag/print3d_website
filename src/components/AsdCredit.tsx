import styles from "./AsdCredit.module.css";

type Props = {
  /** Shown to asdigital.online as utm_source, so visits can be traced to this site. */
  site: string;
  /** "light" footer shows the colour mark; "dark" footer shows the white mark. */
  tone?: "light" | "dark";
  lang?: "he" | "en";
};

/** "Built by" credit for AS Digital, centred as the footer's last line. */
export function AsdCredit({ site, tone = "dark", lang = "he" }: Props) {
  const href = `https://asdigital.online/?utm_source=${site}&utm_medium=referral&utm_campaign=builder_credit`;
  const he = lang === "he";
  return (
    <div className={styles.row}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.credit}
      >
        <span>{he ? "נבנה על ידי" : "Built by"}</span>
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static mark, no optimisation needed */}
        <img
          src={tone === "light" ? "/asd/as-mark.png" : "/asd/as-mark-white.png"}
          alt=""
          width={44}
          height={26}
          loading="lazy"
          decoding="async"
          className={styles.mark}
        />
        <span className={styles.name} dir="ltr">
          Asaf Sayag
        </span>
        {/* Read out, not shown: the accessible name starts with the visible text (WCAG 2.5.3). */}
        <span className="sr-only">
          {he ? ", AS Digital (נפתח בחלון חדש)" : ", AS Digital (opens in a new tab)"}
        </span>
      </a>
    </div>
  );
}
