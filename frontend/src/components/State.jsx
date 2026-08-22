import { useEffect, useState } from "react"
const State = () => {
    const [count, setCount] = useState(0);
    const [show, setShow] = useState(false);
    useEffect(() => {
        console.log("From useEffect");
    }, [show])
    return (
        <div>
            <h1>USESTATE Example</h1>
            <h3>Count:{count}</h3>
            <button onClick={() => setCount(count + 1)}>increase</button>
            <button onClick={() => setCount(count - 1)}>decrease</button><br />
            <br />
            {show && <h2>This msg is hidden</h2>}
            <button onClick={() => setShow(!show)}>
                {(show && <p>hide</p> || (!show && <p>Show</p>))}</button>
        </div>)
}
export default State;








//1.
// const State=()=>{
//     let count=0;
//     const increase=()=>{
//         count++;
//         console.log(count);}
//     return (
//         <div>
//             <h1>count:{count}</h1>
//             <button onClick={increase}>increase count</button>
//         </div>)}

// export default State;