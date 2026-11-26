// @vitest-environment jsdom
import { it, describe, expect, beforeEach } from 'vitest'
import { LocalTokens } from '../features/LocalTokens'

describe('LocalTokens', () => {
    beforeEach(() => {
        localStorage.clear()
        sessionStorage.clear()
    })

    it('Получение пары токенов', () => {
        LocalTokens.setTokens({ refreshToken: 'refresh', accesToken: 'acces' })

        expect(LocalTokens.getTokens()).toEqual({ refreshToken: 'refresh', accesToken: 'acces' })
    })

    it('Получение пары session токенов', () => {
        LocalTokens.setSessionTokens({ refreshToken: 'Session refresh', accesToken: 'Session acces' })

        expect(LocalTokens.getTokens()).toEqual({ refreshToken: 'Session refresh', accesToken: 'Session acces' })
    })

    it('Очистка токенов', () => {
        LocalTokens.setTokens({ refreshToken: 'refresh', accesToken: 'acces' })
        LocalTokens.setSessionTokens({ refreshToken: 'Session refresh', accesToken: 'Session acces' })

        LocalTokens.clearTokens()

        expect(LocalTokens.getTokens()).toBeUndefined()
    })

    it('Получение session acces токена при условии что обычный acces отсуцтвует', () => {
        LocalTokens.setTokens({ refreshToken: '', accesToken: '' })
        LocalTokens.setSessionTokens({ refreshToken: '', accesToken: 'Session acces' })

        expect(LocalTokens.getAcces()).toBe('Session acces')
    })

    it('Получение session refresh токена при условии что обычный refresh отсуцтвует', () => {
        LocalTokens.setTokens({ refreshToken: '', accesToken: '' })
        LocalTokens.setSessionTokens({ refreshToken: 'Session refresh', accesToken: '' })

        expect(LocalTokens.getRefresh()).toBe('Session refresh')
    })

    it('Получение токеноы из localStorage при том что токены есть и в sessionStorage', () => {
        LocalTokens.setTokens({ refreshToken: 'refresh', accesToken: 'acces' })
        LocalTokens.setSessionTokens({ refreshToken: 'Session refresh', accesToken: 'Session acces' })

        expect(LocalTokens.getTokens()).toEqual({ refreshToken: 'refresh', accesToken: 'acces' })
    })
})