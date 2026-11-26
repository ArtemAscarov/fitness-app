import { http, HttpResponse, type HttpHandler } from "msw"

export const userHandlers: HttpHandler[] = [
    http.post('/api/login', () => {
        return HttpResponse.json({ message: 'Успех' }, { status: 200 })
    })
]