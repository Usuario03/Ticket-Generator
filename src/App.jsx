import { useState } from "react";
import { Header } from "./components/header";
import { BackgroundDecoration } from "./components/BackgroundDecoration";
import { Form } from "./components/form";

const App = () => {
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [correoUsuario, setCorreoUsuario] = useState("");

  return (
    <main className="min-h-screen flex flex-col items-center justify-start px-4 pt-10 relative overflow-hidden">
      <section>
        {/* Ahora pasamos nombre y correo al Header */}
        <Header
          ticketGenerado={!!nombreUsuario}
          nombreUsuario={nombreUsuario}
          correoUsuario={correoUsuario}
        />

        <BackgroundDecoration />

        {/* Form manda nombre y correo al App */}
        <Form
          onTicketGenerated={(nombre, correo) => {
            setNombreUsuario(nombre);
            setCorreoUsuario(correo);
          }}
        />
      </section>
    </main>
  );
};

export default App;
