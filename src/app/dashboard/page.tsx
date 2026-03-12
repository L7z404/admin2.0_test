'use client'

import { useState } from 'react'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('contenidos')
  const [activeSubTab, setActiveSubTab] = useState('noticias')
  const [noticias, setNoticias] = useState([
    { id: 1, titulo: 'Noticia de ejemplo', fecha: '2024-01-15', estado: 'Publicado' }
  ])

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">Dashboard CMS</h1>
        
        {/* Tabs principales */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex flex-wrap -mb-px">
              <button
                onClick={() => setActiveTab('contenidos')}
                className={`px-4 md:px-6 py-3 text-sm md:text-base font-medium border-b-2 transition-colors ${
                  activeTab === 'contenidos'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Contenidos
              </button>
            </nav>
          </div>

          {/* Contenido de Contenidos */}
          {activeTab === 'contenidos' && (
            <div className="p-4 md:p-6">
              {/* Sub-tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  onClick={() => setActiveSubTab('noticias')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeSubTab === 'noticias'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Noticias
                </button>
              </div>

              {/* Contenido de Noticias */}
              {activeSubTab === 'noticias' && (
                <div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <h2 className="text-xl font-semibold text-gray-800">Gestión de Noticias</h2>
                    <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                      + Nueva Noticia
                    </button>
                  </div>

                  {/* Tabla responsiva */}
                  <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                          <th className="hidden md:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                          <th className="hidden sm:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                          <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {noticias.map((noticia) => (
                          <tr key={noticia.id} className="hover:bg-gray-50">
                            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{noticia.id}</td>
                            <td className="px-4 py-4 text-sm text-gray-900">{noticia.titulo}</td>
                            <td className="hidden md:table-cell px-4 py-4 whitespace-nowrap text-sm text-gray-500">{noticia.fecha}</td>
                            <td className="hidden sm:table-cell px-4 py-4 whitespace-nowrap">
                              <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                {noticia.estado}
                              </span>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button className="text-blue-600 hover:text-blue-900 mr-3">Editar</button>
                              <button className="text-red-600 hover:text-red-900">Eliminar</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Stats cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-500">Total Noticias</p>
                      <p className="text-2xl font-bold text-gray-900">{noticias.length}</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-500">Publicadas</p>
                      <p className="text-2xl font-bold text-green-600">1</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-500">Borradores</p>
                      <p className="text-2xl font-bold text-gray-400">0</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
