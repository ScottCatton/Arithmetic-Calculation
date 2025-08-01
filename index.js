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
  var operationType;
  switch (req.body.operator) {
    case "add":
      operationType = "Addition";
      //line for using exported add function
      res
        .status(200)
        .send(
          `Operation: ${operationType}\nValue 1: ${
            req.body.value_1
          }\nValue 2: ${req.body.value_2}\nResult: ${add(
            arithmeticOperation.value_1,
            arithmeticOperation.value_2
          )}`
        );
      break;
    case "sub":
      operationType = "Subtraction";
      //line for using exported sub function
      res
        .status(200)
        .send(
          `Operation: ${operationType}\nValue 1: ${
            req.body.value_1
          }\nValue 2: ${req.body.value_2}\nResult: ${sub(
            arithmeticOperation.value_1,
            arithmeticOperation.value_2
          )}`
        );
      break;
    case "mul":
      operationType = "Multiplication";
      //line for using exported add function
      res
        .status(200)
        .send(
          `Operation: ${operationType}\nValue 1: ${
            req.body.value_1
          }\nValue 2: ${req.body.value_2}\nResult: ${multiply(
            arithmeticOperation.value_1,
            arithmeticOperation.value_2
          )}`
        );
      break;
    case "div":
      operationType = "Division";
      //line for using exported add function
      res
        .status(200)
        .send(
          `Operation: ${operationType}\nValue 1: ${
            req.body.value_1
          }\nValue 2: ${req.body.value_2}\nResult: ${divide(
            arithmeticOperation.value_1,
            arithmeticOperation.value_2
          )}`
        );
      break;
    default:
      res.status(404).send("Arithmetic Operator not found.");
      break;
  }

  //   res.status(200).send(arithmeticOperation);
});

app.listen(3000);
