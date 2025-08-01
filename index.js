const express = require("express");
const app = express();

const { add, sub, multiply, divide } = require("./arithmeticFunctions");

app.use(
  express.urlencoded({
    extended: true, // parse nested objects within the request
  })
);

app.post("/operations", (req, res) => {
  var arithmeticOperation = {
    operator: req.body.operator,
    value_1: parseInt(req.body.value_1),
    value_2: parseInt(req.body.value_2),
  };
  var operationType, result;
  switch (req.body.operator) {
    case "add":
      operationType = "Addition";
      result = add(arithmeticOperation.value_1, arithmeticOperation.value_2);
      //line for using exported add function
      break;
    case "sub":
      operationType = "Subtraction";
      result = sub(arithmeticOperation.value_1, arithmeticOperation.value_2);
      //line for using exported sub function
      break;
    case "mul":
      operationType = "Multiplication";
      result = divide(arithmeticOperation.value_1, arithmeticOperation.value_2);
      //line for using exported add function
      break;
    case "div":
      operationType = "Division";
      result = divide(arithmeticOperation.value_1, arithmeticOperation.value_2);
      //line for using exported add function
      break;
    default:
      res.status(404).send("Arithmetic Operator not found.");
      break;
  }

  res
    .status(200)
    .send(
      `Operation: ${operationType}\nValue 1: ${req.body.value_1}\nValue 2: ${req.body.value_2}\nResult: ${result}`
    );
});

app.listen(3000);
