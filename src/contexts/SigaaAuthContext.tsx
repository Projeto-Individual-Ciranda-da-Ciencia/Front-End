import { createContext, useContext, useState, ReactNode } from "react";

interface SigaaCredentials {
    login: string;
    senha: string;
}

interface SigaaAuthContextData {
    credentials: SigaaCredentials | null;
    setCredentials: (login: string, senha: string) => void;
    clearCredentials: () => void;
}

const SigaaAuthContext = createContext<SigaaAuthContextData>({
    credentials: null,
    setCredentials: () => {},
    clearCredentials: () => {},
});

export function SigaaAuthProvider({ children }: { children: ReactNode }) {
    const [credentials, setCredentialsState] = useState<SigaaCredentials | null>(null);

    function setCredentials(login: string, senha: string) {
        setCredentialsState({ login: login.trim(), senha });
    }

    function clearCredentials() {
        setCredentialsState(null);
    }

    return (
        <SigaaAuthContext.Provider value={{ credentials, setCredentials, clearCredentials }}>
            {children}
        </SigaaAuthContext.Provider>
    );
}

export function useSigaaAuth() {
    return useContext(SigaaAuthContext);
}