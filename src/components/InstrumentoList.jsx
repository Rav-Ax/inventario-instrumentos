import InstrumentoCard from "./InstrumentoCard.jsx";

export default function InstrumentoList({ instrumentos, onEditar, onSolicitarEliminar }) {
  if (instrumentos.length === 0) {
    return (
      <div className="alert alert-info mt-3">
        No hay instrumentos registrados todavía. Agrega el primero con el formulario de arriba.
      </div>
    );
  }

  return (
    <div className="row g-3 mt-1">
      {instrumentos.map((instrumento) => (
        <InstrumentoCard
          key={instrumento.id}
          instrumento={instrumento}
          onEditar={onEditar}
          onSolicitarEliminar={onSolicitarEliminar}
        />
      ))}
    </div>
  );
}
