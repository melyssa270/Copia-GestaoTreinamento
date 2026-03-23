import React from "react";
import {
  Card,
  Carousel,
  Col,
  Row,
  ProgressBar,
  Button,
} from "react-bootstrap";

import IconifyIcon from "@/components/wrappers/IconifyIcon";

const LastViewed = () => {

  const recentLessons = [
    { id:1, title:"Trabalhando nas alturas", course:"Prevenção de acidentes", progress:75, image:"https://api.dicebear.com/7.x/shapes/svg?seed=react", duration:"12:45"},
    { id:2, title:"Chapiscando parede", course:"Chapiscagem de parede", progress:30, image:"https://api.dicebear.com/7.x/shapes/svg?seed=design", duration:"08:20"},
    { id:3, title:"Uso correto de EPI", course:"Segurança do trabalho", progress:60, image:"https://api.dicebear.com/7.x/shapes/svg?seed=work", duration:"15:10"},
    { id:4, title:"Andaimes", course:"Segurança", progress:40, image:"https://api.dicebear.com/7.x/shapes/svg?seed=work2", duration:"09:20"},
    { id:5, title:"Equipamentos", course:"Construção", progress:10, image:"https://api.dicebear.com/7.x/shapes/svg?seed=work3", duration:"05:20"},
  ];


  const groupSize = 3;
  const slides = [];

  for (let i = 0; i < recentLessons.length; i += groupSize) {
    slides.push(recentLessons.slice(i, i + groupSize));
  }

  return (
    <Row className="mb-4">
      <Col xl={12}>
        <Card className="border-0 shadow-sm">

          <div className="card-header bg-transparent border-0 d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Continuar assistindo</h5>

            <Button
              variant="link"
              className="p-0 text-decoration-none fw-semibold"
              style={{ color: "#dc2626" }}
            >
              Ver histórico
            </Button>
          </div>

          <Card.Body>

            <Carousel
              indicators={false}
              interval={null}
              className="course-carousel"
              prevIcon={
                <IconifyIcon icon="mdi:chevron-left" width={32} color="#dc2626" style={{ left:  '-30px'}}/>
              }
              nextIcon={
                <IconifyIcon icon="mdi:chevron-right" width={32} color="#dc2626" />
              }
            >

              {slides.map((slide, index) => (
                <Carousel.Item key={index}>

                  <Row className="g-4">

                    {slide.map((lesson) => (
                      <Col md={4} key={lesson.id}>

                        <Card className="border-0 shadow-sm h-100">

                          <div className="position-relative">

                            <img
                              src={lesson.image}
                              alt={lesson.title}
                              className="img-fluid rounded-top"
                              style={{
                                width: "100%",
                                height: "160px",
                                objectFit: "cover",
                              }}
                            />

                            <span
                              className="position-absolute bottom-0 end-0 m-2 px-2 py-1 text-white small rounded"
                              style={{ background: "rgba(0,0,0,0.7)" }}
                            >
                              {lesson.duration}
                            </span>

                            <Button
                              className="position-absolute top-50 start-50 translate-middle rounded-circle shadow"
                              style={{
                                width: "48px",
                                height: "48px",
                                background: "#ffffff",
                                border: "none",
                              }}
                            >
                              <IconifyIcon
                                icon="fa6-solid:play"
                                width={16}
                                style={{ color: "#dc2626" }}
                              />
                            </Button>

                          </div>

                          <Card.Body>

                            <small className="fw-semibold" style={{color:"#dc2626"}}>
                              {lesson.course}
                            </small>

                            <h6 className="mt-1 mb-3 fw-semibold">
                              {lesson.title}
                            </h6>

                            <ProgressBar now={lesson.progress} style={{height:"6px"}} />

                            <div className="d-flex justify-content-between mt-3">
                              <small className="text-muted">
                                {lesson.progress}% concluído
                              </small>

                              <Button
                                size="sm"
                                className="rounded-pill px-3"
                                style={{
                                  background:"#dc2626",
                                  border:"none"
                                }}
                              >
                                Continuar
                              </Button>
                            </div>

                          </Card.Body>

                        </Card>

                      </Col>
                    ))}

                  </Row>

                </Carousel.Item>
              ))}

            </Carousel>

          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default LastViewed;