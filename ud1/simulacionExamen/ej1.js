const reservas = [
  { cliente: "Ana", noches: 5, precio: 80, estado: "confirmada" },
  { cliente: "Luis", noches: 2, precio: 120, estado: "pendiente" },
  { cliente: "Marta", noches: 7, precio: 65, estado: "confirmada" },
  { cliente: "Pedro", noches: 3, precio: 150, estado: "cancelada" },
  { cliente: "Lucía", noches: 4, precio: 100, estado: "pendiente" },
  { cliente: "Carlos", noches: 6, precio: 90, estado: "confirmada" },
  { cliente: "Elena", noches: 2, precio: 200, estado: "pendiente" },
];

const reservasConfirmadas = reservas.filter(
  (confirmado) => confirmado.estado == "confirmada",
);

console.log("Numero de reservsas confirmadas:", reservasConfirmadas.length);

const importesPendientes = reservas
  .filter((pendiente) => pendiente.estado == "pendiente")
  .reduce((importe, nochePrecio) => {
    return importe + nochePrecio.noches * nochePrecio.precio;
  }, 0);

console.log("Importe total de reservas pendientes:", importesPendientes);

const duranNoche = reservas
  .filter((noche3) => noche3.estado == "confirmada")
  .some((tres) => tres.noches >= 3);

console.log(
  "Todas las reservas confirmadas duran al menos 3 noches:",
  duranNoche,
);

const nuevoArray = reservas
  .filter((confirmao) => confirmao.estado === "confirmada")
  .map((array) => {
    const importeTotal = array.precio * array.noches;
    return { 
        Cliente: array.cliente, 
        Importe: importeTotal
    };
  })
  .sort((a, b) => b.importe - a.importe);
console.log("Ranking de reservas confirmadas: ", nuevoArray);
