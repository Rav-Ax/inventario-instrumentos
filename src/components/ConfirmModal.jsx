export default function ConfirmModal({ visible, mensaje, onConfirmar, onCancelar }) {
  if (!visible) return null;

  return (
    <div className="modal-backdrop-custom">
      <div className="card shadow modal-card-custom">
        <div className="card-body">
          <h5 className="card-title">
            Confirmar acción
          </h5>
          <p className="card-text">{mensaje}</p>
          <div className="d-flex justify-content-end gap-2">
            <button className="btn btn-outline-secondary" onClick={onCancelar}>
              Cancelar
            </button>
            <button className="btn btn-danger" onClick={onConfirmar}>
              Sí, eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
