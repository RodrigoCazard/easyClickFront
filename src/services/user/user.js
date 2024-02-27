/* {
    "first_name" : "Rodrigo",
    "last_name" : "Cazard",
    "email" :"rodrigocazard@gmail.com",
    "password": "12345678"
} */

<<<<<<< HEAD
// import { fetchRegister } from "../../hooks/useFetch/useFetch";

// export class UsersService {
//   async register(user) {
//     const response = await fetchRegister(user);

//     if (!response) {
//       throw new Error({
//         error: "No se puedo obtener respuesta del servidor",
//       });
//     }

//     return response;
//   }
// }
=======
import {
  fetchUsers
} from "../../hooks/useFetch/useFetch";

export class UsersService {

  async register(user) {

    try {

      const response = await fetchUsers(user);

      if (!response) {

        throw new Error({
          error: "No se puedo obtener respuesta del servidor",
        });

      }

      return response;

    } catch (error) {

      throw error

    }

  }

}
>>>>>>> 763a1876c392fb0cf0acfd4d12bd7f4df040b5a3
