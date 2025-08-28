type RangeInputProps = {
    label: string;
    unitLabel: string;
    id: string;
    min: number;
    max: number;
    defaultValue: number;
    step: number;
    onChange: (value: number) => void;
    displayBars?: boolean;
};

const RangeInputSlider = ({
    label,
    unitLabel,
    id,
    min,
    max,
    defaultValue,
    step,
    onChange,
}: RangeInputProps) => {

    // z-index issues!
    // const displayRangeBars = () => {
    //     const bars = [];
    //     for (let i = 0; i < 4; i++) {
    //         bars.push(<span key={i} className="range-slider-bar"></span>);
    //     }
    //     return bars;
    // }

    return (
        <div className="field-container">
            <label htmlFor={id} className="field-label">
                {label} <span className="field-unit">{unitLabel}</span>
            </label>
            <div className="range-input">
                <input
                    type="range"
                    id={id}
                    min={min}
                    max={max}
                    defaultValue={defaultValue}
                    step={step}
                    onChange={(e) => onChange(Number(e.target.value))}
                />
            </div>
        </div>
    );
};

export default RangeInputSlider;
