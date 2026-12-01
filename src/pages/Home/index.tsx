import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen flex-col text-center font-mont">
      <div className="bg-red w-full h-[40vh]">
        <h1 className="text-5xl font-display text-white mt-30">
          Raízes do Nordeste
        </h1>
      </div>
      <div className="w-full flex-1 mt-10 flex flex-col">
        <h2 className="text-red text-3xl font-semibold">Com Fome?</h2>
        <p>Temos comida fresca e saborosa aqui pra você!</p>
        <Link to={"/units"}>
            <button className="border-2 border-red w-fit p-2 text-red self-center mt-20 text-xl cursor-pointer hover:opacity-75">
              Faça seu pedido agora
            </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
