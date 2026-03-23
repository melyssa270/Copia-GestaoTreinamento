import React from "react";
import ReactApexChart from "react-apexcharts";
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
} from "react-bootstrap";
import { simplePieChartOpts } from "../../../charts/pie/data";

import IconifyIcon from "@/components/wrappers/IconifyIcon";

const brand = {
  primary: "#dc2626",
  light: "#fee2e2",
  soft: "rgba(220,38,38,0.12)",
};

const overallProgress = 68;

const summaryCards = [
  {
    icon: "solar:medal-ribbons-star-bold-duotone",
    label: "Cursos concluidos",
    value: "4 de 6",
    note: "Voce fechou dois modulos nesta semana.",
  },
  //   {
  //     icon: 'solar:clock-circle-bold-duotone',
  //     label: 'Horas estudadas',
  //     value: '18h 40m',
  //     note: 'Seu tempo medio por sessao subiu 14%.',
  //   },
  {
    icon: "solar:fire-bold-duotone",
    label: "Sequencia ativa",
    value: "9 dias",
    note: "Mantenha o ritmo para liberar um selo.",
  },
];

const moduleProgress = [
  {
    title: "Seguranca em altura",
    tag: "Trilha principal",
    description: "Aulas praticas e protocolos de uso de EPI.",
    progress: 82,
    remaining: "2 aulas restantes",
  },
  {
    title: "Leitura de projeto e medidas",
    tag: "Em andamento",
    description: "Interpretacao de planta e escala.",
    progress: 54,
    remaining: "5 aulas restantes",
  },
  {
    title: "Acabamento e revisao final",
    tag: "Proximo modulo",
    description: "Padrao de entrega e controle de qualidade.",
    progress: 21,
    remaining: "Comeca apos a prova pratica",
  },
];

const focusBreakdownSeries = [38, 27, 21, 14];

const focusBreakdownLabels = ["Seguranca", "Tecnica", "Pratica", "Avaliacoes"];

const focusBreakdownColors = ["#dc2626", "#ef4444", "#f87171", "#fca5a5"];

const overallProgressChartOpts = {
  chart: {
    type: "radialBar",
    height: 240,
    sparkline: { enabled: true },
  },
  colors: [brand.primary],
  plotOptions: {
    radialBar: {
      startAngle: -100,
      endAngle: 100,
      hollow: { size: "68%" },
      track: {
        background: brand.light,
      },
      dataLabels: {
        name: { show: false },
        value: {
          offsetY: 4,
          color: "#111",
          fontSize: "26px",
          fontWeight: 700,
          formatter: (v) => `${Math.round(v)}%`,
        },
      },
    },
  },
};

const focusBreakdownChartOpts = {
  chart: {
    type: "donut",
  },
  labels: focusBreakdownLabels,
  colors: focusBreakdownColors,
  legend: { show: false },
  dataLabels: { enabled: false },
  plotOptions: {
    pie: {
      donut: {
        size: "70%",
      },
    },
  },
};

const Progress = () => {
  return (
    <div className="mb-4">
      {/* HERO */}

      <Row className="g-4">

  {summaryCards.map((card) => (
    <Col xl={2} md={4} key={card.label}>
      <Card className="border-0 shadow-sm h-100">
        <CardBody>
          <IconifyIcon
            icon={card.icon}
            className="fs-2 mb-2"
            style={{ color: brand.primary }}
          />

          <small className="text-muted d-block">{card.label}</small>

          <div className="fs-4 fw-bold">{card.value}</div>

          <small className="text-muted">{card.note}</small>
        </CardBody>
      </Card>
    </Col>
  ))}

  {/* CARD COM OS GRAFICOS */}

  <Col xl={8}>
    <Card className="border-0 shadow-sm h-100">
      <CardHeader className="bg-transparent border-0 pb-0">
        <h5 className="mb-0">Progresso do curso</h5>
      </CardHeader>

      <CardBody>

        <Row className="align-items-center">

          <Col md={6}>
            <h6 className="text-muted text-center mb-3">
              Progresso geral
            </h6>

            <ReactApexChart
              options={overallProgressChartOpts}
              series={[overallProgress]}
              type="radialBar"
              height={240}
            />
          </Col>

          <Col md={6}>
            <h6 className="text-muted text-center mb-3">
              Distribuição de estudo
            </h6>

            <ReactApexChart
              options={simplePieChartOpts}
              series={simplePieChartOpts.series}
              type="pie"
              height={240}
            />
          </Col>

        </Row>

      </CardBody>
    </Card>
  </Col>

</Row>

      {/* MODULE PROGRESS */}
    </div>
  );
};

export default Progress;
