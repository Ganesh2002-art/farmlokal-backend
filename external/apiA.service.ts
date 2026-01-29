import axios from "axios";
import { retryRequest } from "../utils/retry";

export async function fetchApiAData() {
  return retryRequest(() =>
    axios.get("https://dummyjson.com/products", { timeout: 3000 })
  );
}
