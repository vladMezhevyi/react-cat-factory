import { httpClient } from "../../http-client";
import type { Cat } from "./cats.model";

export async function fetchRandomCat() {
  return httpClient.get<Cat>("/cat?json=true");
}
