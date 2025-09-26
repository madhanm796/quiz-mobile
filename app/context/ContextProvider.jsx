import { createContext, useContext, useState } from "react";


const appContext = createContext();
function ContextProvider ({children}) {

    const [user, setUser] = useState({loggedIn: true, username: 'Madhan M'} || []);
    const [colors] = useState({
        primary:'#02a2ffff',
    })

    return (
        <appContext.Provider value={{user, setUser, colors}}>
            {children}
        </appContext.Provider>
    )

}

export const useAppContext = ()=> useContext(appContext);
export default ContextProvider;
