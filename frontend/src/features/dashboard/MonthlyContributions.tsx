import type { MonthlyContribution } from "../../api/types";
import { Loading } from "../../components/Loading";

const monthFormat = new Intl.DateTimeFormat("en-IE", {
  month: "short", year: "numeric", timeZone: "UTC",
});
const amountFormat = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });

export function MonthlyContributions({ months, loading, failed }: {
  months: MonthlyContribution[];
  loading: boolean;
  failed: boolean;
}) {
  return (
    <section className="panel monthly-contributions">
      <h2 id="monthly-contributions-title">Monthly contributions</h2>
      <p className="muted">Cash deposits made in EUR.</p>
      {loading && <Loading label="Loading monthly contributions…" />}
      {failed && <p className="error" role="status">Monthly contributions could not be loaded.</p>}
      {!loading && !failed && months.length === 0 && (
        <p className="muted">No EUR cash deposits have been imported yet.</p>
      )}
      {months.length > 0 && (
        <div
          className="monthly-contributions-scroll"
          role="region"
          aria-labelledby="monthly-contributions-title"
          tabIndex={0}
        >
          <table aria-labelledby="monthly-contributions-title">
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col">New EUR added</th>
              </tr>
            </thead>
            <tbody>
              {months.map((month) => (
                <tr key={month.month}>
                  <th scope="row">
                    <time dateTime={month.month.slice(0, 7)}>
                      {monthFormat.format(new Date(month.month))}
                    </time>
                  </th>
                  <td><strong>{amountFormat.format(Number(month.deposits_eur))}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
