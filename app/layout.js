import "./globals.css";

export const metadata = {
  title: "Estudios Pirata | Salas de ensayo y alquiler de equipos en Sants",
  description:
    "Salas de ensayo y alquiler de equipos musicales y audiovisuales en Sants, Barcelona.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
