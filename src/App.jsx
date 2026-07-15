import { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import seedInstrumentos from "./data/seed.js";
import Navbar from "./components/Navbar.jsx";
import InstrumentoForm from "./components/InstrumentoForm.jsx";
import InstrumentoList from "./components/InstrumentoList.jsx";
import ConfirmModal from "./components/ConfirmModal.jsx";
import BuscadorInstrumentos from "./components/BuscadorInstrumentos.jsx";
import TipoCambio from "./components/TipoCambio.jsx";
import "./App.css";

export default function App() {
  const [instrumentos, setInstrumentos] = useLocalStorage("instrumentos-tienda", seedInstrumentos);
  const [instrumentoEditando, setInstrumentoEditando] = useState(null);
  const [instrumentoAEliminar, setInstrumentoAEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  function mostrarMensaje(texto) {
    setMensaje(texto);
    setTimeout(() => setMensaje(null), 2500);
  }

  function guardarInstrumento(instrumento) {
    setInstrumentos((prev) => {
      const existe = prev.some((i) => i.id === instrumento.id);
      if (existe) {
        return prev.map((i) => (i.id === instrumento.id ? instrumento : i));
      }
      return [...prev, instrumento];
    });

    mostrarMensaje(
      instrumentoEditando ? "Instrumento actualizado correctamente." : "Instrumento agregado correctamente."
    );
    setInstrumentoEditando(null);
  }

  function confirmarEliminacion() {
    setInstrumentos((prev) => prev.filter((i) => i.id !== instrumentoAEliminar.id));
    mostrarMensaje("Instrumento eliminado.");
    setInstrumentoAEliminar(null);
  }

  const valorTotalInventario = instrumentos.reduce(
    (total, i) => total + i.precio * i.stock,
    0
  );

  const instrumentosFiltrados = instrumentos.filter((i) => {
    const texto = busqueda.toLowerCase();
    return (
      i.nombre.toLowerCase().includes(texto) ||
      i.marca.toLowerCase().includes(texto) ||
      i.codigo.toLowerCase().includes(texto)
    );

  });
  return (
    <>
      <Navbar />
      <div className="container pb-5">
        {mensaje && (
          <div className="alert alert-success alert-flotante" role="alert">
            {mensaje}
          </div>
        )}

        <TipoCambio valorTotalCLP={valorTotalInventario} />

        <InstrumentoForm
          instrumentoEditando={instrumentoEditando}
          instrumentos={instrumentos}
          onGuardar={guardarInstrumento}
          onCancelar={() => setInstrumentoEditando(null)}
        />

        <BuscadorInstrumentos busqueda={busqueda} onBuscar={setBusqueda} />

        <InstrumentoList
          instrumentos={instrumentosFiltrados}
          onEditar={setInstrumentoEditando}
          onSolicitarEliminar={setInstrumentoAEliminar}
        />
      </div>

      <ConfirmModal
        visible={!!instrumentoAEliminar}
        mensaje={`¿Eliminar "${instrumentoAEliminar?.nombre}"?.`}
        onConfirmar={confirmarEliminacion}
        onCancelar={() => setInstrumentoAEliminar(null)}
      />
    </>
  );
}
