// provides type safety/inference
import type { Route } from "./+types/planet";
import type { Planet, PlanetQuery } from "~/types";
import { PlanetPage } from "../welcome/planetPage";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Planet Details" },
		{ name: "description", content: "Explore planet information." },
	];
}

// Send a POST request to create a new user, which takes a `User` object
// as the parameter and returns a void promise (since we won't be using the result)
export async function getPlanet(planetQuery: PlanetQuery): Promise<Planet[]> {
  // Since this request will send JSON data in the body,
  // we need to set the `Content-Type` header to `application/json`
  const headers: Headers = new Headers()
  headers.set('Content-Type', 'application/json')
  // We also need to set the `Accept` header to `application/json`
  // to tell the server that we expect JSON in response
  headers.set('Accept', 'application/json')

  const request: RequestInfo = new Request('/users', {
    // We need to set the `method` to `POST` and assign the headers
    method: 'POST',
    headers: headers,
    // Convert the user object to JSON and pass it as the body
    body: JSON.stringify(planetQuery)
  })

  // Send the request and print the response
    return fetch(request)
        .then(res => {
            console.log("got response:", res); return res.json();
        })
        .then(res => { return res as Planet[] });
}

export async function loader({ params }: Route.LoaderArgs): Promise<Planet> {
    const response = await fetch("https://spacescanner.murraygrov.es/api/earth");
	console.log(response)
	const result = (await response.json()) as Planet;
	return result;
}

export default function Component({
	loaderData,
}: Route.ComponentProps) {
	return <PlanetPage planet={loaderData} />;
}
