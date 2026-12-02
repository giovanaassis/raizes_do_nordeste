function Units() {
  return (
    <div>
      <h2 className="font-semibold text-2xl mb-10">Escolha a unidade desejada:</h2>

      <div className="flex flex-col gap-7">
        {/* UNIT CARD */}
        <div className="border border-gray-500 rounded-2xl p-3">
          <h3 className="text-xl">Raízes do Nordeste Barra</h3>
          <p>Avenida das Américas, n° 4600 - Barra da Tijuca - RJ</p>
          <p className="text-red mt-4">Fechado</p>
        </div>

        <div className="border border-gray-500 rounded-2xl p-3">
          <h3 className="text-xl">Raízes do Nordeste Centro</h3>
          <p>Rua do Ouvidor, n° 115 - Centro, Rio de Janeiro - RJ</p>
          <p className="text-green-700 mt-4">Aberto</p>
        </div>

        <div className="border border-gray-500 rounded-2xl p-3">
          <h3 className="text-xl">Raízes do Nordeste Baixada</h3>
          <p>Avenidade Brigadeiro Lima e Silva, n° 1250 - Duque de Caxias - RJ</p>
          <p className="text-green-700 mt-4">Aberto</p>
        </div>
      </div>
    </div>
  );
}

export default Units;
