import "bootstrap/dist/css/bootstrap.css"
import { Container, Row, Col } from "reactstrap"
import AddRent from './AddRent'
import Display from './Display'


function App() {

  return (
    <>
      <Container fluid className="bg-info-subtle min-vh-100 p-3">
        <Row>
          <Col><AddRent /></Col>
        </Row>
        <Row>
          <Col><Display /></Col>
        </Row>
      </Container>
    </>
  )
}

export default App
