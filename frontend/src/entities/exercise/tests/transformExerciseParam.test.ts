import { transformExerciseParam } from "../features/transformExerciseParam";
import { describe, it, expect } from "vitest"

describe("transformExerciseParam", () => {
    it('Переносит обычные ключи как есть', () => {
        const obj = { search: 'присед' }

        const result = transformExerciseParam(obj)

        expect(result.get('search')).toBe('присед')
    })

    it('Пропускает ключи с пустым значением', () => {
        const obj = { search: '', page: '2' }

        const result = transformExerciseParam(obj)

        expect([result.has('search'), result.get('page')]).toEqual([false, '2'])
    })

    it('Разбивает category по запятой и убирает дубли', () => {
        const obj = { category: 'legs,arms,legs' }

        const result = transformExerciseParam(obj)

        expect(result.getAll('category')).toEqual(['legs', 'arms'])
    })

    it("Возвращает пустые параметры для пустого объекта", () => {
        const obj = {}

        const result = transformExerciseParam(obj)

        expect(result.toString()).toBe('')
    })
})