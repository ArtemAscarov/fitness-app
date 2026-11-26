// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Login from "./Login";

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

        await user.click(screen.getByRole('button', {name : 'Войти'}))

        await waitFor(() => expect(push).toHaveBeenCalledWith('/exercise'))
    })
})