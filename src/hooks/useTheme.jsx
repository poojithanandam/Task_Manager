import{useContext,createContext,useState} from 'react';
{/*a custom hook should use the "use" prefix but a component that returns JSX should preferably have a component name such as Theme.. */}
const context1=createContext();
function ThemeProvider({children}){
    const[theme,setTheme]=useState("light");
    function ChangeTheme(){
        setTheme(prev=>prev==="light"? "dark": "light");
    }
    return(
        <div>
            <context1.Provider value={{theme,ChangeTheme}}>
                {children}
            </context1.Provider>
        </div>
    )
}
export default ThemeProvider;

{/*custom hook */}
export function useThemee(){
    return useContext(context1);
}