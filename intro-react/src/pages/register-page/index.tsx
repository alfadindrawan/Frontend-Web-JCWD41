import { Link } from "react-router";
import style from './register.module.css'

export default function RegisterPage() {
  return (
    <>
        <div id={style.first}>
            <h1>Register Page</h1>
            <h2>Purwadhika</h2>
        </div>

      <Link to="/">Home Page</Link>
    </>
  );
}
