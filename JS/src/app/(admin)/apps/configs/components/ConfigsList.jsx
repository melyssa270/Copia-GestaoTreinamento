 import PageBreadcrumb from '@/components/PageBreadcrumb';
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
import avatar1 from '@/assets/images/users/avatar-1.jpg';
import { Link } from 'react-router-dom';


const ConfigsList = () => {
  return (
    <><Card className="shadow-sm p-4">
      <h4>Configurações de Perfil</h4>
      <hr />
      
      <Form>
        {/* SEÇÃO: DADOS BLOQUEADOS */}
        <img 
        src={avatar1} 
        className="flex-shrink-0 rounded-circle avatar-xxl img-thumbnail me-3" 
        alt='profile-image' 
    />
        <h6 className="text-muted mb-3">Dados Corporativos (Não editáveis)</h6>
        <Row className="mb-4">
            <Col md={6}>
                <Form.Group>
                <Form.Label>Nome Completo</Form.Label>
                <Form.Control type="text" value="João Silva Sauro" readOnly className="bg-light" />
                </Form.Group>
            </Col>
            <Col md={6}>
                <Form.Group>
                <Form.Label>Função</Form.Label>
                <Form.Control type="text" value="Pedreiro" readOnly className="bg-light" />
                </Form.Group>
            </Col>
            <Col md={6}>
                <Form.Group>
                <Form.Label>Aniversário</Form.Label>
                <Form.Control type="text" value="08/10/2003" readOnly className="bg-light" />
                </Form.Group>
            </Col>
            <Col md={6}>
                <Form.Group>
                <Form.Label>Obra</Form.Label>
                <Form.Control type="text" value="Terraços" readOnly className="bg-light" />
                </Form.Group>
            </Col>
            <Col md={6}>
                <Form.Group>
                <Form.Label>Data de admissão</Form.Label>
                <Form.Control type="text" value="12/12/2012" readOnly className="bg-light" />
                </Form.Group>
            </Col>
            <Col md={6}>
                <Form.Group>
                <Form.Label>Telefone</Form.Label>
                <Form.Control type="text" value="(79) 99999-9999" readOnly className="bg-light" />
                </Form.Group>
            </Col>
        </Row>

        {/* SEÇÃO: DADOS EDITÁVEIS */}
        <h6 className="text-muted mb-3">Preferências</h6>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Como prefere ser chamado?</Form.Label>
              <Form.Control type="text" placeholder="Ex: Joãozinho" />
            </Form.Group>
          </Col>
          <Col md={6}>
             <Form.Group className="mb-3">
              <Form.Label>Pronomes</Form.Label>
              <Form.Select>
                <option>Ele/dele</option>
                <option>Ela/dela</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Form.Check 
          type="switch"
          id="notify-switch"
          label="Receber lembretes de treinamentos por e-mail"
          className="mt-3"
        />

        <Button variant="primary" className="mt-4">Salvar Alterações</Button>
      </Form>
    </Card>
        <Card>
            <CardBody className='bg-picture d-flex align-items-center'> 
    {/* d-flex coloca os filhos diretos lado a lado */}
    
    <img 
        src={avatar1} 
        className="flex-shrink-0 rounded-circle avatar-xxl img-thumbnail me-3" 
        alt='profile-image' 
    />
    
    <div>
        <h4 className="mb-0">PQ NOKNVS</h4>
        <p className="mb-0 text-muted">Subtítulo ou cargo</p>
    </div>

</CardBody>
        </Card>
    </>
  )
}

export default ConfigsList