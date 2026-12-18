import { useRef, useState } from "react";
import { Link } from "react-router";

export default function RefPage() {
  const inputUsername = useRef<HTMLInputElement>(null);
  const inputPassword = useRef<HTMLInputElement>(null);
  const [username, setUsername] = useState<string>('');
  const [userPassword, setPassword] = useState<string>('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault(); // Untuk menghindari refresh halaman saat form disubmit
    console.log(">>>");
    console.log(inputUsername?.current?.value);
    console.log(inputPassword?.current?.value);
    const user = inputUsername?.current?.value?? ''
    const userPass = inputPassword?.current?.value || 'belum di input'
  
    setUsername(user)
    setPassword(userPass)
  }

  return (
    <>
      <h1 className="text-2xl ml-5 mt-5">Welcome, {username}</h1>
      <h2 className="text-2xl ml-5 mb-5">password anda {userPassword}</h2>

      <form onSubmit={handleSubmit} className="ml-5">
        <input
          ref={inputUsername}
          type="text"
          placeholder="username"
          className="input"
        />
        <input
          ref={inputPassword}
          type="password"
          placeholder="password"
          className="input"
        />

        <button type="submit" className="btn ml-2 bg-green-500 hover:bg-red-600 hover:text-white">
          Submit
        </button>
      </form>

      <div>
          <Link to="/" className="flex justify-center m-5">
            <button className="btn bg-orange-500 hover:bg-yellow-300 hover:text-black">
            Home Page
          </button>
          </Link>
        </div>
    </>
  );
}
