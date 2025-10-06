import { Redirect } from "expo-router";
import { useAppContext } from "./context/ContextProvider";

export default function Index() {

  const {user} = useAppContext();

  return (
    user && user?.loggedIn ? <Redirect href={'/(quiz)/quiz'}></Redirect> 
    : <Redirect href={'/(auth)/login'}></Redirect>
  );

}
