export const navItems = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "Education", link: "#education" },
  { name: "Experience", link: "#experience" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Currently building a JS Animation library",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title:
      "Renewable Energy Production Prediction using Hybrid Machine Learning Models",
    des: "Developing a hybrid CNN-LSTM model to forecast solar and wind power generation using historical meteorological data. Implementing data preprocessing, feature engineering, and model training pipelines while benchmarking performance against models like XGBoost and Random Forest. Building a scalable framework to enhance prediction accuracy and support grid stability for renewable energy systems.",
    details: `Tech: Python, TensorFlow, Scikit-learn, Pandas, NumPy & Git`,
    img: "./renewable_energy.png",
    iconLists: ["/python.png", "/tensorflow.svg", "/fm.svg", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink:
      "https://github.com/mihika1110/Renewable-Energy-Production-Prediction-using-Hybrid-Machine-Learning-Models.git",
  },
  {
    id: 2,
    title: "SaveSmart – Expense Tracker App",
    des: "Developing a full-stack expense tracking application to help users manage their finances efficiently. Features include secure login/signup, currency selection, transaction logging, income-expense management, detailed budgeting, customizable user profile, dark theme support, security settings, theme customization, help support, and a scalable backend for secure data storage and efficient transaction management.",
    details: `Tech: Android Studio, Kotlin, Firebase, Jetpack Compose & Figma`,
    img: "/save_smart.png",
    iconLists: ["/python.png", "/tensorflow.svg", "/fm.svg", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/SaveSmartIT.git",
  },
  {
    id: 3,
    title: "Indian Railway Ticket Reservation System",
    des: "Designed and implemented a relational database for a railway reservation system with PNR tracking, waitlist management, multi-class booking, refund processing, ER diagram, normalized schemas, complex SQL queries, procedures, triggers, and indexing for optimized performance. Supported real-world constraints including seat availability, concessions, and cancellation workflows.",
    details: `Tech: MySQL, SQL, Database Design & Figma/Canva`,
    img: "/dbms_railway.jpg",
    iconLists: ["/mysql.png", "/git.svg", "/fm.svg"],
    link: "#",
    demoVideo: "#",
    githubLink:
      "https://github.com/mihika1110/DBMSIndianRailwayTicketRailwaySystem.git",
  },
  {
    id: 4,
    title: "Suika AI (AI-Powered Puzzle Game)",
    des: "Developed an automated version of the Suika Game (Japanese puzzle) using reinforcement learning (Q-learning) to optimize fruit-merging strategies. Engineered physics-based interactions (Pymunk) for realistic collisions and gravity simulation, and built a dynamic GUI (Pyglet) with real-time previews and score tracking. Collaborated in a 5-member team to integrate AI logic with game mechanics.",
    details: `Tech: Python, Pymunk, Pyglet, Reinforcement Learning (Q-learning), Game Development`,
    img: "/suika.png",
    iconLists: ["/python.png", "/re.svg", "/tail.svg", "/ts.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/SuikaAI.git",
  },
  {
    id: 5,
    title:
      "CodeCraft Assistant (AI-Driven Game Development)",
    des: "Developing an AI-powered software solution to automate app development, enabling rapid creation of business-specific applications. Integrating privacy and security features through NLP, LLM, and open-source technologies. Building an autonomous agent for end-to-end development, from coding to testing, including automated test case generation, execution, and feedback.",
    details: `Tech: React, JavaScript, Python, PyTorch, Figma, Vercel & VS Code`,
    img: "/codecraft_assistant.jpg",
    iconLists: ["/python.png", "/next.svg", "/tail.svg", "/ts.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/CodeCraft-Assistant-Crisil.git",
  },
  {
    id: 6,
    title: "Library Management System",
    des: "Developed a program with features like authentication (user login, register), issue book, return book, show available books.",
    details: `Tech: C & VS Code`,
    img: "/library_management.jpg",
    iconLists: ["/c.svg", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/LibraryManagementSystem.git",
  },
  {
    id: 7,
    title: "Two-Pass Assembler and Instruction Set Emulator",
    des: "Implemented a two-pass C++ assembler for a custom instruction set, resolving labels and generating machine code from assembly programs. Developed an instruction-set emulator supporting instruction execution, arithmetic, memory operations, branching, and register manipulation.",
    details: `Tech Stack: C++, Assembly Language, Instruction Set Architecture, Computer Organization`,
    img: "/assembler_emulator.jpg",
    iconLists: ["/cpp.png", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/Two-Pass-Assembler.git",
  },
  {
    id: 8,
    title: "Modbus RS-485 Soil Sensor Service with ML-Based Soil Classification",
    des: "Built an end-to-end soil health monitoring system using a 9-in-1 industrial soil sensor over Modbus RTU/RS-485. Developed a Linux-based C++ daemon on Raspberry Pi for continuous polling, CRC-16 validation, register decoding, and Unix named-pipe IPC, integrated with a Python Flask API, CSV logger, and a Random Forest classifier categorizing soil as Saline, Balanced, Dry, or Acidic, deployed as an auto-restarting systemd service.",
    details: `Tech Stack: C++, Python, Raspberry Pi, Modbus RTU, RS-485, Flask, Random Forest, Pandas, Serial Communications, CRC-16`,
    img: "/modbus_soil_sensor.jpg",
    iconLists: ["/cpp.png", "/python.png", "/flask.svg", "/raspberry-pi.webp", "/linux.svg", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/iot-mini-projects/tree/main/week2",
  },
  {
    id: 9,
    title: "Multi-Node Object Localization System with PIR + Ultrasonic Sensor Fusion",
    des: "Built a real-time indoor object localization system using four ESP32 sensor nodes equipped with PIR and HC-SR04 ultrasonic sensors. Implemented MQTT-based wireless communication to a Rust/Tokio subscriber with weighted sensor-fusion for 2D position estimation, plus a Ratatui terminal dashboard with live node status, sensor time-series, spatial mapping, and automatic WiFi/MQTT reconnection.",
    details: `Tech Stack: Rust, Tokio, Ratatui, ESP32, Arduino, MQTT, Mosquitto, PIR & HC-SR04 Sensors, Sensor Fusion, Multithreading`,
    img: "/multi_node_localization.jpg",
    iconLists: ["/rust.svg", "/arduino.svg", "/mqtt-icon.svg", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/iot-mini-projects/tree/main/week3",
  },
  {
    id: 10,
    title: "LoRa Environmental Monitoring System with Predictive Analytics",
    des: "Built an end-to-end IoT environmental monitoring system using ESP32 and LoRa to collect and transmit real-time temperature, humidity, pressure, air-quality, and wind data. Developed a Flask REST API with asynchronous buffered ingestion, a Streamlit dashboard for live monitoring and weather API validation, a Ridge Regression pipeline for next-reading prediction, and an experimental TensorFlow Lite LSTM model for edge inference.",
    details: `Tech Stack: ESP32, LoRa, Arduino, Python, Flask, Streamlit, Ridge Regression, TensorFlow Lite (LSTM), BME680, MQ-135, Anemometer, Git`,
    img: "/lora_environmental.jpg",
    iconLists: ["/python.png", "/flask.svg", "/arduino.svg", "/tensorflow.svg", "/stream.svg", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/iot-mini-projects/tree/main/week1",
  },
  {
    id: 11,
    title: "Manowealth",
    des: "Developed a web and mobile-based mental wellness platform for the IIT Patna Wellness Center, supporting standardized assessments (PHQ-9, GAD-7, WHO-5) with automated risk categorization, daily mood logs, counseling appointment booking, SOS emergency alerts, anonymous Help-a-Friend reporting, and AI-assisted guidance. Designed secure role-based portals for Students, Faculty, and Counselors with analytics, event management, and confidentiality controls.",
    details: `Tech Stack: Web & Mobile Development, Role-Based Access Control, AI-Assisted Guidance, Analytics`,
    img: "/p1.svg",
    iconLists: ["/re.svg", "/next.svg", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/Manowealth_Capstone.git",
  },
  {
    id: 12,
    title: "WhyBlue - Hybrid Wi-Fi/Bluetooth Networking Daemon",
    des: "Built a high-availability hybrid networking daemon in Rust that seamlessly switches traffic between Wi-Fi and Bluetooth PAN using real-time link-quality metrics. Implemented a server-authoritative FSM, composite transport scoring, and make-before-break handovers with dual transmission and sequence-based deduplication. Developed a concurrent asynchronous architecture with Unix socket IPC and a real-time terminal dashboard.",
    details: `Tech Stack: Rust, Raspberry Pi, Concurrent Programming, Unix Socket IPC, Networking`,
    img: "/whyblue.jpg",
    iconLists: ["/rust.svg", "/raspberry-pi.webp", "/linux.svg", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/iot-mini-projects/tree/main/week5",
  },
  {
    id: 13,
    title: "Real-Time Automatic Number Plate Recognition System",
    des: "Developed a real-time Automatic Number Plate Recognition (ANPR) system on Raspberry Pi, combining YOLOv8-based license plate detection with Tesseract OCR. Designed a vision pipeline incorporating NMS, image enhancement, deskewing, and adaptive thresholding with temporal voting across consecutive frames, Indian license plate validation, and automated CSV logging.",
    details: `Tech Stack: OpenCV, YOLOv8, Tesseract OCR, NumPy, Picamera2, Computer Vision, Regular Expressions`,
    img: "/anpr.jpg",
    iconLists: ["/python.png", "/yolo.svg", "/opencv.png", "/raspberry-pi.webp", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/iot-mini-projects/tree/main/week4",
  },
  {
    id: 14,
    title: "Manowealth Mobile — Student Wellness Platform",
    des: "Built a full-stack React Native (Expo) mobile app and Node.js/Express + MongoDB backend for IIT Patna's Student Wellness Center. Features a 50-question psychosocial wellness survey, daily mood tracking, 24/7 AI chatbot, counseling appointments, anonymous Help-a-Friend reporting, real-time SOS alerts, and role-based dashboards for Students, Counselors, and Super Admins.",
    details: `Tech Stack: React Native, Expo, Node.js, Express, MongoDB, Mongoose, JWT, Cloudinary, Nodemailer`,
    img: "/manowealth_app.png",
    iconLists: ["/re.svg", "/git.svg"],
    link: "#",
    demoVideo: "#",
    githubLink: "https://github.com/mihika1110/Manowealth_Mobile.git",
  },
];

export const testimonials = [
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Frontend Engineer Intern",
    desc: "Assisted in the development of a web-based platform using React.js, enhancing interactivity.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Mobile App Dev - JSM Tech",
    desc: "Designed and developed mobile app for both iOS & Android platforms using React Native.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Freelance App Dev Project",
    desc: "Led the dev of a mobile app for a client, from initial concept to deployment on app stores.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Lead Frontend Developer",
    desc: "Developed and maintained user-facing features using modern frontend technologies.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    url: "https://github.com/mihika1110",
  },
  // {
  //   id: 2,
  //   img: "/twit.svg",
  // },
  {
    id: 2,
    img: "/link.svg",
    url: "https://www.linkedin.com/in/mihika-saxena-b5bb8a28b/",
  },
  {
    id: 3,
    url: "mihika11saxena@gmail.com",
  },
];
