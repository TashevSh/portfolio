import styles from "./header.module.css";

const arrow = "M12 3v12m-5-5 5 5 5-5";

export function DownloadIcon() {
  return (
    <svg
      className={styles.downloadIcon}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="20" stroke="none" />
      <path d="M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4" />
      <svg width="24" height="18" overflow="hidden">
        <g className={styles.arrows}>
          <path d={arrow} />
          <path d={arrow} transform="translate(0 -18)" />
        </g>
      </svg>
    </svg>
  );
}
