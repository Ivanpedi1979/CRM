'use client'

import { useState } from 'react'

// Datos ficticios de 20 clientes
const clientesIniciales = [
  { id: 1, apellido: 'García', empresa: 'Tech Solutions SA', telefono: '+52 55 1234 5678', correo: 'garcia@techsolutions.com', estatus: 'Activo' },
  { id: 2, apellido: 'Rodríguez', empresa: 'Marketing Digital MX', telefono: '+52 55 2345 6789', correo: 'rodriguez@marketingdigital.mx', estatus: 'Inactivo' },
  { id: 3, apellido: 'Martínez', empresa: 'Constructora del Sur', telefono: '+52 55 3456 7890', correo: 'martinez@consursur.com', estatus: 'Activo' },
  { id: 4, apellido: 'López', empresa: 'Consultoría Financiera', telefono: '+52 55 4567 8901', correo: 'lopez@confinanciera.com', estatus: 'Pendiente' },
  { id: 5, apellido: 'Hernández', empresa: 'Diseño Creativo', telefono: '+52 55 5678 9012', correo: 'hernandez@disenocreativo.com', estatus: 'Activo' },
  { id: 6, apellido: 'González', empresa: 'Logística Express', telefono: '+52 55 6789 0123', correo: 'gonzalez@logexpress.com', estatus: 'Inactivo' },
  { id: 7, apellido: 'Pérez', empresa: 'Servicios Profesionales', telefono: '+52 55 7890 1234', correo: 'perez@servprofesionales.com', estatus: 'Activo' },
  { id: 8, apellido: 'Sánchez', empresa: 'Inmobiliaria Moderna', telefono: '+52 55 8901 2345', correo: 'sanchez@inmobmoderna.com', estatus: 'Pendiente' },
  { id: 9, apellido: 'Ramírez', empresa: 'Tecnología Avanzada', telefono: '+52 55 9012 3456', correo: 'ramirez@tecavanzada.com', estatus: 'Activo' },
  { id: 10, apellido: 'Torres', empresa: 'Distribuidora Nacional', telefono: '+52 55 0123 4567', correo: 'torres@disnacional.com', estatus: 'Activo' },
  { id: 11, apellido: 'Flores', empresa: 'Agencia de Publicidad', telefono: '+52 55 1122 3344', correo: 'flores@agenciapub.com', estatus: 'Inactivo' },
  { id: 12, apellido: 'Rivera', empresa: 'Constructora Industrial', telefono: '+52 55 2233 4455', correo: 'rivera@constindustrial.com', estatus: 'Activo' },
  { id: 13, apellido: 'Gómez', empresa: 'Consultoría Empresarial', telefono: '+52 55 3344 5566', correo: 'gomez@consuempresarial.com', estatus: 'Pendiente' },
  { id: 14, apellido: 'Díaz', empresa: 'Transporte Seguro', telefono: '+52 55 4455 6677', correo: 'diaz@transseguro.com', estatus: 'Activo' },
  { id: 15, apellido: 'Cruz', empresa: 'Alimentos Gourmet', telefono: '+52 55 5566 7788', correo: 'cruz@alimgourmet.com', estatus: 'Inactivo' },
  { id: 16, apellido: 'Morales', empresa: 'Energía Renovable', telefono: '+52 55 6677 8899', correo: 'morales@enerenovable.com', estatus: 'Activo' },
  { id: 17, apellido: 'Reyes', empresa: 'Seguros Integrales', telefono: '+52 55 7788 9900', correo: 'reyes@segintegrales.com', estatus: 'Pendiente' },
  { id: 18, apellido: 'Ortiz', empresa: 'Sistemas de Seguridad', telefono: '+52 55 8899 0011', correo: 'ortiz@sisseguridad.com', estatus: 'Activo' },
  { id: 19, apellido: 'Vargas', empresa: 'Importadora Global', telefono: '+52 55 9900 1122', correo: 'vargas@impglobal.com', estatus: 'Activo' },
  { id: 20, apellido: 'Castillo', empresa: 'Servicios Médicos', telefono: '+52 55 0011 2233', correo: 'castillo@sermedicos.com', estatus: 'Inactivo' },
]

export default function ClientesPage() {
  const [clientes, setClientes] = useState(clientesIniciales)
  const [clienteEditando, setClienteEditando] = useState(null)
  const [modalAbierto, setModalAbierto] = useState(false)
  const [clienteForm, setClienteForm] = useState({})
  const [ocultarInactivos, setOcultarInactivos] = useState(true)
  const [clientesOcultos, setClientesOcultos] = useState([])
  const [menuActivo, setMenuActivo] = useState('clientes')
  const [sidebarAbierto, setSidebarAbierto] = useState(true)
  const [modalNuevoAbierto, setModalNuevoAbierto] = useState(false)
  const [busqueda, setBusqueda] = useState('')

  const handleEditar = (cliente) => {
    setClienteEditando(cliente)
    setClienteForm(cliente)
    setModalAbierto(true)
  }

  const handleEliminar = (id) => {
    if (confirm('¿Estás seguro de eliminar este cliente?')) {
      setClientes(clientes.filter(c => c.id !== id))
    }
  }

  const handleOcultar = (id) => {
    setClientesOcultos([...clientesOcultos, id])
  }

  const handleMostrarOcultos = () => {
    setOcultarInactivos(!ocultarInactivos)
  }

  const handleNuevoCliente = () => {
    setClienteForm({ apellido: '', empresa: '', telefono: '', correo: '', estatus: 'Activo' })
    setClienteEditando(null)
    setModalNuevoAbierto(true)
  }

  const handleGuardarNuevo = () => {
    if (!clienteForm.apellido || !clienteForm.empresa) {
      alert('Apellido y Empresa son obligatorios')
      return
    }
    const nuevoId = Math.max(...clientes.map(c => c.id)) + 1
    setClientes([...clientes, { ...clienteForm, id: nuevoId }])
    setModalNuevoAbierto(false)
    setClienteForm({})
  }

  const clientesOrdenados = [...clientes]
    .filter(cliente => 
      cliente.apellido.toLowerCase().includes(busqueda.toLowerCase()) ||
      cliente.empresa.toLowerCase().includes(busqueda.toLowerCase()) ||
      cliente.correo.toLowerCase().includes(busqueda.toLowerCase())
    )
    .sort((a, b) => {
      const aOculto = clientesOcultos.includes(a.id)
      const bOculto = clientesOcultos.includes(b.id)
      if (aOculto && !bOculto) return 1
      if (!aOculto && bOculto) return -1
      return 0
    })

  const handleGuardar = () => {
    if (clienteEditando) {
      setClientes(clientes.map(c => c.id === clienteEditando.id ? clienteForm : c))
    }
    setModalAbierto(false)
    setClienteEditando(null)
  }

  const handleCancelar = () => {
    setModalAbierto(false)
    setModalNuevoAbierto(false)
    setClienteEditando(null)
  }

  const handleChange = (e) => {
    setClienteForm({
      ...clienteForm,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-[#0047AB] flex">
      {/* Sidebar */}
      <aside className={`${sidebarAbierto ? 'w-64' : 'w-20'} bg-[#FFD700] text-gray-800 transition-all duration-300 flex flex-col`}>
        {/* Logo */}
        <div className="p-4 border-b border-gray-800/20">
          <h1 className="text-xl font-bold text-center">
            {sidebarAbierto ? 'Empresas Patito' : 'EP'}
          </h1>
        </div>

        {/* Menú */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => setMenuActivo('clientes')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  menuActivo === 'clientes' 
                    ? 'bg-[#0047AB] text-white' 
                    : 'hover:bg-gray-800/10'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {sidebarAbierto && <span>Clientes</span>}
              </button>
            </li>
            <li>
              <button
                onClick={() => setMenuActivo('configuracion')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  menuActivo === 'configuracion' 
                    ? 'bg-[#0047AB] text-white' 
                    : 'hover:bg-gray-800/10'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {sidebarAbierto && <span>Configuración</span>}
              </button>
            </li>
          </ul>
        </nav>

        {/* Botón colapsar */}
        <div className="p-4 border-t border-gray-800/20">
          <button
            onClick={() => setSidebarAbierto(!sidebarAbierto)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-800/10 transition-colors"
          >
            <svg 
              className={`w-5 h-5 transition-transform ${sidebarAbierto ? '' : 'rotate-180'}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
            {sidebarAbierto && <span>Colapsar</span>}
          </button>
        </div>
      </aside>

      {/* Contenido Principal */}
      <div className="flex-1 flex flex-col">
        {/* Barra de Navegación Superior */}
        <nav className="bg-[#FFD700] text-gray-800 p-4 shadow-lg">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">
              {menuActivo === 'clientes' ? 'Gestión de Clientes' : 'Configuración'}
            </h2>
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder="Buscar clientes..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
              />
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">Ivan</span>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold">
                  I
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Contenido */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          {menuActivo === 'clientes' ? (
            <div className="bg-white/10 rounded-lg p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-bold text-white">Mis Clientes</h2>
                  <span className="text-white/70">({clientes.length} total)</span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleNuevoCliente}
                    className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 font-medium flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Nuevo Cliente
                  </button>
                  <button
                    onClick={handleMostrarOcultos}
                    className="px-4 py-2 bg-[#FFD700] text-gray-800 rounded-md hover:bg-yellow-400 font-medium"
                  >
                    {ocultarInactivos 
                      ? (clientesOcultos.length > 0 ? `Mostrar Ocultos (${clientesOcultos.length})` : 'Mostrar Ocultos')
                      : 'Ocultar Inactivos'
                    }
                  </button>
                </div>
              </div>
              
              {/* Tabla de Clientes */}
              <div className="overflow-x-auto">
                <table className="crm-table w-full">
                  <thead>
                    <tr>
                      <th>Apellido</th>
                      <th className="hidden md:table-cell">Empresa</th>
                      <th className="hidden lg:table-cell">Teléfono</th>
                      <th className="hidden md:table-cell">Correo</th>
                      <th>Estatus</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clientesOrdenados.map((cliente) => {
                      const estaOculto = clientesOcultos.includes(cliente.id)
                      if (estaOculto && ocultarInactivos) return null
                      return (
                        <tr key={cliente.id} className="border-b border-white/10">
                          <td className="font-medium">{cliente.apellido}</td>
                          <td className="hidden md:table-cell">{cliente.empresa}</td>
                          <td className="hidden lg:table-cell">{cliente.telefono}</td>
                          <td className="hidden md:table-cell">{cliente.correo}</td>
                          <td>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              cliente.estatus === 'Activo' ? 'bg-green-500 text-white' :
                              cliente.estatus === 'Inactivo' ? 'bg-red-500 text-white' :
                              cliente.estatus === 'Deudor' ? 'bg-orange-500 text-white' :
                              'bg-yellow-500 text-gray-800'
                            }`}>
                              {cliente.estatus}
                            </span>
                          </td>
                          <td>
                            <div className="flex flex-wrap gap-2">
                              <button 
                                onClick={() => handleEditar(cliente)}
                                className="btn-action btn-edit"
                              >
                                Editar
                              </button>
                              <button 
                                onClick={() => handleEliminar(cliente.id)}
                                className="btn-action btn-delete"
                              >
                                Eliminar
                              </button>
                              <button 
                                onClick={() => handleOcultar(cliente.id)}
                                className="btn-action bg-gray-500 text-white hover:bg-gray-600"
                              >
                                Ocultar
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Contador de clientes */}
              <div className="mt-4 text-white/70 text-sm">
                Mostrando: {clientesOrdenados.filter(c => !clientesOcultos.includes(c.id) || !ocultarInactivos).length} clientes
              </div>
            </div>
          ) : (
            <div className="bg-white/10 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Configuración</h2>
              <div className="bg-white/5 rounded-lg p-4 text-white">
                <p>Próximamente...</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modal Nuevo Cliente */}
      {modalNuevoAbierto && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Nuevo Cliente</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Apellido *</label>
                <input
                  type="text"
                  name="apellido"
                  value={clienteForm.apellido || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Empresa *</label>
                <input
                  type="text"
                  name="empresa"
                  value={clienteForm.empresa || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                <input
                  type="text"
                  name="telefono"
                  value={clienteForm.telefono || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Correo</label>
                <input
                  type="email"
                  name="correo"
                  value={clienteForm.correo || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estatus</label>
                <select
                  name="estatus"
                  value={clienteForm.estatus || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                >
                  <option value="Activo">Activo</option>
                  <option value="Inactivo">Inactivo</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="Deudor">Deudor</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={handleCancelar}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardarNuevo}
                className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
              >
                Crear Cliente
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Editar Cliente */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Editar Cliente</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Apellido</label>
                <input
                  type="text"
                  name="apellido"
                  value={clienteForm.apellido || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
                <input
                  type="text"
                  name="empresa"
                  value={clienteForm.empresa || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                <input
                  type="text"
                  name="telefono"
                  value={clienteForm.telefono || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Correo</label>
                <input
                  type="email"
                  name="correo"
                  value={clienteForm.correo || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estatus</label>
                <select
                  name="estatus"
                  value={clienteForm.estatus || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                >
                  <option value="Activo">Activo</option>
                  <option value="Inactivo">Inactivo</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="Deudor">Deudor</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={handleCancelar}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardar}
                className="px-4 py-2 bg-[#0047AB] text-white rounded-md hover:bg-[#003580]"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
