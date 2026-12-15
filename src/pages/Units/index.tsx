import { Link } from "react-router-dom";

function Units() {
  return (
    <div>
      <h2 className="font-semibold text-2xl mb-10 md:text-center">
        Escolha a unidade desejada:
      </h2>

      <div className="flex flex-col gap-7 md:items-center w-full">
        {/* UNITS CARDS */}
        <label
          htmlFor="barra"
          className="border border-gray-500 rounded-2xl p-3 cursor-pointer w-full md:w-125"
        >
          <input type="radio" name="unit" id="barra" className="peer sr-only" />
          <div className="rounded-full absolute justify-self-end border border-gray-500 w-5 h-5 peer-checked:border-black peer-checked:border-5"></div>

          <h3 className="text-xl">Raízes do Nordeste Barra</h3>
          <p>Avenida das Américas, n° 4600 - Barra da Tijuca - RJ</p>
          <p className="text-red mt-4">Fechado</p>
        </label>

        <label htmlFor="centro" className="border border-gray-500 rounded-2xl p-3 cursor-pointer md:w-125">
          <input type="radio" name="unit" id="centro" className="peer sr-only" />
          <div className="rounded-full absolute justify-self-end border border-gray-500 w-5 h-5 peer-checked:border-black peer-checked:border-5"></div>

          <h3 className="text-xl">Raízes do Nordeste Centro</h3>
          <p>Rua do Ouvidor, n° 115 - Centro, Rio de Janeiro - RJ</p>
          <p className="text-green-700 mt-4">Aberto</p>
        </label>

        <label htmlFor="baixada" className="border border-gray-500 rounded-2xl p-3 cursor-pointer md:w-125">
          <input type="radio" name="unit" id="baixada" className="peer sr-only" />
          <div className="rounded-full absolute justify-self-end border border-gray-500 w-5 h-5 peer-checked:border-black peer-checked:border-5"></div>

          <h3 className="text-xl">Raízes do Nordeste Baixada</h3>
          <p>
            Avenidade Brigadeiro Lima e Silva, n° 1250 - Duque de Caxias - RJ
          </p>
          <p className="text-green-700 mt-4">Aberto</p>
        </label>

        <Link to={"/menu"} className="m-auto">
            <button className="btn-primary">
              CONFIRMAR
            </button>
        </Link>
      </div>
    </div>
  );
}

export default Units;
