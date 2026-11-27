// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Login from "./Login";
import { server } from "@/mock/server";
import { http, HttpResponse } from "msw";

const { push } = vi.hoisted(() => ({ push: vi.fn() }))
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }))

function renderWithClient(ui: React.ReactElement) {
    const client = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false
            },
            mutations: { retry: false }
        }
    })

    return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>)
}


describe('Login Component', () => {

    beforeEach(() => { push.mockClear() })

    it('Форма отработала успешно и перенаправила пользователя', async () => {
        const user = userEvent.setup()
        renderWithClient(<Login />)

        await user.type(screen.getByLabelText('Ваша почта'), "test@gmail.com")
        await user.type(screen.getByLabelText('Ваш пароль'), "password123")

        await user.click(screen.getByRole('button', { name: 'Войти' }))

        await waitFor(() => expect(push).toHaveBeenCalledWith('/exercise'))
    })

    it('Показывает ошибку сервера при неверном пароле', async () => {
        const user = userEvent.setup()

        server.use(http.post("/api/login", () => {
            return HttpResponse.json({ message: "Неправильный логин или пароль" }, { status: 401 })
        }))

        renderWithClient(<Login />)

        await user.type(screen.getByLabelText('Ваша почта'), "test@gmail.com")
        await user.type(screen.getByLabelText('Ваш пароль'), "password123")

        await user.click(screen.getByRole('button', { name: 'Войти' }))

        await waitFor(() => expect(screen.getByText('Неправильный логин или пароль')).toBeInTheDocument())
        expect(push).not.toHaveBeenCalled()
    })

    it('Введённый email был невалиден', async () => {
        const user = userEvent.setup()

        server.use(http.post("/api/login", () => {
            return HttpResponse.json([{ path: ["email"], message: "Не валидный Email" }], { status: 400 })
        }))

        renderWithClient(<Login />)

        await user.type(screen.getByLabelText('Ваша почта'), "test@ma.co")
        await user.type(screen.getByLabelText('Ваш пароль'), "password123")

        await user.click(screen.getByRole('button', { name: 'Войти' }))

        await waitFor(() => expect(screen.getByText('Не валидный Email')).toBeInTheDocument())
        expect(push).not.toHaveBeenCalled()
    })

    it('Ошибка сервера', async () => {
        const user = userEvent.setup()

        server.use(http.post("/api/login", () => {
            return HttpResponse.error()
        }))

        renderWithClient(<Login />)

        await user.type(screen.getByLabelText('Ваша почта'), "test@gmail.com")
        await user.type(screen.getByLabelText('Ваш пароль'), "password123")

        await user.click(screen.getByRole('button', { name: 'Войти' }))

        await waitFor(() => expect(screen.getByText('Сервер недоступен, попробуйте позже')).toBeInTheDocument())
        expect(push).not.toHaveBeenCalled()
    })

    it('Пароль короче 6 символов', async () => {
        const user = userEvent.setup()
        renderWithClient(<Login />)

        await user.type(screen.getByLabelText('Ваша почта'), "test@gmail.com")
        await user.type(screen.getByLabelText('Ваш пароль'), "pass")

        await user.click(screen.getByRole('button', { name: 'Войти' }))

        expect(screen.getByText('Пароль должен быть минимум 6 символов')).toBeInTheDocument()
        expect(push).not.toHaveBeenCalled()
    })
})