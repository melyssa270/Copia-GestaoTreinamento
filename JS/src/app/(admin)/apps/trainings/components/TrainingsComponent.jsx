
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { useFetchData } from '@/hooks/useFetchData';
import {
  Form,
  Col,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Pagination,
  Table,
  Row,
  Button,
} from 'react-bootstrap';

const TrainingsComponent = ({title, category, progress, dueDate, status}) => {
    const badgeColor = status === 'Atrasado' ? 'danger' : status === 'Concluído' ? 'success' : 'warning';
    return (
    <Col md={6} lg={4} className="mb-4">
      <Card className="h-100 border-0 shadow-sm">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start mb-2">
            <Badge bg="info" className="text-white">{category}</Badge>
            <Badge bg={badgeColor}>{status}</Badge>
          </div>
          
          <Card.Title className="h5 mb-3">{title}</Card.Title>
          
          <div className="mb-2 d-flex justify-content-between small">
            <span>Progresso</span>
            <span className="fw-bold">{progress}%</span>
          </div>
          <ProgressBar variant="primary" now={progress} style={{ height: '8px' }} className="mb-3" />
          
          <div className="small text-muted mb-3">
            <i className="bi bi-calendar-event me-1"></i> Prazo: {dueDate}
          </div>
        </Card.Body>
        <Card.Footer className="bg-white border-0 pb-3">
          <Button variant={progress === 100 ? "outline-success" : "primary"} className="w-100">
            {progress === 0 ? 'Começar' : progress === 100 ? 'Revisar' : 'Continuar'}
          </Button>
        </Card.Footer>
      </Card>
    </Col>
  );
};

export default TrainingsComponent