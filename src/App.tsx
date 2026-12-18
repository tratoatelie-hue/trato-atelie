import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Inicio } from './screens/Inicio'
import { RegistrarBarro } from './screens/RegistrarBarro'
import { RegistroConfirmado } from './screens/RegistroConfirmado'
import { Extrato } from './screens/Extrato'

// Mapa de telas do app. Cada rota é um "endereço" dentro do PWA.
export function App() {
  const local = useLocation()
  return (
    <div className="moldura" key={local.pathname}>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/registrar" element={<RegistrarBarro />} />
        <Route path="/registrado" element={<RegistroConfirmado />} />
        <Route path="/extrato" element={<Extrato />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
