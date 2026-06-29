import createFetchClient from "openapi-fetch";
import createClient from "openapi-react-query";
import type { paths } from "./lib/v1";

const fetchClient = createFetchClient<paths>({
  baseUrl: "http://localhost:5132/",

});
export const $api = createClient(fetchClient);
