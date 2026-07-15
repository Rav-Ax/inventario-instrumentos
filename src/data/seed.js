const seedInstrumentos = [
  {
    id:1,
    codigo:"INS001",
    nombre:"Guitarra Eléctrica",
    marca:"Fender",
    precio:950000,
    stock:8,
    disponible:true,
    categorias:["Cuerdas","Eléctricos"],
    proveedor:{
    nombre:"Music Import",
    ciudad:"Santiago"},
  },
  {
    id: 2,
    codigo: "INS002",
    nombre: "Batería Eléctrica",
    marca: "Roland",
    precio: 780000,
    stock: 3,
    disponible: true,
    categorias: ["Percusión", "Eléctricos"],
    proveedor: { nombre: "Music Import", ciudad: "Santiago" },
  },
  {
    id: 3,
    codigo: "INS003",
    nombre: "Teclado Digital",
    marca: "Casio",
    precio: 210000,
    stock: 0,
    disponible: false,
    categorias: ["Teclado"],
    proveedor: { nombre: "Sonido Total", ciudad: "Calama" },
  },
];

export default seedInstrumentos;
