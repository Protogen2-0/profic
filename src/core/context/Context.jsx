import {createContext, useState} from "react";

const Context = createContext({});

const ContextProvider = ({ children }) => {
    const [wallet, setWallet] = useState("");
    const Login = async () =>{
        const data = await window.ethereum.request({method: "eth_requestAccounts"});
        const info = data[0]
        setWallet(info)
        console.log(info)
    }

    const logout = async ()=> {
        await setWallet("")
        console.log(wallet)
    }


    const values = {
        wallet,
        Login,
        logout

    };
    return <Context.Provider value={values}>{children}</Context.Provider>;

}

export { ContextProvider, Context };