{/*a Custom hook is a JavaScript function that allows us to extract and reuse stateful logic between multiple react components.
    Custom hook must start with use.
    call custom hooks only at the top level of react components. don't call custom hooks inside loops or nested functions.
    custom hooks must be called from React components or other custom hooks not ordinary javaScript functions. */}
    {/*create a hooks folder inside src folder. create useCustom.js,  */}   
import useFocus from './hooks/useFocus';
import {useThemee} from './hooks/useTheme';
import ThemeProvider from './hooks/useTheme'
function CustomHooksExamples(){
    const{inputRef,focus}=useFocus();
    return(
        <div>
            <input type="text" ref={inputRef}/>
            <button onClick={focus}>useFocus</button>
            <ThemeProvider>
                <Theme/>
            </ThemeProvider>
        </div>
    )
}
export default CustomHooksExamples;
function Theme(){
    const{theme,ChangeTheme}=useThemee();
    return(
        <div>
            <p>Current theme: {theme}</p>
            <button onClick={ChangeTheme}>Change Theme</button>
        </div>
    )
}