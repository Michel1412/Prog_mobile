import { useEffect, useState } from "react";
import { Col, Row, Grid } from "react-native-easy-grid";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [lastOpr, setLastOpr] = useState("");
  const [numView, setNumView] = useState("0");


  useEffect(() => { 
    const numWithoutPoint = numView.replaceAll(".", "");
    setNumView(numWithoutPoint.replace(/\B(?=(\d{3})+(?!\d))/g, "."));
  }, [num1, num2, lastOpr, numView]);

  function executar(comand: string, isNum: boolean) {
    if (isNum) {
      handleNumInput(comand);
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
        if (lastOpr != "" && num2 != 0) {
          const preResult = execute();
          setNum1(parseFloat(preResult));
          setNum2(0);
          setNumView(preResult);
        }

        setLastOpr(comand);
        break;

      case "C":
        setNum1(0);
        setNum2(0);
        setLastOpr("");
        setNumView("0");
        break;

      case "R":
        const result = execute();
        setNumView(result);
        setNum1(parseFloat(result));
        setNum2(0);
        setLastOpr("");
        break;
    }
  }

  function handleNumInput(number: string) {
    const numWithoutPoint = numView.replace(".", "");
    let newValue;

    if (lastOpr == "") {
      newValue = num1 == 0 ? number : numWithoutPoint + number;
      setNum1(parseFloat(newValue));

    } else {
      newValue = num2 == 0 ? number : numWithoutPoint + number;
      setNum2(parseFloat(newValue));

    }

    setNumView(newValue);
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

    return result.toString();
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

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffffff",
  },
  header: {
    backgroundColor: "#000000ff",
    padding: 16,
    textAlign: "right",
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
    textAlign: "center",
  },
});
