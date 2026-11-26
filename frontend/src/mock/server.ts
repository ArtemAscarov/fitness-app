import { userHandlers } from "@/entities/user/api/mock"
import { setupServer } from "msw/node"

export const server = setupServer(...userHandlers)