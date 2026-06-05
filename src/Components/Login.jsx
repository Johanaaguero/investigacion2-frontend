import { useRef, useContext, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AuthContext } from '../Context/AuthContext'

export default function Login() {
  const { login, loginLoading, loginError } = useContext(AuthContext)
  const [errorMessage, setErrorMessage] = useState('')

  const emailRef = useRef()
  const passwordRef = useRef()

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')

    try {
      await login(emailRef.current.value, passwordRef.current.value)

      navigate({ to: '/users' })
    } catch (error) {
      console.error('Login failed:', error)
      const status = error?.response?.status

      setErrorMessage(
        status === 400 || status === 401
          ? 'Credenciales incorrectas'
          : 'No se pudo conectar con el servidor'
      )
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm mx-auto mt-10 p-6 bg-gray-50 rounded-lg shadow"
    >
      <input
        ref={emailRef}
        placeholder="Correo"
        className="w-full px-3 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="password"
        ref={passwordRef}
        placeholder="Contraseña"
        className="w-full px-3 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        disabled={loginLoading}
        className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition disabled:opacity-50"
      >
        {loginLoading ? 'Ingresando…' : 'Ingresar'}
      </button>

      {(loginError || errorMessage) && (
        <p className="mt-2 text-sm text-red-600">
          {errorMessage || 'Credenciales incorrectas'}
        </p>
      )}
    </form>
  )
}
