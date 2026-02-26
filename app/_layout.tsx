import { useState } from "react";
import { Col, Row, Grid } from "react-native-easy-grid";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [lastOpr, setLastOpr] = useState("");
  const [numView, setNumView] = useState("0");

  function executar(operador: string, isNum: boolean) {
    if (isNum) {
      const newValue = numView == "0" ? operador : numView + operador
      setNumView(newValue)
      return;
    }

    switch (operador) {
      case "+":

        break;
      case "cls":
        setNum1(0);
        setNum2(0);
        setLastOpr("");
        setNumView("0");
        break;
      case "=":
        
        break;
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      
        <header style={styles.header}>
          <Text style={styles.text}>{numView}</Text>
        </header>

        <Grid>
          <Row>
            <Col>
              <TouchableOpacity onPress={() => executar("1", true)}>
                <Text style={styles.numberBtn}>1</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("2", true)}>
                <Text style={styles.numberBtn}>2</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("3", true)}>
                <Text style={styles.numberBtn}>3</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("+", true)}>
                <Text style={styles.numberBtn}>+</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("-", true)}>
                <Text style={styles.numberBtn}>-</Text>
              </TouchableOpacity>
            </Col>
          </Row>
          <Row>
            <Col>
              <TouchableOpacity onPress={() => executar("4", true)}>
                <Text style={styles.numberBtn}>4</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("5", true)}>
                <Text style={styles.numberBtn}>5</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("6", true)}>
                <Text style={styles.numberBtn}>6</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("*", true)}>
                <Text style={styles.numberBtn}>*</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("/", true)}>
                <Text style={styles.numberBtn}>/</Text>
              </TouchableOpacity>
            </Col>
          </Row>
          <Row>
            <Col>
              <TouchableOpacity onPress={() => executar("7", true)}>
                <Text style={styles.numberBtn}>7</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("8", true)}>
                <Text style={styles.numberBtn}>8</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("9", true)}>
                <Text style={styles.numberBtn}>9</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("9", true)}>
                <Text style={styles.numberBtn}>√</Text>
              </TouchableOpacity>
            </Col>
            <Col>
              <TouchableOpacity onPress={() => executar("9", true)}>
                <Text style={styles.numberBtn}>^</Text>
              </TouchableOpacity>
            </Col>
          </Row>
          <Row>
            <Col size={60}>
              <TouchableOpacity onPress={() => executar("0", true)}>
                <Text style={styles.numberBtn}>0</Text>
              </TouchableOpacity>
            </Col>
            <Col size={20}>
              <TouchableOpacity onPress={() => executar("cls", false)}>
                <Text style={styles.numberBtn}>cls</Text>
              </TouchableOpacity>
            </Col>
            <Col size={20}>
              <TouchableOpacity onPress={() => executar("=", false)}>
                <Text style={styles.numberBtn}>=</Text>
              </TouchableOpacity>
            </Col>
          </Row>
        </Grid>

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
