import React, { useState } from "react";
import "./index.css";

function App() {
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    edad: "",
    email: "",
  });

  const [continuar, setContinuar] = useState(false);
  const [modal, setModal] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Datos enviados:", form);
    setModal(true);
  }

  function handleContinuar() {
    if (form.nombre.trim() !== "" && form.apellido.trim() !== "") {
      setContinuar(true);
    } else {
      alert("Completa los campos antes de continuar");
    }
  }
  function cerrarModal() {
    setModal(false);
    setForm({
      nombre: "",
      apellido: "",
      edad: "",
      email: "",
    });
    setContinuar(false);
  }

  return (
    <div className="contenedor">
      <h1>Registro</h1>

      {!continuar ? (
        <form onSubmit={(e) => e.preventDefault()}>
          <label>Nombre</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            placeholder="Coloque su nombre"
            onChange={handleChange}
            required
          />

          <label>Apellido</label>
          <input
            type="text"
            name="apellido"
            value={form.apellido}
            placeholder="Coloque su Apellido"
            onChange={handleChange}
            required
          />

          <button type="button" onClick={handleContinuar}>
            Continuar
          </button>
        </form>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>Edad</label>
          <input
            type="number"
            name="edad"
            max={100}
            min={10}
            value={form.edad}
            placeholder="Coloque su edad"
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="perez@mail.com"
            onChange={handleChange}
            required
          />

          <button type="submit">Enviar</button>
        </form>
      )}

      {modal && (
        <div className="modal">
          <div className="modal-content">
            <h2>Gracias por registrarte!</h2>
            <h3>Sus datos se guardaron correctamente:</h3>
            <ul>
              <li>
                {" "}
                Nombre Completo:
                <br />
                {form.nombre} {form.apellido}
              </li>
              <li></li>
              <li>
                Edad: <br /> {form.edad}
              </li>
              <li>
                Email: <br />
                {form.email}
              </li>
            </ul>
            <button className="close" onClick={cerrarModal}>
              Salir
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
