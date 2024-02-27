/* {
    "first_name" : "Rodrigo",
    "last_name" : "Cazard",
    "email" :"rodrigocazard@gmail.com",
    "password": "12345678"
} */

import { fetchUsers } from "../../hooks/useFetch/useFetch";

export class UsersService {
  async register(user) {
    try {
      const response = await fetchUsers("GET", user);

      if (!response) {
        throw new Error({
          error: "No se puedo obtener respuesta del servidor",
        });
      }

      return response;
    } catch (error) {
      throw new Error(error);
    }
  }
}
