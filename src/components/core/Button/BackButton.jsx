import React from 'react'

const BackButton = ({ where = 'top-right' }) => {

      const handleBack = () => {

            window.history.back();

      }

      const containerStyle = {
            position: 'relative',
            [where]: 0
      }

      return (
            <div style={containerStyle}>

                  <button onClick={handleBack} className="bg-black text-white px-4 py-2 rounded-md">Volver</button>

            </div>

      )

}

export default BackButton