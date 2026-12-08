# Ex04 Simple Calculator - React Project
## Date:14-03-2026
## Name : ASIN RENIX V
## Reg No : 212224040036

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
```
App.css
/* Main page */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #fce4ec, #f8bbd0);
  min-height: 100vh;
}

/* Calculator container */
.calculator {
  width: 320px;
  margin: 80px auto;
  padding: 25px;
  background: white;
  border-radius: 22px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

/* Heading */
.calculator h2 {
  text-align: center;
  color: #c04f7c;
  margin-bottom: 25px;
  font-size: 23px;
}

/* Display screen */
.display {
  background: #fce4ec;
  padding: 20px;
  border-radius: 12px;
  text-align: right;
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin-bottom: 20px;
  min-height: 35px;
  overflow-x: auto;
  word-break: break-all;
}

/* Button grid */
.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

/* All buttons */
.buttons button {
  padding: 18px;
  border: none;
  border-radius: 12px;
  background: #fce4ec;
  color: #333;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}

/* Hover effect */
.buttons button:hover {
  background: #f3b6cc;
  transform: scale(1.05);
}

/* Click effect */
.buttons button:active {
  transform: scale(0.95);
}

/* Operator buttons */
.buttons button.operator {
  background: #d889aa;
  color: white;
}

.buttons button.operator:hover {
  background: #c45f8b;
}

/* Clear button */
.buttons button.clear {
  background: #f08080;
  color: white;
}

.buttons button.clear:hover {
  background: #e45f70;
}

/* Delete button */
.buttons button.delete {
  background: #e8d5f5;
  color: #713d91;
}

.buttons button.delete:hover {
  background: #d5b5eb;
}

/* Footer */
.footer {
  text-align: center;
  color: #b76e8e;
  font-size: 12px;
  margin-top: 20px;
  line-height: 1.7;
}

/* Responsive design */
@media (max-width: 480px) {
  .calculator {
    width: 85%;
    max-width: 350px;
    margin: 60px auto;
    padding: 20px;
    box-sizing: border-box;
  }

  .buttons {
    gap: 10px;
  }

  .buttons button {
    padding: 16px;
    font-size: 18px;
  }

  .display {
    font-size: 24px;
  }
}

App.jsx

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
```


## OUTPUT
![alt text](image-1.png)
![alt text](image-2.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
