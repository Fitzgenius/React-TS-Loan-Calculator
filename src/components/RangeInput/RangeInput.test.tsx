import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { useState } from "react";

import RangeInputSlider from "./RangeInput";

function Wrapper() {
    const [value, setValue] = useState(1000);
    return (
        <RangeInputSlider
            label="some text"
            unitLabel={`£${value.toLocaleString(undefined, {
                minimumFractionDigits: 2,
            })}`}
            id="someId"
            min={1000}
            max={20000}
            defaultValue={1000}
            step={500}
            onChange={setValue}
        />
    );
}

test("renders component and updates label on change", async () => {
    render(<Wrapper />);

    // Make sure component renders
    expect(await screen.findByText("some text")).toBeVisible();
    expect(await screen.findByText("£1,000.00")).toBeVisible();

    // Change the slider
    const slider = screen.getByRole("slider");
    fireEvent.change(slider, { target: { value: "1500" } });

    // Now the label should update
    expect(await screen.findByText("£1,500.00")).toBeVisible();
});
