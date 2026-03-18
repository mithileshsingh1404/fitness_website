import React, { useState } from 'react';
import { Container, Row, Col, Card, Modal } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaDumbbell, FaHeartbeat, FaRunning, FaYinYang, FaCheckCircle, 
  FaExclamationTriangle, FaQuoteLeft, FaUsers, FaMusic, 
  FaHandRock, FaFire, FaBiking, FaSwimmer, FaChild, FaBolt
} from 'react-icons/fa';

const programs = [
  {
    title: 'Strength Training',
    description: 'Build muscle and increase your strength with our specialized weightlifting programs.',
    icon: <FaDumbbell size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Strength training involves physical exercises designed to improve strength and endurance. It encompasses weightlifting, calisthenics, and isometrics to enhance muscle toughness and bone density.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
      benefits: ["Lean muscle growth", "Improved metabolism", "Bone density increase", "Injury prevention"],
      sections: [{ title: "The Hypertrophy Focus", content: "Mechanical tension and metabolic stress lead to muscle growth. Our split covers core compound lifts." }],
      tips: ["Form first", "Log your weights", "Warm up properly"],
      extraInfo: [{ title: "Equipment", list: ["Barbell", "Bench", "Rack"] }]
    }
  },
  {
    title: 'Cardio Fitness',
    description: 'Improve your cardiovascular health with high-intensity interval training and cardio sessions.',
    icon: <FaHeartbeat size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Cardio fitness focuses on heart and lung efficiency. Our program blends HIIT and LISS to torch calories and improve VO2 max.",
      image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=1974&auto=format&fit=crop",
      benefits: ["Heart health", "Calorie burn", "Better sleep", "Lower blood pressure"],
      sections: [{ title: "HIIT Protocols", content: "Short bursts of max effort followed by active recovery to spike metabolism." }],
      tips: ["Use HR monitor", "Stay hydrated", "Steady breathing"],
      extraInfo: [{ title: "Equipment", list: ["Treadmill", "HR Strap", "Running Shoes"] }]
    }
  },
  {
    title: 'Endurance',
    description: 'Push your limits and build stamina with our dedicated endurance coaching.',
    icon: <FaRunning size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Endurance training builds stamina for marathons and triathlons, focusing on fatigue-resistant muscle fibers.",
      image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?q=80&w=2074&auto=format&fit=crop",
      benefits: ["Aerobic capacity", "Mental toughness", "Fat oxidation", "Fast recovery"],
      sections: [{ title: "Zone 2 Training", content: "Building a massive aerobic base by training at low intensity for long durations." }],
      tips: ["Consistency is key", "Pace yourself", "Listen to aches"],
      extraInfo: [{ title: "Tools", list: ["GPS Watch", "Hydration pack", "Pacing chart"] }]
    }
  },
  {
    title: 'Yoga & Flexibility',
    description: 'Find balance, flexibility, and inner peace in our relaxing and challenging yoga classes.',
    icon: <FaYinYang size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Yoga integrates physical poses with deep breathing for total body-mind wellness.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop",
      benefits: ["Mobility gains", "Stress reduction", "Postural correction", "Core strength"],
      sections: [{ title: "Vinyasa Flow", content: "Seamlessly stringing postures together using rhythmic breathwork." }],
      tips: ["No comparison", "Breathe deep", "Use props"],
      extraInfo: [{ title: "Essentials", list: ["Yoga mat", "Blocks", "Strap"] }]
    }
  },
  {
    title: 'Crossfit Mastery',
    description: 'High-intensity functional movements that vary daily to challenge your entire body.',
    icon: <FaBolt size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "CrossFit is a lifestyle characterized by safe, effective exercise and sound nutrition. WODs (Workouts of the Day) combine gymnastics, weightlifting, and metabolic conditioning.",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
      benefits: ["Functional strength", "Unparalleled intensity", "Community atmosphere", "Versatility"],
      sections: [{ title: "The WOD Philosophy", content: "Constantly varied movements at high intensity to prepare you for any physical challenge." }],
      tips: ["Master the fundamentals", "Intensity comes later", "Scaling is smart"],
      extraInfo: [{ title: "Gear", list: ["Knee sleeves", "Jump rope", "Grips"] }]
    }
  },
  {
    title: 'Zumba Dance',
    description: 'A fun, high-energy dance workout that feels more like a party than a gym session.',
    icon: <FaMusic size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Zumba is a fitness program that involves cardio and Latin-inspired dance. It's a full-body workout that burns serious calories while having a blast.",
      image: "https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?q=80&w=2070&auto=format&fit=crop",
      benefits: ["Fun cardio", "Coordination", "Whole body toning", "Stress release"],
      sections: [{ title: "Rhythm and Flow", content: "Moving to the beat of Salsa, Merengue, and Reggaeton to keep your heart rate up." }],
      tips: ["Keep moving", "Smile more", "Wear supportive shoes"],
      extraInfo: [{ title: "Needs", list: ["Dance sneakers", "Towel", "Water"] }]
    }
  },
  {
    title: 'Boxing & Combat',
    description: 'Learn the fundamentals of boxing and kickboxing for self-defense and elite conditioning.',
    icon: <FaHandRock size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Combat fitness combines striking techniques with explosive conditioning. Punch, kick, and move your way to a leaner, stronger physique.",
      image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=2070&auto=format&fit=crop",
      benefits: ["Self-defense", "Explosive power", "Shoulder endurance", "Mental focus"],
      sections: [{ title: "Heavy Bag Work", content: "Hitting the bag builds power and conditioning while perfecting your striking technique." }],
      tips: ["Wrap your hands", "Chin down", "Protect your face"],
      extraInfo: [{ title: "Kit", list: ["Gloves", "Hand wraps", "Mouthguard"] }]
    }
  },
  {
    title: 'Pilates Reformer',
    description: 'Focus on core strength, muscle balance, and skeletal alignment using specialized equipment.',
    icon: <FaUsers size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Pilates involves low-impact flexibility and muscular strength and endurance movements. It emphasizes proper postural alignment and core strength.",
      image: "https://images.unsplash.com/photo-1518611012118-29a8d63ee022?q=80&w=2070&auto=format&fit=crop",
      benefits: ["Core stability", "Lean muscles", "Injury rehab", "Better breathing"],
      sections: [{ title: "The Powerhouse", content: "Focusing on the deep abdominal and pelvic floor muscles to support the spine." }],
      tips: ["Small movements matter", "Focus on control", "Quality over quantity"],
      extraInfo: [{ title: "Reform", list: ["Reformer machine", "Magic circle", "Grip socks"] }]
    }
  },
  {
    title: 'Powerlifting Elite',
    description: 'Master the big three: Squat, Bench Press, and Deadlift for ultimate raw strength.',
    icon: <FaFire size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Powerlifting is a strength sport that consists of three attempts at maximal weight on three lifts. It is the ultimate test of human strength.",
      image: "https://images.unsplash.com/photo-1517438984742-1262db08379e?q=80&w=2070&auto=format&fit=crop",
      benefits: ["Maximum strength", "Central Nervous System power", "Dense muscle", "Unyielding discipline"],
      sections: [{ title: "The Big Three Focus", content: "Technical mastery of the Squat, Bench, and Deadlift using RPE and percentage-based training." }],
      tips: ["Listen to your back", "Use a belt", "Rest longer"],
      extraInfo: [{ title: "Lifting", list: ["Singlet", "Wrist wraps", "Chalk"] }]
    }
  },
  {
    title: 'Calisthenics Mastery',
    description: 'Use your own body weight to build an aesthetic and functional masterpiece.',
    icon: <FaChild size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Calisthenics focus on mastering your own body weight. From pull-ups to muscle-ups and planches, you build a sculptural physique through movement.",
      image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop",
      benefits: ["Body control", "Joint health", "Relative strength", "No gear needed"],
      sections: [{ title: "Progressive Overload", content: "Varying leverages and angles to increase resistance without external weights." }],
      tips: ["Perfect pull-up first", "Stay consistent", "Work on mobility"],
      extraInfo: [{ title: "Items", list: ["Pull-up bar", "Parallettes", "Rings"] }]
    }
  },
  {
    title: 'Spinning/Cycling',
    description: 'High-intensity indoor cycling classes that climb hills and sprint to the finish line.',
    icon: <FaBiking size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Spinning is indoor cycling that mimics outdoor terrain. It's a low-impact cardio session that burns high amounts of energy.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
      benefits: ["Low impact", "Leg power", "Calorie burn", "Interval training"],
      sections: [{ title: "The Rhythm Ride", content: "Climbing steep hills and sprinting against high resistance for 45 minutes." }],
      tips: ["Adjust bike height", "Tighten core", "Don't death-grip"],
      extraInfo: [{ title: "Cycle", list: ["Cycling shoes", "Padded shorts", "Water"] }]
    }
  },
  {
    title: 'Swimming Fitness',
    description: 'Zero-impact full-body conditioning that improves lung capacity and tones muscle.',
    icon: <FaSwimmer size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Swimming is one of the few workouts that provides both cardio and resistance without stressing your joints. It's the ultimate therapy and workout.",
      image: "https://images.unsplash.com/photo-1530549387074-d56a992d3fe8?q=80&w=2070&auto=format&fit=crop",
      benefits: ["Total body", "Lung capacity", "Therapeutic", "Zero impact"],
      sections: [{ title: "Stroke Mastery", content: "Improving efficiency in Freestyle and Breaststroke to sustain longer distances." }],
      tips: ["Focus on form", "Exhale underwater", "Use fins"],
      extraInfo: [{ title: "Swim", list: ["Cap", "Goggles", "Kickboard"] }]
    }
  },
  {
    title: 'Mobility & Stretching',
    description: 'Restore your range of motion and fix muscle tightness for better performance.',
    icon: <FaYinYang size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Mobility training is about moving your joints through their full range of motion. It's the difference between being flexible and being strong in those positions.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop",
      benefits: ["Pain reduction", "Better form", "Recovery boost", "Joint longevity"],
      sections: [{ title: "Myofascial Release", content: "Using tools to release deep tissue tension and improve blood flow to tight areas." }],
      tips: ["Go slow", "Breathe through it", "Consistency over pain"],
      extraInfo: [{ title: "Restore", list: ["Foam roller", "Lacrosse ball", "Stretching band"] }]
    }
  },
  {
    title: 'Kettlebell Protocol',
    description: 'Dynamic ballastic training designed to build explosive power and core stability.',
    icon: <FaDumbbell size={40} className="mb-3 text-primary-custom" />,
    fullContent: {
      intro: "Kettlebell training combines strength, cardio, and flexibility. The unique handle design allows for ballistic movements like swings and snatches.",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
      benefits: ["Grip strength", "Posterior chain", "Metabolic hit", "Power develop"],
      sections: [{ title: "The Kettlebell Swing", content: "The ultimate posterior chain exercise. Hinging at the hips to build explosive power." }],
      tips: ["Hinge, don't squat", "Strong core", "Eye on target"],
      extraInfo: [{ title: "Bells", list: ["8kg bell", "16kg bell", "24kg bell"] }]
    }
  }
];

const Programs = () => {
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = (program) => {
    setSelectedProgram(program);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <section id="programs" className="py-5 bg-white">
      <Container className="py-5">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h6 className="text-primary-custom text-uppercase fw-bold tracking-widest letter-spacing-2">Our Programs</h6>
          <h2 className="display-4 fw-bold text-dark mb-3">Explore Our Fitness Classes</h2>
          <div className="mx-auto bg-primary-custom mb-4" style={{ width: '60px', height: '4px' }}></div>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Choose from a wide variety of classes designed to help you reach your maximum potential, regardless of your fitness level.
          </p>
        </motion.div>

        <Row className="g-4">
          {programs.map((program, index) => (
            <Col lg={3} md={6} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="h-100 bg-light text-center p-4 border-0 shadow-sm rounded-4 program-card">
                  <Card.Body className="d-flex flex-column align-items-center justify-content-center">
                    {program.icon}
                    <Card.Title className="fw-bold mb-3 fs-5 text-dark">{program.title}</Card.Title>
                    <Card.Text className="text-muted small">
                      {program.description}
                    </Card.Text>
                    <button 
                      onClick={() => handleOpenModal(program)}
                      className="mt-3 text-primary-custom fw-bold text-uppercase font-sm border-0 bg-transparent hover-primary transition-all p-0"
                    >
                      Discover More <i className="bi bi-arrow-right ms-1"></i>
                    </button>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Discover More - Deep Dive Modal */}
      <Modal 
        show={showModal} 
        onHide={handleCloseModal} 
        size="xl" 
        centered
        scrollable
        contentClassName="modal-content-light border-0 shadow-2xl rounded-4 overflow-hidden"
      >
        <Modal.Header closeButton className="modal-header-light p-4">
          <Modal.Title className="fw-bold text-uppercase d-flex align-items-center gap-3">
            <span className="bg-primary-custom rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
               {selectedProgram && React.cloneElement(selectedProgram.icon, { size: 24, className: 'text-white mb-0' })}
            </span>
            <div>
              <span className="text-primary-custom">{selectedProgram?.title}</span> Deep Dive
              <div className="small text-muted fw-normal text-none fs-6 mt-1">Master Your Potential</div>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0 bg-white">
          {selectedProgram && (
            <div className="program-detail-content">
              {/* Feature Header */}
              <div className="position-relative" style={{ height: '400px', overflow: 'hidden' }}>
                <img 
                  src={selectedProgram.fullContent.image} 
                  className="w-100 h-100 object-fit-cover" 
                  alt={selectedProgram.title} 
                />
                <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.7))' }}></div>
                <div className="position-absolute bottom-0 start-0 p-5 w-100 text-white">
                   <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="display-4 fw-bold mb-2 shadow-text">
                     {selectedProgram.title}
                   </motion.h2>
                   <p className="lead opacity-90 shadow-text">Everything you need to know to take your performance to the next level.</p>
                </div>
              </div>

              <Container className="py-5 px-lg-5">
                <Row className="gy-5">
                  <Col lg={8}>
                    {/* Introduction Section */}
                    <div className="mb-5">
                      <h3 className="fw-bold mb-4 border-start border-5 border-primary-custom ps-3">Overview</h3>
                      <p className="fs-5 text-muted lh-lg first-letter-highlight">
                        {selectedProgram.fullContent.intro}
                      </p>
                    </div>

                    {/* Detailed Content Chunks */}
                    {selectedProgram.fullContent.sections.map((section, idx) => (
                      <div key={idx} className="mb-5 p-4 rounded-4 bg-light shadow-sm">
                        <h4 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                          <FaCheckCircle className="text-primary-custom" /> {section.title}
                        </h4>
                        <p className="text-muted lh-lg mb-0">
                          {section.content}
                        </p>
                      </div>
                    ))}

                    {/* Extra Detailed Info Blocks */}
                    <Row className="gy-4 mb-5">
                      {selectedProgram.fullContent.extraInfo.map((info, idx) => (
                        <Col md={4} key={idx}>
                          <div className="p-3 border rounded-3 h-100 bg-white shadow-sm">
                            <h6 className="fw-bold text-primary-custom mb-3 text-uppercase small tracking-widest">{info.title}</h6>
                            <ul className="list-unstyled mb-0">
                              {info.list.map((item, i) => (
                                <li key={i} className="mb-2 d-flex align-items-start gap-2 fs-7">
                                  <i className="bi bi-dot text-primary-custom"></i>
                                  <span className="text-muted small lh-sm">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </Col>
                      ))}
                    </Row>

                    {/* Quotation Section */}
                    <div className="my-5 p-5 bg-dark rounded-4 text-white text-center position-relative overflow-hidden">
                       <FaQuoteLeft className="position-absolute top-0 start-0 text-white opacity-10" style={{ fontSize: '150px', transform: 'translate(-20%, -20%)' }} />
                       <h3 className="position-relative z-1 card-title fst-italic mb-3">
                         "Physical fitness is not only one of the most important keys to a healthy body, it is the basis of dynamic and creative intellectual activity."
                       </h3>
                       <p className="text-primary-custom fw-bold">— John F. Kennedy</p>
                    </div>

                    {/* Proactive Disclaimer */}
                    <div className="p-4 rounded-4 border border-warning bg-light d-flex gap-3 align-items-start">
                       <FaExclamationTriangle className="text-warning fs-1 mt-1 flex-shrink-0" />
                       <div>
                          <h5 className="fw-bold text-dark">Safety First</h5>
                          <p className="text-muted small mb-0">
                            Always consult with a healthcare professional before starting any new exercise program. If you experience any sharp pain or dizziness, stop immediately.
                          </p>
                       </div>
                    </div>
                  </Col>

                  <Col lg={4}>
                    <div className="sticky-top" style={{ top: '100px' }}>
                      <div className="bg-white p-4 rounded-4 shadow-lg border border-light mb-4">
                         <h5 className="fw-bold mb-3">Key Benefits</h5>
                         <ul className="list-unstyled text-start mb-0">
                           {selectedProgram.fullContent.benefits.map((benefit, i) => (
                             <li key={i} className="mb-3 d-flex align-items-start gap-2">
                               <i className="bi bi-patch-check-fill text-primary-custom fs-5"></i>
                               <span className="text-muted small lh-sm">{benefit}</span>
                             </li>
                           ))}
                         </ul>
                      </div>

                      <div className="bg-primary-custom p-4 rounded-4 text-white shadow-lg">
                         <h5 className="fw-bold mb-3">Expert Tips</h5>
                         <ul className="list-unstyled mb-0">
                           {selectedProgram.fullContent.tips.map((tip, i) => (
                             <li key={i} className="mb-3 d-flex align-items-start gap-2 opacity-90 border-bottom border-white border-opacity-10 pb-2">
                               <i className="bi bi-star-fill small"></i>
                               <span className="small lh-sm">{tip}</span>
                             </li>
                           ))}
                         </ul>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Container>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="modal-footer-light p-4">
          <button className="btn-outline-custom rounded-pill w-100" onClick={handleCloseModal}>
            Return to Programs
          </button>
        </Modal.Footer>
      </Modal>
    </section>
  );
};

export default Programs;
