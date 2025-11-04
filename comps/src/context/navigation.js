import { createContext, useEffect, useState } from "react";

const NavigationContext = createContext();

function  NavigationProvider({ children }) {
    const [currPath, setCurrPath] = useState(window.location.pathname);

    // to prevent browser from completely refreshing js state, we navigate users to new pages using window.history.pushState()
    // browser naturally doesn't refresh state when user hits back btn on pages navigated TO using pushState
    // set up listener for popState event to figure out where the user is going back to
    useEffect(() => {
        const handler = () => {
            setCurrPath(window.location.pathname);
        };

        window.addEventListener('popstate', handler);

        return () => window.removeEventListener('popstate', handler)
    }, []);

    // update currPath when the address bar changes
    const navigate = (to) => {
        history.pushState({}, '', to);
        setCurrPath(to);
    };

    return <NavigationContext.Provider value={{ currPath, navigate }}>
        {children}
    </NavigationContext.Provider>
};

export { NavigationProvider };
export default NavigationContext;