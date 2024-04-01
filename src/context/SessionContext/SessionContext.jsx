import { createContext, useState, useContext } from "react";

import { globalFetch } from "../../hooks/useFetch/useFetch.js";


export const SessionContext = createContext();

export const SessionProvider = ({ children }) => {

      const [session, setSession] = useState(null);

      const [needCreateSession, setNeedCreateSession] = useState(true)

      const [needGetSession, setNeedGetSession] = useState(true)

      const createSession = async () => {

            if (!needCreateSession) return "No se necesita crear session"
            const response = globalFetch(`/sessions/createSession`, "POST");

            console.log(response)

            if (response.statusCode === 200 || response.statusCode === 201) {

                  setSession(response.payload);

            }

            return response;

      }

      const getSession = async () => {

            if (!needGetSession) return "No se necesita traer session"

            const response = globalFetch(`/sessions/getSessions`, "GET");

            console.log(response)

            if (response.statusCode === 200 || response.statusCode === 201) {

                  setSession(response.payload);

            }

            return response;

      }

      const deleteSession = async () => {

            const response = globalFetch(`/sessions/deleteSession`, "DELETE");

            console.log(response)

            if (response.statusCode === 200 || response.statusCode === 201) {

                  setSession(null);

            }

            return response

      }



      return (

            <SessionContext.Provider
                  value={{
                        session,
                        setNeedCreateSession,
                        setNeedGetSession,
                        createSession,
                        getSession,
                        deleteSession,
                  }}
            >
                  {children}
            </SessionContext.Provider>

      )


}

