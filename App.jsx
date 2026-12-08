import { useState, useEffect, useCallback } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");

  const handleClick = useCallback((value) => {
    if (value === "C") {
      setDisplay("0");
      return;
    }

    if (value === "⌫") {
      setDisplay((prev) =>
        prev.length > 1 ? prev.slice(0, -1) : "0"
      );
      return;
    }

    if (value === "=") {
      setDisplay((prev) => {
        try {
          if (!/^[0-9+\-*/.() ]+$/.test(prev)) return "Error";

          const result = Function(
            '"use strict"; return (' + prev + ')'
          )();

          if (!Number.isFinite(result)) return "Error";

          return String(Number(result.toFixed(10)));
        } catch {
          return "Error";
        }
      });
      return;
    }

    if (value === ".") {
      setDisplay((prev) => {
        if (prev === "Error") return "0.";

        const currentNumber = prev.split(/[+\-*/]/).pop();

        if (currentNumber.includes(".")) return prev;

        return prev === "0" ? "0." : prev + ".";
      });
      return;
    }

    setDisplay((prev) => {
      if (prev === "Error") {
        return /^[0-9]$/.test(value) ? value : "0" + value;
      }

      if (prev === "0") {
        return /^[0-9]$/.test(value) ? value : prev + value;
      }

      return prev + value;
    });

  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key;

      if (event.repeat) return;

      if (/^[0-9.+\-*/]$/.test(key)) {
        event.preventDefault();
        handleClick(key);
      } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleClick("=");
      } else if (key === "Backspace") {
        event.preventDefault();
        handleClick("⌫");
      } else if (key === "Escape") {
        event.preventDefault();
        handleClick("C");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleClick]);

  const buttons = [
    "C", "⌫", ".", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", "="
  ];

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>

      <div className="display">
        {display}
      </div>

      <div className="buttons">
        {buttons.map((button) => (
          <button
            key={button}
            onClick={() => handleClick(button)}
            className={
              ["+", "-", "*", "/", "="].includes(button)
                ? "operator"
                : button === "C"
                ? "clear"
                : button === "⌫"
                ? "delete"
                : ""
            }
          >
            {button}
          </button>
        ))}
      </div>

      <div className="footer">
        <p>Name: Asin Renix V</p>
        <p>Register Number: 212224040036</p>
        <p>Department of CSE</p>
        <p>Made with ❤️ using React</p>
      </div>
    </div>
  );
}

export default App;