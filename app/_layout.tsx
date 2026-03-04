import { useEffect, useState } from "react";
import { Col, Row, Grid } from "react-native-easy-grid";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [lastOpr, setLastOpr] = useState("");
  const [numView, setNumView] = useState("0");


  useEffect(() => {

  }, [num1, num2, lastOpr, numView]);

  function executar(comand: string, isNum: boolean) {
    if (isNum) {
      const newValue = numView == "0" ? comand : numView + comand
      setNumView(newValue)
      console.log("numView: ", newValue);
      return;
    }

    console.log("Comando: ", comand);

    switch (comand) {
      case "+":
      case "-":
      case "*":
      case "/":
      case "√":
      case "^":
        registerOpr(comand);
        break;

      case "C":
        setNum1(0);
        setNum2(0);
        setLastOpr("");
        setNumView("0");
        break;
      case "R":
        setNum2(parseFloat(numView));
        console.log("Antes do execute: ", num1, lastOpr, num2);
        execute();
        break;
    }

    console.log("num1: ", num1);
    console.log("lastOpr: ", lastOpr);
    console.log("num2: ", num2);
  } 

  function registerOpr(opr: string) {
    if (lastOpr && numView !== "0") {
      console.log("entrouuu aqui: 1");
      setNum2(parseFloat(numView));
      execute();
      
    }
    console.log("entrouuu aqui: 2 "+ opr);
    setLastOpr(opr)
    console.log("entrouuu aqui: 3 "+ lastOpr);
    setNum1(parseFloat(numView));
    console.log("entrouuu aqui: 4 "+ num1);
    setNumView("0");
  }

  function execute() {
    let result = 0;

    switch (lastOpr) {
      case "+": 
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "/":
        result = num1 / num2;
        break;
      case "√":
        result = Math.sqrt(num1);
        break;
      case "^":
        result = Math.pow(num1, num2);
        break;
    }

    console.log(result);
    setNumView(result.toString());
  }

  function processBtns() {
    const touchPad = [
      [
        {value: "1", label: "1", isNum: true, colSize: 20},
        {value: "2", label: "2", isNum: true, colSize: 20},
        {value: "3", label: "3", isNum: true, colSize: 20},
        {value: "+", label: "+", isNum: false, colSize: 20},
        {value: "-", label: "-", isNum: false, colSize: 20},
      ],
      [
        {value: "4", label: "4", isNum: true, colSize: 20},
        {value: "5", label: "5", isNum: true, colSize: 20},
        {value: "6", label: "6", isNum: true, colSize: 20},
        {value: "*", label: "*", isNum: false, colSize: 20},
        {value: "/", label: "/", isNum: false, colSize: 20},
      ],
      [
        {value: "7", label: "7", isNum: true, colSize: 20},
        {value: "8", label: "8", isNum: true, colSize: 20},
        {value: "9", label: "9", isNum: true, colSize: 20},
        {value: "√", label: "√", isNum: false, colSize: 20},
        {value: "^", label: "^", isNum: false, colSize: 20},
      ],
      [
        {value: "0", label: "0", isNum: true, colSize: 60},
        {value: "C", label: "Cls", isNum: false, colSize: 20},
        {value: "R", label: "=", isNum: false, colSize: 20},
      ]
    ];

    return touchPad.map((row, rowIndex) => (
      <Row key={rowIndex}>
        {row.map((btn) => (
          <Col key={btn.value} size={btn.colSize}>
            <TouchableOpacity onPress={() => executar(btn.value, btn.isNum)}>
              <Text style={styles.numberBtn}>{btn.label}</Text>
            </TouchableOpacity>
          </Col>
        ))}
      </Row>
    ));
  }

  return (
    <SafeAreaView style={styles.container}>
      
        <header style={styles.header}>
          <Text style={styles.text}>{numView}</Text>
        </header>

        <Grid>{processBtns()}</Grid>

    </SafeAreaView>
  );
}

const styles = {
  container: {
    backgroundColor: "#ffffffff",
  },
  header: {
    backgroundColor: "#000000ff",
    padding: 16,
  },
  text: {
    color: "#ffffff",
    fontSize: 18,
  },
  numberBtn: {
    backgroundColor: "#818181ff",
    padding: 16,
    borderRadius: 8,
    margin: 4,
  },
};
