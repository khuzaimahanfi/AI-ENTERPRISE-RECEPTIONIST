import React from 'react'

function AgentCard({ name, description, avatar }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="text-center">
        <div className="text-4xl mb-4">{avatar}</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-3">{name}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
          Chat Now
        </button>
      </div>
    </div>
  )
}

export default AgentCard