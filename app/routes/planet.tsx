
// provides type safety/inference
import type { Route } from "./+types/planet";
import type { Planet } from "app/types"

export async function loader({ params }: Route.LoaderArgs): Promise<Planet> {
  const res = { id: 100, name: "EARTH", description: "Friendly planet" };
  return res;
}

export default function Component({
  loaderData,
}: Route.ComponentProps) {
  return (
    <div className="bg-linear-to-br from-blue-900 to-black justify-centre flex items-center ">
      <div className="">
        {/* Header */}
        <div className="">
          <h1 className="text-8xl font-inter">{loaderData.name}</h1>
        </div>

        {/* Content */}
        <div className="">
          <div>
            <p className="">PLANET ID</p>
            <p className="">{loaderData.id}</p>
          </div>

          <div>
            <p className="">DESCRIPTION</p>
            <p className="">{loaderData.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
