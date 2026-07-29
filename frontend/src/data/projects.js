export const projects = [
  {
    id: "tyre-lifespan-detection",
    title: "Intelligent Tyre Lifespan Detection",
    shortDescription: "An AI and IoT-based tyre health monitoring system predicting tyre wear and remaining lifespan.",
    description: "Developed an AI and IoT-based tyre health monitoring system using ESP8266, MPU6050, SW-420, and DHT11 to predict tyre lifespan using machine learning and real-time sensor integration, with tyre condition displayed through an OLED interface.",
    imageUrl: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=500&auto=format&fit=crop&q=60",
    technologies: ["IoT", "ESP8266", "MPU6050", "SW-420", "DHT11", "Machine Learning", "OLED Display"],
    githubUrl: "https://github.com/Venkat-y-hub/intelligent-tyre-lifespan-detection",
    liveUrl: "https://tyre-prediction.example.com",
    isFeatured: true,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=1200&auto=format&fit=crop&q=80",
      overview: "An IoT and AI hybrid system that measures temperature, vibration, and road shock telemetry, executing ML classifiers to predict tyre depletion rates.",
      problemStatement: "Sudden tyre bursts and gradual wear cause commercial shipping delays. Real-time monitoring provides preventative maintenance schedules before dangerous road incidents.",
      architectureDescription: "Telemetry parameters collected by ESP8266 from the MPU6050 accelerometer, SW-420 shock, and DHT11 sensor are parsed and classified. Status outputs are pushed to an OLED screen.",
      workflow: [
        "Sensors capture wheel vibration, shock, and temperature anomalies.",
        "ESP8266 streams telemetry inputs to the classification pipeline.",
        "Machine Learning model predicts remaining operational tyre wear levels.",
        "Real-time alerts display status classification on an OLED panel."
      ],
      dataset: "IoT sensor streams measuring vibration levels and temperature correlations.",
      features: [
        "Real-time sensor telemetry processing via ESP8266 microcontrollers",
        "Multi-sensor fusion integrating vibration, shock, and temperature",
        "OLED diagnostic readouts for instant on-wheel feedback",
        "Low-latency predictive warning flags"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Integrating cellular GSM transceivers to route telemetry data directly to cloud fleet monitoring databases."
    }
  },
  {
    id: "enterprise-rag",
    title: "Enterprise Document Intelligence System using RAG",
    shortDescription: "A GenAI-powered search engine allowing natural language question answering over PDF databases.",
    description: "Developed a GenAI-powered document intelligence system using LangChain, FAISS, Hugging Face Embeddings, and LLMs to enable natural language question answering over enterprise PDF documents. Implemented document ingestion, semantic text chunking, vector search, prompt engineering, and Retrieval-Augmented Generation (RAG) to deliver accurate, context-aware responses while reducing hallucinations. Built an interactive Streamlit application with support for document upload, semantic search, and intelligent knowledge retrieval.",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60",
    technologies: ["Generative AI", "LangChain", "FAISS", "Hugging Face", "LLMs", "RAG", "Streamlit", "Python"],
    githubUrl: "",
    liveUrl: "http://localhost:8501",
    isFeatured: true,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80",
      overview: "A business document parser and semantic retriever mapping search questions directly to paragraph references inside thousands of PDF documents.",
      problemStatement: "Keyword searches fail to find contextually relevant information across scattered policy sheets and manuals, costing operations hours of manual reading.",
      architectureDescription: "PDF pages are parsed, divided into semantic chunks, and embedded via Hugging Face. Embeddings index inside FAISS vector databases. Search inputs retrieve matching contexts which are processed by generative models inside Streamlit workspaces.",
      workflow: [
        "User uploads multi-page PDF documents to the Streamlit workspace.",
        "Ingestion pipelines clean text and partition it into semantic chunks.",
        "Hugging Face embeddings index text vectors in a local FAISS store.",
        "Queries retrieve nearest context blocks via cosine distance matching.",
        "Generative LLMs compile answers with clear document page citations."
      ],
      dataset: "Secured corporate manuals, guidelines, and PDF knowledge catalogs.",
      features: [
        "Semantic layout splitters protecting paragraph context boundaries",
        "Vector indexing powered by lightweight, highly performant FAISS local structures",
        "Prompt template constraints minimizing hallucination rates",
        "Interactive Streamlit interface with document upload capabilities"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Adding hybrid indexing (BM25 keyword matching + dense vector embeddings) to optimize searching for code names and product IDs."
    }
  },
  {
    id: "ai-tuition-platform",
    title: "AI-Powered Tuition Management & Online Learning",
    shortDescription: "An AI-assisted tuition management application streamlining class scheduling and student dashboard access.",
    description: "Developed an AI-assisted tuition management application using Claude AI to streamline online learning and student administration. Implemented automated class scheduling with direct integration to Google Meet, Zoom, and Microsoft Teams, along with fee management, class reminders, and notification features. Enabled students to access live sessions, track payment details, and receive timely alerts.",
    imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=500&auto=format&fit=crop&q=60",
    technologies: ["Claude AI", "Google Meet API", "Zoom API", "MS Teams", "FastAPI", "React", "Automated Scheduling"],
    githubUrl: "",
    liveUrl: "https://tuition.example.com",
    isFeatured: false,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&auto=format&fit=crop&q=80",
      overview: "An automated management portal connecting tutors and pupils with calendar tracking, reminder triggers, and classroom linkages.",
      problemStatement: "Scheduling conflicts, manual meeting creation, and delayed fee reminders create operational overheads for learning centers.",
      architectureDescription: "Built on a FastAPI server that integrates with Zoom and Google Meet APIs to generate dynamic session links. Claude AI generates personalized feedback messages and schedules alerts.",
      workflow: [
        "Tutor schedules a course session inside the student dashboard.",
        "System creates Meet/Zoom sessions and updates calendars.",
        "Automated alerts broadcast schedules and fee notifications.",
        "Students access live workspaces and trace transaction records."
      ],
      dataset: "Student transaction logs, scheduling records, and automated class calendars.",
      features: [
        "Direct integration with Google Meet, Zoom, and MS Teams",
        "Automated class reminder alerts and SMS/email notifications",
        "Transaction dashboard to monitor and verify payments",
        "Intelligent scheduling logic to prevent time clashes"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Integrating interactive whiteboard segments that use WebSockets for real-time collaboration."
    }
  },
  {
    id: "ats-resume-analyzer",
    title: "AI-Powered Resume Tracker and ATS Analyzer",
    shortDescription: "An AI-powered ATS resume analyzer evaluating profiles against job descriptions.",
    description: "Developed an AI-powered ATS resume analysis system using Google Gemini API to evaluate resumes against job descriptions and provide ATS scores, skill-gap analysis, and personalized improvement suggestions. Implemented resume-job matching, cover letter generation, and application tracking features.",
    imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&auto=format&fit=crop&q=60",
    technologies: ["Google Gemini API", "Python", "React", "PDF Parser", "ATS Scoring", "FastAPI"],
    githubUrl: "https://github.com/Venkat-y-hub/ATSresumetracker",
    liveUrl: "https://ats-analyzer.example.com",
    isFeatured: true,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&auto=format&fit=crop&q=80",
      overview: "An intelligence portal auditing resume PDF files, evaluating alignment with job posts, and extracting target skills.",
      problemStatement: "Job seekers are frequently screened out by Applicant Tracking Systems due to formatting bugs or missing core keywords.",
      architectureDescription: "PDF text is parsed and sent alongside target job descriptions to Google Gemini API. Gemini extracts matching metrics, outlines missing keywords, and compiles a clean ATS report.",
      workflow: [
        "Applicant uploads their CV and inserts job description terms.",
        "FastAPI backend extracts text layers from the uploaded PDF.",
        "Google Gemini API audits text alignment and constructs evaluations.",
        "Interface presents match percentages, keyword suggestions, and custom cover letters."
      ],
      dataset: "Recruiter checklists and vacancy posting structures.",
      features: [
        "ATS score predictions with breakdown reports",
        "Personalized skill gap recommendations",
        "Automated cover letter generator customized per job application",
        "Application state tracking tracker"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Adding batch uploads, allowing recruitment teams to run screening evaluations over dozens of CVs."
    }
  },
  {
    id: "farmly",
    title: "Farmly – Fresh from Farm to Family",
    shortDescription: "A scalable B2B & B2C digital marketplace connecting farmers, vendors, and delivery riders.",
    description: "Developed a scalable, production-ready B2B & B2C digital marketplace connecting farmers, vendors, delivery riders, and customers using FastAPI (Python) and Flutter (Dart). Engineered a robust PostgreSQL schema, JWT-based role-based access control (RBAC), shopping cart checkout flows, and automated API integration test suites. Implemented five distinct interactive dashboards (Customer, Farmer, Vendor, Rider, Admin), and configured Docker containerization and serverless Vercel deployment with edge CDN caching.",
    imageUrl: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=500&auto=format&fit=crop&q=60",
    technologies: ["FastAPI", "Flutter", "PostgreSQL", "JWT", "Docker", "Vercel", "B2B/B2C Marketplace"],
    githubUrl: "https://github.com/Venkat-y-hub/Farmly",
    liveUrl: "https://farmly-app.example.com",
    isFeatured: true,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=1200&auto=format&fit=crop&q=80",
      overview: "An agricultural supply-chain portal coordinating harvest listings, vendor orders, logistics tracking, and delivery handshakes.",
      problemStatement: "Intermediary brokers decrease profit margins for small farmers and increase retail product prices for buyers.",
      architectureDescription: "Flutter mobile applications interface with a FastAPI backend. Transactions write to PostgreSQL databases. Access levels are guarded by JWT tokens across 5 interactive dashboards.",
      workflow: [
        "Farmers catalog crop details and price structures on their portals.",
        "Vendors purchase items, triggering logistics notifications.",
        "Delivery riders accept tasks and coordinate route handshakes.",
        "Admin panel validates transaction cycles and logs metrics."
      ],
      dataset: "Agricultural product pricing databases and logistics routing logs.",
      features: [
        "JWT role-based access control across five user groups",
        "PostgreSQL schema modeling complex transaction flows",
        "Automated integration testing for backend endpoints",
        "Docker setup with serverless edge caching"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1589923188900-85dae44094ad?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Integrating AI crop-yield predictor models that process weather telemetry and historical soil logs."
    }
  },
  {
    id: "diabetes-prediction",
    title: "Diabetes Prediction",
    shortDescription: "A classification model predicting diabetes using patient health parameters.",
    description: "Developed a classification model to predict diabetes using patient health parameters such as glucose level, BMI, and age. Applied machine learning algorithms and evaluated model performance using accuracy metrics.",
    imageUrl: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=500&auto=format&fit=crop&q=60",
    technologies: ["Python", "Scikit-learn", "Classification", "Predictive Analytics", "Data Preprocessing"],
    githubUrl: "",
    liveUrl: "https://diabetes-prediction.example.com",
    isFeatured: false,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=1200&auto=format&fit=crop&q=80",
      overview: "An ML model that parses glucose, age, and body mass indicators to classify diabetes risks, assisting clinical health checks.",
      problemStatement: "Delayed identification of pre-diabetic indicators increases long-term health complications.",
      architectureDescription: "Data is cleaned and scaled using Scikit-learn. Binary classifiers (Logistic Regression, SVM) evaluate risk indices, outputting prediction labels.",
      workflow: [
        "Patient health parameters are uploaded to the classifier.",
        "Pipelines scale features and pre-process dataset entries.",
        "Scikit-learn classification models analyze indicators.",
        "Model outputs risk warnings with probability scores."
      ],
      dataset: "PIMA Indian Diabetes Dataset containing clinical diagnostic data.",
      features: [
        "Data cleaning and features scaling configurations",
        "Comparative validation across SVM and Logistic models",
        "Feature importance scoring displaying dominant risk factors",
        "Fast inference cycles"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Incorporating deep learning dense networks to evaluate large, multi-hospital records database."
    }
  },
  {
    id: "assembly-line-nlp",
    title: "NLP-based Assembly Line Optimization",
    shortDescription: "An NLP system analyzing manufacturing logs to identify production bottlenecks.",
    description: "Developed an NLP-based system to analyze manufacturing logs and identify production bottlenecks. Applied text preprocessing and machine learning techniques to improve assembly line efficiency.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&auto=format&fit=crop&q=60",
    technologies: ["NLP", "Text Preprocessing", "Machine Learning", "Manufacturing Logs", "Python"],
    githubUrl: "",
    liveUrl: "https://nlp-assembly.example.com",
    isFeatured: false,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&auto=format&fit=crop&q=80",
      overview: "An anomaly parser mining raw logs from assembly lines, extracting failure terms, and mapping logs to machine IDs.",
      problemStatement: "Industrial equipment logs contains thousands of unstructured strings, making manual fault analysis slow.",
      architectureDescription: "Log lines are tokenized, preprocessed (removing noise, lemmatization), and vectorized. Classification algorithms categorize errors to reveal machine failures.",
      workflow: [
        "Collect unstructured industrial log streams.",
        "Preprocess logs using NLTK/SpaCy pipelines.",
        "Model categorizes severity levels and machinery references.",
        "Dashboard displays machinery bottlenecks and failure rates."
      ],
      dataset: "Manufacturing log histories containing machinery error descriptions.",
      features: [
        "Unstructured text parsing and normalization pipelines",
        "Fault categorization algorithm mapping components",
        "Drill-down charts pointing to machine downtime bottlenecks",
        "Regex-based search tags"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Training transformer-based token classifiers (NER) to isolate machine serial keys directly from text."
    }
  },
  {
    id: "crop-analysis",
    title: "Pepper, Potato, and Tomato Analysis",
    shortDescription: "A computer vision image classification model identifying crop types and agricultural health.",
    description: "Created an image classification model to identify crop types using computer vision techniques. Used deep learning models to analyze plant images and assist in agricultural monitoring.",
    imageUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?w=500&auto=format&fit=crop&q=60",
    technologies: ["Computer Vision", "Deep Learning", "CNN", "Image Classification", "Agricultural Monitoring"],
    githubUrl: "https://github.com/Venkat-y-hub/plant-pest-detection-deep-learning",
    liveUrl: "https://crop-analysis.example.com",
    isFeatured: false,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?w=1200&auto=format&fit=crop&q=80",
      overview: "A computer vision assistant scanning crop leaves, categorizing species, and analyzing leaf health indicators.",
      problemStatement: "Manual monitoring of crop patches is labor-intensive, delaying diagnostic warnings of crop leaf decay.",
      architectureDescription: "Utilizes convolutional neural network (CNN) architectures to parse crop leaves images and categorize them into species classes.",
      workflow: [
        "User uploads leaf images of tomato, pepper, or potato crops.",
        "Image preprocessing rescales and normalizes color channels.",
        "CNN classifies the plant species and flags potential decay.",
        "Insights show recommended agronomist action guides."
      ],
      dataset: "Open-source crop diagnostics dataset with leaf species catalogs.",
      features: [
        "Multi-class leaf categorization algorithm",
        "Color histogram analysis to detect chlorosis (yellowing)",
        "Quantized model weights for mobile devices",
        "Robust validation pipelines"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Integrating drone aerial multispectral data to scale crop assessments over large fields."
    }
  },
  {
    id: "brain-tumor-detection",
    title: "Brain Tumor Detection",
    shortDescription: "A deep learning CNN model detecting brain tumors from MRI scans.",
    description: "Developed a deep learning model to detect brain tumors from MRI scan images. Used image preprocessing and convolutional neural networks for accurate medical image classification.",
    imageUrl: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=500&auto=format&fit=crop&q=60",
    technologies: ["Deep Learning", "CNN", "Medical Imaging", "TensorFlow", "Image Preprocessing"],
    githubUrl: "https://github.com/Venkat-y-hub/brain-tumor-detection-cnn",
    liveUrl: "https://brain-tumor.example.com",
    isFeatured: false,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1200&auto=format&fit=crop&q=80",
      overview: "A medical scan classifier identifying brain tumor boundaries from diagnostic MRI slices.",
      problemStatement: "Manual diagnostics of MRI scans is time-consuming and introduces potential diagnostic delays.",
      architectureDescription: "CNN models built using TensorFlow process 2D MRI slices, outputting binary tumor classification results.",
      workflow: [
        "MRI slices are preprocessed and cropped to focus on brain borders.",
        "CNN scans spatial parameters to identify abnormality regions.",
        "Model outputs classification labels indicating tumor flags.",
        "Diagnostic indicators highlight coordinates of interest."
      ],
      dataset: "Public Kaggle MRI Brain Tumor dataset.",
      features: [
        "Rescaling, cropping, and contrast normalization image pipelines",
        "Deep convolutional networks optimized for tumor pattern recognition",
        "Validation checks minimizing false-negative classifications",
        "Fast server-side prediction rendering"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Adding Grad-CAM heatmap overlays illustrating exactly where the model detects abnormal tissue."
    }
  },
  {
    id: "blinkit-sales-dashboard",
    title: "Blinkit Sales Analysis Dashboard",
    shortDescription: "An interactive Power BI dashboard analyzing sales, product performance, and revenue trends.",
    description: "Developed an interactive Power BI dashboard to analyze Blinkit sales data, customer behavior, product performance, and revenue trends using data visualization and KPI tracking.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60",
    technologies: ["Power BI", "Data Visualization", "KPI Tracking", "Business Intelligence", "DAX"],
    githubUrl: "",
    liveUrl: "https://blinkit-dashboard.example.com",
    isFeatured: false,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80",
      overview: "An executive-level dashboard presenting key commercial statistics for e-grocery sales.",
      problemStatement: "High transaction volumes make it difficult to identify revenue leaks, underperforming categories, and local customer demands.",
      architectureDescription: "Data tables are modeled in Power BI, mapping channels and products. Custom DAX queries evaluate margins, average order sizes, and sales velocities.",
      workflow: [
        "Extract raw sales data and load it into Power Query.",
        "Perform ETL operations to normalize attributes.",
        "Establish relational schemas connecting orders and clients.",
        "Create DAX equations calculating sales indicators.",
        "Publish interactive visuals with filtering capabilities."
      ],
      dataset: "Anonymized grocery transaction records detailing purchases.",
      features: [
        "Executive summaries of sales, orders, and item metrics",
        "Product performance categorization tracking high-margin goods",
        "DAX indicators measuring year-over-year revenue indices",
        "Dynamic filtering by store location, size, and category"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Connecting streaming databases to showcase live order volume fluctuations."
    }
  },
  {
    id: "student-dashboard",
    title: "Student Personal and Course Details Dashboard",
    shortDescription: "A Power BI and Excel dashboard tracking student course records and academic scores.",
    description: "Created a dashboard to manage and visualize student personal details, course information, attendance, and academic performance using Power BI/Excel for efficient data analysis.",
    imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=500&auto=format&fit=crop&q=60",
    technologies: ["Power BI", "Excel", "Data Analysis", "Student Portals", "ETL"],
    githubUrl: "",
    liveUrl: "https://student-dashboard.example.com",
    isFeatured: false,
    details: {
      bannerUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&auto=format&fit=crop&q=80",
      overview: "An academic tracker dashboard providing institutions with drill-down statistics on student attendance, scores, and registration timelines.",
      problemStatement: "Scattered spreadsheets delay early warning flags for students missing classes or failing modules.",
      architectureDescription: "Excel rosters are parsed and loaded into Power BI. Calculations generate attendance rates and score distributions.",
      workflow: [
        "Gather student rosters and grade spreadsheets.",
        "Clean, join, and structure datasets in Excel.",
        "Import tables to Power BI for dashboard construction.",
        "Visual gauges highlight grade stats and attendance flags."
      ],
      dataset: "Institutional mock databases tracking student attendance and grades.",
      features: [
        "Real-time attendance warnings highlighting absenteeism risk levels",
        "GPA distributions charts mapping classroom performance benchmarks",
        "Course enrollment filters parsing departments and semesters",
        "Clean Excel spreadsheets integration"
      ],
      screenshots: [
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60"
      ],
      futureScope: "Adding predictive models that estimate overall final GPA based on mid-semester exam scores."
    }
  }
];
