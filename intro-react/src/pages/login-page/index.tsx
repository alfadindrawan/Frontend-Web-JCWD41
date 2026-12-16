import { Link } from "react-router";


export default function Login() {
  return (
    <>
      <form>
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" />

        <button type="submit">Masuk</button>
      </form>

      <Link to="/">Home Page</Link>
    </>
  );
}
