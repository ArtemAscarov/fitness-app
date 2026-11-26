// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react"
import NoData from "../ui/NoData";

describe('NoData Component', () => {

    it("Элемент рендерит extra text", () => {
        render(<NoData extraText="testing extra text" />)
        console.log(screen.getByText("testing extra text"));
        
        expect(screen.getByText("testing extra text")).toBeInTheDocument()
    })

    it("Показывает текст «ничего нет»", () => {
        render(<NoData />)

        expect(screen.getByText("Похоже что тут ничего нет.")).toBeInTheDocument()
    })
})