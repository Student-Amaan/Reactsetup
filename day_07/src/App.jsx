import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import UseCurrencyInfo from "./Hooks/UseCurrencyInfo";
import { InputBox } from "./Components/Index.js";

function App() {
  const [amount, setamount] = useState(0);

  const [from, setfrom] = useState("usd");
  const [to, setTo] = useState("pkr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = UseCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setfrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setamount(convertedAmount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div
      className="w-full h-screen flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url(https://plus.unsplash.com/premium_photo-1681469490618-c24cc20bef1c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bW9uZXl8ZW58MHx8MHx8fDA%3D)`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border flex justify-center items-center h-screen border-gray-60 rounded-lg p-5 backdrop-blur-sm  bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="from"
                amount={amount}
                currencyOption={options}
                onCurrencyChange={(currency) => setfrom(currency)}
                onAmountChange={(amount) => setamount(amount)}
                selectedCurrency={from}
              />
            </div>

            <div className="relative w-full h-0.5">
              <button className="absolute left-1/2 -translate-x-1/2 -translate-y1/2 boder-2 border-white round-md bg-blue-600 text-white px-2 py-0.5">
                Swap
              </button>
            </div>
            <div className="w-full mb-1">
              <InputBox
                label="to"
                currencyOption={options}
                amount={convertedAmount}
                onCurrencyChange={(currency) => setTo(currency)}
                selectedCurrency={to}
                amountDisabled
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
