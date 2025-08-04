// src/App.jsx
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, CardBody, Container } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "Nabil"; // Change to "" to test the fallback message

function App() {
  return (
    <Container className="mt-5">
      <Card style={{ width: "22rem", margin: "auto", textAlign: "center", boxShadow: "0 0 12px rgba(0,0,0,0.2)" }}>
        <Image />
        <CardBody>
          <Name />
          <Price />
          <Description />
        </CardBody>
      </Card>

      <div className="text-center mt-4">
        <h4>Hello, {firstName ? firstName : "there"}!</h4>
        {firstName && (
          <img
            src="https://via.placeholder.com/100x100.png?text=👋"
            alt="wave"
            className="mt-2"
          />
        )}
      </div>
    </Container>
  );
}

export default App;
