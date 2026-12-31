import type { MonthlyContribution } from "../../api/types";
import { Loading } from "../../components/Loading";
import { tone } from "../../lib/format";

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
      <p className="muted">Net added is your imported deposits minus withdrawals.</p>
      {loading && <Loading label="Loading monthly contributions…" />}
      {failed && <p className="error" role="status">Monthly contributions could not be loaded.</p>}
      {!loading && !failed && months.length === 0 && (
        <p className="muted">No deposits or withdrawals have been imported yet.</p>
      )}
      {months.length > 0 && (
        <>
          {months.some((month) => month.missing_fx_count > 0) && (
            <p className="muted">Partial months exclude transactions without an EUR value.</p>
          )}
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
                  <th scope="col">Deposited</th>
                  <th scope="col">Withdrawn</th>
                  <th scope="col">Net added</th>
                </tr>
              </thead>
              <tbody>
                {months.map((month) => {
                  const net = Number(month.net_eur);
                  return (
                    <tr key={month.month}>
                      <th scope="row">
                        <time dateTime={month.month.slice(0, 7)}>
                          {monthFormat.format(new Date(month.month))}
                        </time>
                        {month.missing_fx_count > 0 && <small className="muted">Partial</small>}
                      </th>
                      <td>{amountFormat.format(Number(month.deposits_eur))}</td>
                      <td>{amountFormat.format(Number(month.withdrawals_eur))}</td>
                      <td className={tone(net)}><strong>{amountFormat.format(net)}</strong></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
