import {useRef} from 'react';
function useFocus(){
    const inputRef=useRef();
    function focus(){
        inputRef.current.focus()
    }
    return {inputRef,focus};
}
export default useFocus;