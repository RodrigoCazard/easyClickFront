import { mockFetch } from "../../mocks/mockApi";

// MODO DEMO: con USE_MOCKS = true la app NO se conecta a ningún backend,
// todas las llamadas devuelven datos hardcodeados de src/mocks/.
// Para volver a usar la API real, poner USE_MOCKS = false.
const USE_MOCKS = true;

export const globalFetch = async (ENDPOINT, METHOD, TOKEN, BODY) => {
      if (USE_MOCKS) {
            return mockFetch(ENDPOINT, METHOD, BODY);
      }

      const url = import.meta.env.VITE_APP_API_URL_DEV;
      try {
            const options = {
                  method: METHOD,
                  headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${TOKEN}`,
                  },
                  credentials: "include",
            };

            if (METHOD.toUpperCase() !== "GET" && BODY) {
                  options.body = JSON.stringify(BODY);
            }

            const response = await fetch(url + ENDPOINT, options);

            const data = await response.json();

            return data;
      } catch (error) {
            console.error(error);

            throw error;
      }
};
