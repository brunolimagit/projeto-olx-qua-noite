import HeaderLogado from "../components/HeaderLogado";
import SectionAddAnuncio from "../components/SectionAddAnuncio";
import CardsLogado from "../components/CardsLogado";
import Footer from "../components/Footer";
import Drawer from "../components/Drawer";
import Modal from "../components/Modal";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function MeusAnunciosPage() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [openModalDelete, setOpenModalDelete] = useState(false);

  return (
    <div>
      <HeaderLogado />
      <SectionAddAnuncio setOpenDrawer={setOpenDrawer} />
      <CardsLogado setOpenModalDelete={setOpenModalDelete} />
      <Footer />

      <Drawer open={openDrawer} setOpen={setOpenDrawer}>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-5 mt-3 lg:pb-12"
        >
          <div>
            <label className="font-medium">Titulo do Anúncio</label>
            <input
              type="text"
              required
              className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-gray-800 shadow-sm rounded-lg"
            />
          </div>
          <div>
            <label className="font-medium">Preço</label>
            <input
              type="number"
              required
              className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-gray-800 shadow-sm rounded-lg"
            />
          </div>

          <div>
            <label className="font-medium">Descrição Curta</label>
            <input
              type="text"
              required
              className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-gray-800 shadow-sm rounded-lg"
            />
          </div>

          <div>
            <label className="font-medium">Descrição Completa</label>
            <textarea
              required
              className="w-full mt-2 h-36 px-3 py-2 resize-none appearance-none bg-transparent outline-none border focus:border-gray-800 shadow-sm rounded-lg"
            ></textarea>
          </div>

          <div>
            <label className="font-medium">Link da imagem</label>
            <input
              type="text"
              required
              className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-gray-800 shadow-sm rounded-lg"
            />
          </div>
          <div className="flex gap-2">
            <button className="w-full px-4 py-2 text-white font-medium bg-gray-800 hover:bg-gray-700 active:bg-gray-900 rounded-lg duration-150">
              Anúnciar
            </button>
            <Link
              to="/meus-anuncios"
              className="w-full px-4 py-2 text-black text-center border border-gray-800 font-medium  active:bg-gray-900 rounded-lg duration-150"
            >
              sair
            </Link>
          </div>
        </form>
      </Drawer>
      <Modal open={openModalDelete} setOpen={setOpenModalDelete} />
    </div>
  );
}
