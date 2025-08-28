import { useState } from "react";

import RangeInputSlider from "../RangeInput/RangeInput";

import {
    getAPRPercentage,
    getRepaymentAmount,
    formatCurrency,
} from "../../utils";

import { loanPeriodMap } from "../../consts";

import "./Calculator.scss";

type CalcProps = {
    loanAmount: number;
    loanPeriod: number;
};

const Calculator = ({ loanAmount, loanPeriod }: CalcProps) => {
    const [amount, setAmount] = useState(loanAmount);
    const [period, setPeriod] = useState(loanPeriod);

    return (
        <div id="calculator">
            <form>
                <RangeInputSlider
                    label="I want to borrow"
                    unitLabel={formatCurrency(amount)}
                    id="loanAmount"
                    min={1000}
                    max={20000}
                    defaultValue={loanAmount}
                    step={500}
                    onChange={setAmount}
                />

                <RangeInputSlider
                    label="over"
                    unitLabel={loanPeriodMap[period]}
                    id="loanPeriod"
                    min={0}
                    max={8}
                    defaultValue={loanPeriod}
                    step={1}
                    onChange={setPeriod}
                />

                <div className="repayment-interest">
                    <div className="rate">
                        {getAPRPercentage(amount)}%<span>Interest rate</span>
                    </div>
                    <div className="repayment">
                        £{getRepaymentAmount(amount, period)}
                        <span>Monthly repayment</span>
                    </div>
                </div>
                <div className="actions">
                    <button type="submit">Get your quote &raquo;</button>
                </div>
            </form>
        </div>
    );
};

export default Calculator;
