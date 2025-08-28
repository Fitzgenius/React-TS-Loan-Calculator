// Calculator.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Calculator from "./Calculator";

// Mock utils
vi.mock("../../utils", () => ({
    formatCurrency: vi.fn((value: number) => `£${value.toFixed(2)}`),
    getAPRPercentage: vi.fn((amount: number) => (amount / 1000).toFixed(1)),
    getRepaymentAmount: vi.fn(
        (amount: number, period: number) => amount + period
    ),
}));

// Mock consts
vi.mock("../../consts", () => ({
    loanPeriodMap: {
        0: "0 years",
        1: "1 year",
        2: "2 years",
        3: "3 years",
        8: "8 years",
    },
}));

describe("Calculator", () => {
    test("renders with values and updates on slider change", () => {
        render(<Calculator loanAmount={5000} loanPeriod={2} />);

        // Default render checks
        expect(screen.getByText("I want to borrow")).toBeVisible();
        expect(screen.getByText("£5000.00")).toBeVisible();
        expect(screen.getByText("over")).toBeVisible();
        expect(screen.getByText("2 years")).toBeVisible();

        // Interest and repayment defaults
        expect(screen.getByText(`${(5000 / 1000).toFixed(1)}%`)).toBeVisible();
        expect(screen.getByText(`£${5000 + 2}`)).toBeVisible();

        // Change loan amount
        const amountSlider = screen.getByLabelText(/I want to borrow/i);
        fireEvent.change(amountSlider, { target: { value: "10000" } });

        // Loan amount label should update
        expect(screen.getByText("£10000.00")).toBeVisible();

        // Change loan period
        const periodSlider = screen.getByLabelText(/over/i);
        fireEvent.change(periodSlider, { target: { value: "3" } });

        // Loan period label should update
        expect(screen.getByText("3 years")).toBeVisible();

        // Interest rate and repayment should reflect new mocked values
        expect(screen.getByText(`${(10000 / 1000).toFixed(1)}%`)).toBeVisible();
        expect(screen.getByText(`£${10000 + 3}`)).toBeVisible();
    });

    test("renders with provided props", () => {
        render(<Calculator loanAmount={1500} loanPeriod={3} />);

        expect(screen.getByText("£1500.00")).toBeVisible();
        expect(screen.getByText("3 years")).toBeVisible();
    });
});
