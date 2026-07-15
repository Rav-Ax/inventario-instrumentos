export default function BuscadorInstrumentos({ busqueda, onBuscar }) {
  return (
    <div className="input-group mb-4">
      <input
        className="form-control"
        placeholder="Buscar por nombre, marca o código."
        value={busqueda}
        onChange={(e) => onBuscar(e.target.value)}
      />
      {busqueda && (
        <button className="btn btn-outline-secondary" type="button" onClick={() => onBuscar("")}>
        </button>
      )}
    </div>
  );
}