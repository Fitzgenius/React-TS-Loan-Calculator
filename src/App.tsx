import Calculator from "./components/Calculator/Calculator";

const App = () => {
    return (
        <div className="app">
            <Calculator loanAmount={5000} loanPeriod={2} />
        </div>
    );
};

export default App;
