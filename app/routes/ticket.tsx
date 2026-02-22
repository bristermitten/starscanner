import { Link, useSearchParams } from "react-router";
import type { Journey } from "~/client/gen";

export default function Ticket() {
  const [searchParams] = useSearchParams();

  const journey: Journey = JSON.parse(searchParams.get("journey")!);

  return (
    <div className="h-full flex flex-col mb-50">
      <div className="flex-1"></div>
      <div className="flex-1 mt-30 border border-white rounded-xl p-5 bg-black/10 backdrop-blur-sm w-2/3 mx-auto">
        <h1 className="text-3xl mb-5">
          You're going to {journey.destination_planet}!
        </h1>
        <table className="w-full ml-3">
          <tr>
            <td>Departure year</td>
            <td className="align-end">2026</td>
          </tr>
          <tr>
            <td>Arrival year</td>
            <td>
              {(2026 + journey.time_taken).toLocaleString("en", {
                maximumFractionDigits: 0,
              })}
            </td>
          </tr>
          <tr>
            <td>Airline</td>
            <td>{journey.airline}</td>
          </tr>
          <tr>
            <td>Ship type</td>
            <td>{journey.transport}</td>
          </tr>
          <tr>
            <td>Survival probabilty (estimate)</td>
            <td>
              {(100 * journey.survival).toLocaleString("en", {
                maximumFractionDigits: 0,
              })}
              %
            </td>
          </tr>
          <tr>
            <td>&nbsp;</td>
          </tr>
          <tr>
            <td>Total charged to card</td>
            <td>
              ₰
              {journey.final_cost.toLocaleString("en", {
                maximumFractionDigits: 0,
              })}
            </td>
          </tr>
          <tr>
            <td>Booking reference</td>
            <td>978020137962</td>
          </tr>
        </table>
        <img
          alt="barcode"
          src="/barcode.svg"
          className="invert mt-15 mx-auto"
        />{" "}
        <Link
          to={`/planet/${journey.destination_planet}`}
          className="block border border-gray-400 rounded-xl py-1 px-3 bg-indigo-600 font-bold my-10  w-fit  mx-auto hover:bg-indigo-700"
        >
          <span>Find out more about your destination</span>
        </Link>
      </div>
      <div className="flex-1"></div>
    </div>
  );
}
