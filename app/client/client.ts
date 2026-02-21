import { client } from "app/client/gen/client.gen";

client.setConfig({
	baseURL: "https://spacescanner.murraygrov.es/api/",
});

export default client;
