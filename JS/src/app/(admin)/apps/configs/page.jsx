import { Col, Row } from 'react-bootstrap';
import ConfigsList from './components/ConfigsList';

const Configs = () => {
  return <>
    <Row>
      <Col xs={12} md={12}>
        <ConfigsList />
      </Col>
    </Row>
  </>;
}

export default Configs