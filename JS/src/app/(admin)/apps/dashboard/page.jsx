import LastViewed from "./components/LastViewed";
import Progress from "./components/Progress";
import React from 'react'
import ReactApexChart from 'react-apexcharts'
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Carousel,
  CarouselItem,
  Col,
  ProgressBar,
  Row,
} from 'react-bootstrap'

import IconifyIcon from '@/components/wrappers/IconifyIcon'

const brand = {
  primary: '#dc2626',
  light: '#fee2e2',
  soft: 'rgba(220,38,38,0.12)',
}

const overallProgress = 68

const summaryCards = [
  {
    icon: 'solar:medal-ribbons-star-bold-duotone',
    label: 'Cursos concluidos',
    value: '4 de 6',
    note: 'Voce fechou dois modulos nesta semana.',
  },
//   {
//     icon: 'solar:clock-circle-bold-duotone',
//     label: 'Horas estudadas',
//     value: '18h 40m',
//     note: 'Seu tempo medio por sessao subiu 14%.',
//   },
  {
    icon: 'solar:fire-bold-duotone',
    label: 'Sequencia ativa',
    value: '9 dias',
    note: 'Mantenha o ritmo para liberar um selo.',
  },
]

const moduleProgress = [
  {
    title: 'Seguranca em altura',
    tag: 'Trilha principal',
    description: 'Aulas praticas e protocolos de uso de EPI.',
    progress: 82,
    remaining: '2 aulas restantes',
  },
  {
    title: 'Leitura de projeto e medidas',
    tag: 'Em andamento',
    description: 'Interpretacao de planta e escala.',
    progress: 54,
    remaining: '5 aulas restantes',
  },
  {
    title: 'Acabamento e revisao final',
    tag: 'Proximo modulo',
    description: 'Padrao de entrega e controle de qualidade.',
    progress: 21,
    remaining: 'Comeca apos a prova pratica',
  },
]

const focusBreakdownSeries = [38, 27, 21, 14]

const focusBreakdownLabels = [
  'Seguranca',
  'Tecnica',
  'Pratica',
  'Avaliacoes',
]

const focusBreakdownColors = [
  '#dc2626',
  '#ef4444',
  '#f87171',
  '#fca5a5',
]
const DashboardPage = () => {
  return (
    <div className="p-3">
      <h3 className="mb-2">
                    Seu plano de capacitacao esta ganhando ritmo!
                  </h3>

                  <p
                    style={{
                      color: '#64748b',
                      
                    }}
                  >
                    Continue nas trilhas obrigatorias e avance nas aulas praticas
                    para liberar certificados e recomendacoes personalizadas.
                  </p>

                  <div className="d-flex gap-2 mt-3 mb-4">

                    <Button
                      style={{
                        background: brand.primary,
                        border: 'none',
                      }}
                    >
                      Continuar trilha
                    </Button>

                    <Button variant="outline-secondary">
                      Ver cronograma
                    </Button>

                  </div>
                  <Progress/>
                  <LastViewed/>
                  
    </div>
  );
};

export default DashboardPage;
