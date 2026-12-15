import { FiShoppingCart } from "react-icons/fi";
import ComidaPromo from "../../assets/img/comida-promocional.png";

function Menu() {
  return (
    <div>
      <header className="p-5 px-10 bg-red flex items-center justify-between">
        <h1 className="text-3xl font-display text-offwhite">
          Raízes do Nordeste
        </h1>

        <FiShoppingCart className="text-offwhite text-3xl cursor-pointer" />
      </header>

      <main className="p-5 font-mont flex flex-col gap-7">
        <select name="unit" id="unit" className="outline-0 text-xl w-fit">
            <option value="barra" className="pl-0 ml-0">Raízes Do Nordeste Barra</option>
            <option value="Centro">Raízes Do Nordeste Centro</option>
            <option value="baixada">Raízes Do Nordeste Baixada</option>
        </select>

        <div>
            <h2>Olá, Cliente!</h2>
            <p>Pronto para fazer o pedido?</p>
        </div>

        <div>
            <p className="font-bold text-xl">Promoções</p>

            <img src={ComidaPromo} alt="banner promoção" className="rounded-2xl mt-8"></img>
        </div>
      </main>
    </div>
  );
}

export default Menu;
