import { useState, useEffect } from "react";
import { obtenerTasasDeCambio } from "../services/api.js";

const formatoUSD = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const formatoEUR = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

export default function TipoCambio({ valorTotalCLP }) {
  const [tasas, setTasas] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    setCargando(true);
    setError(null);

    obtenerTasasDeCambio("CLP")
      .then((data) => {
        if (activo) setTasas(data);
      })
      .catch((err) => {
        if (activo) setError(err.message);
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  return (
    <div className="card shadow-sm p-3 mb-4 card-tipo-cambio">
      <h6 className="mb-2">
        Valor total del inventario
      </h6>

      {cargando && <p className="text-muted mb-0">Consultando tipo de cambio...</p>}

      {error && (
        <p className="text-danger mb-0">
          No se pudo obtener el tipo de cambio ({error}). Intenta más tarde.
        </p>
      )}

      {tasas && !cargando && !error && (
        <div className="d-flex gap-4">
          <span>USD: {formatoUSD.format(valorTotalCLP * tasas.USD)}</span>
          <span>EUR: {formatoEUR.format(valorTotalCLP * tasas.EUR)}</span>
        </div>
      )}
    </div>
  );
}
