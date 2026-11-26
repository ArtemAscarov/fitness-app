// @vitest-environment jsdom

import { describe, expect, it, vi } from "vitest";
import SurveyRadio from "./SurveyRadio";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event"



describe('SurveyRadio Component', () => {

    it('Name, Description рендерятся успеешно', () => {
        render(<SurveyRadio onClick={() => { }} item={{ name: 'Name', description: "desription", slug: 'slug' }} />)

        expect(screen.getByText('Name')).toBeInTheDocument()
        expect(screen.getByText('desription')).toBeInTheDocument()
    })


    it('Функция вызывается один раз', async () => {
        const user = userEvent.setup()
        const onClick = vi.fn()
        render(<SurveyRadio onClick={onClick} item={{ name: 'Name', description: "desription", slug: 'slug' }} />)

        await user.click(screen.getByRole('button'))

        expect(onClick).toHaveBeenCalledTimes(1)
    })

})
