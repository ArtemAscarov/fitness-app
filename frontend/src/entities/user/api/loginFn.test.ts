// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { loginFn } from ".";

describe('LoginFn', () => {
    it('Успешный вход в аккаунт', async () => {
        const result = await loginFn({ email: 'test@gmail.com', password: 'password123', remember: false })

        expect(result).toEqual({
            message: 'Успех'
        })
    })
})