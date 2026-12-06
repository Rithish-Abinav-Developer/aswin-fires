import styles from "./DataTable.module.css";

/** Styled table on desktop; each row becomes a stacked card on mobile. */
export default function DataTable({ columns, rows, caption }) {
  return (
    <div className={styles.wrap} data-aos="fade-up">
      <table className={styles.table}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" data-label={columns[i]}>
                    <span className={styles.idx}>{String(r + 1).padStart(2, "0")}</span>
                    {cell}
                  </th>
                ) : (
                  <td key={i} data-label={columns[i]}>
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
