import { Link } from "react-router";
import "./App.css";
// import Button from './components/Button';

function HomePage() {
  return (
    <>
      {/* <h1 style={{ backgroundColor: 'red', color: 'white', fontSize: '32px' }}>
        Home Page
      </h1>
      <Link to='/login' className='first'>
        Login
      </Link>
      <Link to='/register'>Register</Link>
      <Button text='Submit' backgroundColor='red' /> */}

      <h1 className="text-amber-50 text-2xl sm:text-yellow-500 md:text-red-500">
        Hello
      </h1>
      <h2 className="bg-blue-200 pl-5 pt-5 pr-5 pb-10 m-10">Alfad</h2>

      {/* Grid */}
      <div className="grid grid-cols-5 grid-rows-3 gap-5 md:grid-cols-3 lg:grid-cols-5 ">
        <div className="bg-[#009990] col-span-2">1</div>
        <div className="bg-[#E1FFBB]">2</div>
        <div className="bg-[#009990]">3</div>
        <div className="bg-[#E1FFBB]">4</div>
        <div className="bg-[#009990]">5</div>
        <div className="bg-[#E1FFBB]">6</div>
      </div>

      <div className="carousel rounded-box">
        <div className="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp"
            alt="Burger"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp"
            alt="Burger"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp"
            alt="Burger"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp"
            alt="Burger"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1550258987-190a2d41a8ba.webp"
            alt="Burger"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1559181567-c3190ca9959b.webp"
            alt="Burger"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1601004890684-d8cbf643f5f2.webp"
            alt="Burger"
          />
        </div>
      </div>

<div className="flex justify-center">
      <div className="aura">
        <div className="card bg-base-100">
          <div className="card-body">
            <p>Alfad sih aura</p>
          </div>
        </div>
      </div>

</div>

      <div className="flex justify-center">
        <button className="bg-red-500 hover:bg-blue-800 btn w-64 rounded-full text-yellow-300">Button</button>
      </div>

    </>
  );
}

export default HomePage;
