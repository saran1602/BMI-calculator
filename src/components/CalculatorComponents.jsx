import { Input } from "@chakra-ui/react";
import { Button, ButtonGroup } from "@chakra-ui/react";
import { useState } from "react";
import "../comp.css";

export const CalculatorComponents = () => {
  const [height, setHeight] = useState();
  const [weight, setWeight] = useState();
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState();

  function changeHeight(e) {
    setHeight(e.target.value);
  }
  function changeWeight(e) {
    setWeight(e.target.value);
  }
  function calculationOfBmi() {
    const isValidHeight = /^\d+$/.test(height);
    const isValidWeight = /^\d+$/.test(weight);
    if (isValidHeight && isValidWeight) {
      const heightInMetres = height / 100;
      const bmiValue = weight / (heightInMetres * heightInMetres);
      setBmi(bmiValue.toFixed(2));
      if (bmiValue < 18.5) {
        setStatus("Underweight");
      } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
        setStatus("Normal weight");
      } else if (bmiValue > 25 && bmiValue < 29.9) {
        setStatus("Overweight");
      } else {
        setStatus("Obese");
      }
    } else {
      setBmi(null);
      setStatus(null);
      setError("Please enter the valid height and weight data");
    }
  }
  function clearAll(){
    setHeight("");
    setWeight("");
    setBmi(null);
    setStatus(null);
  }
  return (
    <>
      <div className="bmi-calculator">
        <div className="box"></div>
        <div className="data">
          <h1>BMI Calculator</h1>
          {error && <p className="errors">{error}</p>}
          <div className="input-container">
            <Input
              placeholder="Enter your height"
              id="hieght"
              value={height}
              onChange={changeHeight}
              onClick={changeHeight}
            />
          </div>
          <div className="input-container">
            <Input
              placeholder="Enter your weight"
              id="weight"
              value={weight}
              onChange={changeWeight}
              onClick={changeWeight}
            />
          </div>
          <div className="calc-btn"><Button colorScheme="blue" onClick={calculationOfBmi}>
            Calculate BMI
          </Button></div>
          <div className="clear-btn"><Button colorScheme="blue" onClick={clearAll}>
            Clear
          </Button></div>
          {bmi != null && (
            <div className="result">
              <p>Your BMI is: {bmi} </p>
              <p>Status: {status}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
