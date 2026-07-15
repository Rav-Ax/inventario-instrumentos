import { useState, useEffect } from "react";

const CATEGORIAS_DISPONIBLES = [
  "Cuerdas",
  "Percusión",
  "Viento",
  "Eléctricos",
  "Acústicos",
  "Teclado",
];

const FORM_VACIO = {
  codigo: "",
  nombre: "",
  marca: "",
  precio: "",
  stock: "",
  disponible: true,
  categorias: [],
  proveedor: { nombre: "", ciudad: "" },
};

export default function InstrumentoForm({ instrumentoEditando, instrumentos, onGuardar, onCancelar }) {
  const [form, setForm] = useState(FORM_VACIO);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (instrumentoEditando) {
      setForm(instrumentoEditando);
    } else {
      setForm(FORM_VACIO);
    }
    setErrores({});
  }, [instrumentoEditando]);

  function manejarCambio(e) {
    const { name, value, type, checked } = e.target;

    if (name === "proveedorNombre" || name === "proveedorCiudad") {
      setForm((prev) => ({
        ...prev,
        proveedor: {
          ...prev.proveedor,
          [name === "proveedorNombre" ? "nombre" : "ciudad"]: value,
        },
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function manejarCategoria(categoria) {
    setForm((prev) => {
      const yaEsta = prev.categorias.includes(categoria);
      return {
        ...prev,
        categorias: yaEsta
          ? prev.categorias.filter((c) => c !== categoria)
          : [...prev.categorias, categoria],
      };
    });
  }

  function validar() {
    const nuevosErrores = {};

    if (!form.codigo.trim()) nuevosErrores.codigo = "El código es obligatorio.";
    else {
      const codigoRepetido = instrumentos.some(
        (i) => i.codigo.toLowerCase() === form.codigo.trim().toLowerCase() && i.id !== form.id
      );
      if (codigoRepetido) nuevosErrores.codigo = "Ya existe un instrumento con ese código.";
    }

    if (!form.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio.";
    if (!form.marca.trim()) nuevosErrores.marca = "La marca es obligatoria.";

    const precioNum = Number(form.precio);
    if (!form.precio || isNaN(precioNum) || precioNum <= 0) {
      nuevosErrores.precio = "El precio debe ser un número mayor a 0.";
    }

    const stockNum = Number(form.stock);
    if (form.stock === "" || isNaN(stockNum) || stockNum < 0) {
      nuevosErrores.stock = "El stock debe ser un número igual o mayor a 0.";
    }

    if (form.categorias.length === 0) {
      nuevosErrores.categorias = "Selecciona al menos una categoría.";
    }

    if (!form.proveedor.nombre.trim()) nuevosErrores.proveedorNombre = "Falta el nombre del proveedor.";
    if (!form.proveedor.ciudad.trim()) nuevosErrores.proveedorCiudad = "Falta la ciudad del proveedor.";

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  function manejarSubmit(e) {
    e.preventDefault();
    if (!validar()) return;

    const instrumentoFinal = {
      ...form,
      id: form.id ?? Date.now(),
      precio: Number(form.precio),
      stock: Number(form.stock),
    };

    onGuardar(instrumentoFinal);
    setForm(FORM_VACIO);
  }

  return (
    <form className="card shadow-sm p-4 mb-4 form-instrumento" onSubmit={manejarSubmit}>
      <h5 className="mb-3">
        {form.id ? "Editar instrumento" : "Nuevo instrumento"}
      </h5>

      <div className="row g-3">
        <div className="col-md-3">
          <label className="form-label">Código</label>
          <input
            className={`form-control ${errores.codigo ? "is-invalid" : ""}`}
            name="codigo"
            value={form.codigo}
            onChange={manejarCambio}
          />
          {errores.codigo && <div className="invalid-feedback">{errores.codigo}</div>}
        </div>

        <div className="col-md-4">
          <label className="form-label">Nombre</label>
          <input
            className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
            name="nombre"
            value={form.nombre}
            onChange={manejarCambio}
          />
          {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
        </div>

        <div className="col-md-5">
          <label className="form-label">Marca</label>
          <input
            className={`form-control ${errores.marca ? "is-invalid" : ""}`}
            name="marca"
            value={form.marca}
            onChange={manejarCambio}
          />
          {errores.marca && <div className="invalid-feedback">{errores.marca}</div>}
        </div>

        <div className="col-md-4">
          <label className="form-label">Precio (CLP)</label>
          <input
            className={`form-control ${errores.precio ? "is-invalid" : ""}`}
            name="precio"
            type="number"
            value={form.precio}
            onChange={manejarCambio}
          />
          {errores.precio && <div className="invalid-feedback">{errores.precio}</div>}
        </div>

        <div className="col-md-4">
          <label className="form-label">Stock</label>
          <input
            className={`form-control ${errores.stock ? "is-invalid" : ""}`}
            name="stock"
            type="number"
            value={form.stock}
            onChange={manejarCambio}
          />
          {errores.stock && <div className="invalid-feedback">{errores.stock}</div>}
        </div>

        <div className="col-md-4 d-flex align-items-end">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              name="disponible"
              id="disponible"
              checked={form.disponible}
              onChange={manejarCambio}
            />
            <label className="form-check-label" htmlFor="disponible">
              Disponible
            </label>
          </div>
        </div>

        <div className="col-12">
          <label className="form-label d-block">Categorías</label>
          {CATEGORIAS_DISPONIBLES.map((categoria) => (
            <div className="form-check form-check-inline" key={categoria}>
              <input
                className="form-check-input"
                type="checkbox"
                id={`pepe-${categoria}`}
                checked={form.categorias.includes(categoria)}
                onChange={() => manejarCategoria(categoria)}
              />
              <label className="form-check-label" htmlFor={`pepe-${categoria}`}>
                {categoria}
              </label>
            </div>
          ))}
          {errores.categorias && (
            <div className="text-danger small mt-1">{errores.categorias}</div>
          )}
        </div>

        <div className="col-md-6">
          <label className="form-label">Proveedor - Nombre</label>
          <input
            className={`form-control ${errores.proveedorNombre ? "is-invalid" : ""}`}
            name="proveedorNombre"
            value={form.proveedor.nombre}
            onChange={manejarCambio}
          />
          {errores.proveedorNombre && (
            <div className="invalid-feedback">{errores.proveedorNombre}</div>
          )}
        </div>

        <div className="col-md-6">
          <label className="form-label">Proveedor - Ciudad</label>
          <input
            className={`form-control ${errores.proveedorCiudad ? "is-invalid" : ""}`}
            name="proveedorCiudad"
            value={form.proveedor.ciudad}
            onChange={manejarCambio}
          />
          {errores.proveedorCiudad && (
            <div className="invalid-feedback">{errores.proveedorCiudad}</div>
          )}
        </div>
      </div>

      <div className="d-flex gap-2 mt-4">
        <button type="submit" className="btn btn-tienda">
          <i className='bi bi-plus-circle me-2'></i>
          {form.id ? "Guardar cambios" : "Agregar instrumento"}
        </button>
        {form.id && (
          <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
