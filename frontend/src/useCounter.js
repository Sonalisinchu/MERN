//coustom hook->js function start with use
//reusable piece of state
//sharing logic between components
import { useState } from 'react'
const useCounter=()=>{
const [count,setCount]=useState(0);
const increment=()=>{
    return setCount(count+1);
}
const decrement=()=>{
    return setCount(count-1);
}
const reset=()=>{
    return setCount(0);
}
return {count,
    increment,
    decrement,
    reset}
} 
    export default useCounter