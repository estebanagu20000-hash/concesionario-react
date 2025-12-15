import React from 'react';


const clientes = [
  { id: 1, nombre: 'Carlos Fuentes', documento: '1210', ciudad: 'Bogotá' },
];

const ListaClientes = () => {
  return (
    <section id="clientes">
      <h3>Clientes Registrados</h3>
      <ul>
        {clientes.map(cliente => (
          <li key={cliente.id}>{cliente.nombre} - {cliente.documento} - {cliente.ciudad}</li>
        ))}
      </ul>
    </section>
  );
}

export default ListaClientes;
