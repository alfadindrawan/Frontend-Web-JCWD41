import { Link } from "react-router";
import style from './App.module.css'

function HomePage() {
  return (
    <>
      <h1 className={`${style.first} ${style.second}`}>Home Page</h1>
      <Link to='/register'>Register Page</Link>
      <Link to='/login'>Login Page</Link>
    </>
  );
}

export default HomePage;