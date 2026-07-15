const formatoCLP = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
});

export default function InstrumentoCard({ instrumento, onEditar, onSolicitarEliminar }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100 shadow-sm card-instrumento">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title mb-0">{instrumento.nombre}</h5>
            <span
              className={`badge ${instrumento.disponible ? "bg-success" : "bg-secondary"}`}
            >
              {instrumento.disponible ? "Disponible" : "Sin stock"}
            </span>
          </div>

          <p className="text-muted small mb-1">
            {instrumento.codigo} · {instrumento.marca}
          </p>

          <p className="fs-5 fw-bold text-tienda mb-2">
            {formatoCLP.format(instrumento.precio)}
          </p>

          <p className="mb-2">
            Stock: {instrumento.stock}
          </p>

          {instrumento.disponible && instrumento.stock > 0 && instrumento.stock < 3 && (
            <div className="alert alert-warning py-1 px-2 small mb-2">
              Stock bajo: quedan {instrumento.stock} unidades
            </div>
          )}

          <div className="mb-2">
            {instrumento.categorias.map((pepe) => (
              <span key={pepe} className="badge bg-light text-dark border me-1">
                {pepe}
              </span>
            ))}
          </div>

          <p className="text-muted small mb-3">
            {instrumento.proveedor.nombre} — {instrumento.proveedor.ciudad}
          </p>

          <div className="mt-auto d-flex gap-2">
            <button
              className="btn btn-sm btn-outline-primary flex-fill"
              onClick={() => onEditar(instrumento)}
            >
              <i className="bi bi-pencil-square me-1"></i>
              Editar
            </button>
            <button
              className="btn btn-sm btn-outline-danger flex-fill"
              onClick={() => onSolicitarEliminar(instrumento)}
            >
              <i className="bi bi-trash me-1"></i>
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
