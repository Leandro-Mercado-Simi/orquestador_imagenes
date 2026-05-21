import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../features/auth/auth.hooks'
import TextInput from '../shared/ui/TextInput'
import Button from '../shared/ui/Button'
import { ROUTES } from '../shared/constants/routes'
import logo from '../shared/assets/salud.png'

interface FormState {
    email: string
    password: string
}

interface FormErrors {
    email?: string
    password?: string
    general?: string
}

const validate = (form: FormState): FormErrors => {
    const errors: FormErrors = {}
    if (!form.email)
        errors.email = 'El email es requerido'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        errors.email = 'Ingresá un email válido'
    if (!form.password)
        errors.password = 'La contraseña es requerida'
    else if (form.password.length < 6)
        errors.password = 'Mínimo 6 caracteres'
    return errors
}

const LoginPage = () => {
    const { login } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState<FormState>({ email: '', password: '' })
    const [errors, setErrors] = useState<FormErrors>({})
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        // Limpiar error del campo al editar
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }))
        }
    }

    const handleSubmit = async (evt: React.SyntheticEvent) => {
        evt.preventDefault()
        const validationErrors = validate(form)
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }

        setIsLoading(true)
        setErrors({})

        try {
            await login(form.email, form.password)
            navigate(ROUTES.DASHBOARD, { replace: true })
        } catch (err) {
            setErrors({
                general: err instanceof Error ? err.message : 'Error al iniciar sesión'
            })
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex-1 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-sm border-neutral-800 rounded-2xl p-5 shadow-2xl">

                {/* Logo */}
                <div className="flex flex-col items-center gap-3 mb-8">
                    <img src={logo} alt="Logo" className="h-12 object-contain" />
                    <div className="text-center">
                        <h1 className="text-xl font-semibold text-text-primary">Orquestador</h1>
                        <p className="text-sm text-text-secondary mt-0.5">
                            Ingresá con tus credenciales institucionales
                        </p>
                    </div>
                </div>

                {/* Card */}
                <div className="bg-background-secondary border border-neutral-200 rounded-card shadow-card p-6">

                    {/* Error general */}
                    {errors.general && (
                        <div className="mb-4 px-4 py-3 rounded-lg bg-danger-50 text-danger-700">
                            {errors.general}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                        <TextInput
                            id="email"
                            name="email"
                            label="Email"
                            type="email"
                            value={form.email}
                            error={errors.email}
                            onChange={handleChange}
                        />
                        <TextInput
                            id="password"
                            name="password"
                            label="Contraseña"
                            type="password"
                            value={form.password}
                            error={errors.password}
                            onChange={handleChange}
                        />
                        <Button
                            type="submit"
                            variant="primary"
                            styleVariant="filled"
                            size="md"
                            loading={isLoading}
                            className="w-full mt-1"
                        >
                            Ingresar
                        </Button>
                    </form>
                </div>

                <p className="text-center text-xs text-text-secondary mt-5">
                    Acceso restringido — solo personal autorizado
                </p>

            </div>
        </div>
    )
}

export default LoginPage
