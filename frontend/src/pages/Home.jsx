import { Link } from "react-router-dom"

const Home = () => {
  return (
    <ul>
      <br/>

        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/service">Service</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/state">State Example</Link></li>
        <li><Link to="/effect">Effect Example</Link></li>
        <li><Link to="/form">Form Example</Link></li>
        <li><Link to="/user">User Example</Link></li>
      </ul>
   
  )
}

export default Home