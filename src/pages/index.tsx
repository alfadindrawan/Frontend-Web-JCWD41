import { Link } from "react-router";
import style from './index.module.css'

export default function About() {
  return (
    <>
        <div className={style.first}>
            <h1>About Me</h1>
            <h2>Alfad Indrawan</h2>
            <h2>From Makassar</h2>
        </div>

      <Link to="/">Home Page</Link>
    </>
  );
}