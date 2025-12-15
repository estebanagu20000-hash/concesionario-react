import React from 'react';


const vehiculos = [
  { placa: '12A', marca: 'Mazda', modelo: 2013, color: 'Rojo' },
];

const ListaVehiculos = () => {
  return (
    <section id="vehiculos">
      <h3>Vehículos Disponibles</h3>
      <ul>
        {vehiculos.map(vehiculo => (
          <li key={vehiculo.placa}>{vehiculo.marca} - {vehiculo.modelo} - {vehiculo.color}</li>
        ))}
      </ul>
    </section>
  );
}

export default ListaVehiculos;

