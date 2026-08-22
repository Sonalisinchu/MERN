import useCounter from "../useCounter"
const Service = () => {
  const{count,increment,decrement,reset}=useCounter();
  return (
    <div>
      <h2>custom hook</h2>
      <h3>Count:{count}</h3>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
      {/* <ul>
        <li>Web Development</li>
        <li>App Development</li>
        <li>UI/UX Design</li>
      </ul> */}
    </div>
  )
}

export default Service