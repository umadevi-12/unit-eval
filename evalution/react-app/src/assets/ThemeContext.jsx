import React , {createContext,useContext}from "react";

const ThemeContext = createContext();

export const ThemeProvider  = ({children}) =>{
    const [theme,settheme] =  useLocalStroage('theme','light');

    const toggleTheme = () =>{
        settheme(prev =>(prev === 'light' ? 'dark' : 'light'))
    };

    return(
        <ThemeContext.Provider value = {{theme,toggleTheme}}>
            <div className="{theme}">{children}</div>
        </ThemeContext.Provider>
    );
};
export const useTheme = () =>{
    useContext(ThemeContext);
}