// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.jpeg';
import agcLogo from './assets/company_logo/agc_logo.jpeg';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.jpeg';

// Education Section Logo's
import glaLogo from './assets/education_logo/rgukt.jpeg';
import bsaLogo from './assets/education_logo/rgukt.jpeg';
import vpsLogo from './assets/education_logo/ele.jpeg';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Web Development Intern",
      company: "INTERNPE",
      date: "June 2025 - July 2025",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
      ],
    },
    {
      id: 1,
      img: agcLogo,
      role: "Machine Leraning Intern",
      company: "Cybergies Pvt Ltd",
      date: "May 15 2025 - June 30 2025",
      desc: "As a Machine Learning Intern at Cybergies Pvt Ltd, I worked on real-time projects involving data preprocessing, model building, and evaluation. I used Python along with libraries such as Pandas, NumPy, and Scikit-learn to clean data and train machine learning models for tasks like prediction and classification. I also learned how to visualize data using Matplotlib and Seaborn, and gained hands-on experience in tuning models to improve their accuracy. This internship helped me strengthen my understanding of core ML concepts and practical problem-solving skills.",
      skills: [
        "Python",
        "Machine Learning Basics",
        "Data Preprocessing and Cleaning (Pandas, NumPy)",
        "Data Visualization (Matplotlib, Seaborn)",
        "Problem Solving",
        "Analytical Thinking",
        "Nueral Network",
      ],
    },
    {
      id: 2,
      img: newtonschoolLogo,
      role: "Java Intern",
      company: "CodeSoft",
      date: "Nov  2024 - Dec 2024",
      desc: "During my internship at Codesoft, I worked on Java-based projects where I practiced core concepts such as object-oriented programming, exception handling, and file operations.I also learned to use basic data structures like arrays, lists, and linked lists to solve logical problems. This internship helped me understand real-time software development workflows and improve my debugging and problem-solving skills.",
      skills: [
        "Core Java (OOPs, Exception Handling, Loops)",
        " MySQL Database Operations",
        "Basic Data Structures (Arrays, Lists, Linked Lists)",
        "Debugging and Code Optimization",
        "Team Collaboration and Problem Solving",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: glaLogo,
      school: "Rajiv Gandhi University Of Knowledge and Technologies, Basar",
      date: "july 2022 - May 2026",
      grade: "9.5",
      desc: "I am currently pursuing a Bachelor of Technology (B.Tech) in Computer Science and Engineering (CSE) at Rajiv Gandhi University of Knowledge Technologies (RGUKT), Basar. I am in my final year (4th year) of study. Throughout my academic journey, I have gained a strong foundation in core computer science subjects such as Data Structures, Algorithms, Operating Systems, Database Management Systems, and Computer Networks. I have also worked on real-world projects that enhanced my skills in programming, web development, and problem-solving. My education at RGUKT has prepared me to take on challenges in both software development and research-oriented roles in the field of technology.",
      degree: "Bachelor of Technology(Computer Science and Enginerring)",
    },
    {
      id: 1,
      img: bsaLogo,
      school: "Rajiv Gandhi University Of Knowledge and Technologies, Basar",
      date: "july 2020 - june 2022",
      grade: "9.44",
      desc: " I completed my Pre-University Course (PUC) at the same institution from 2020 to 2022, where I built a strong foundation in Mathematics, Physics, Chemistry, and basic computing. This integrated six-year program has helped me develop both academic and technical skills. ",
      degree: "Pre-University Course(PUC-1,PUC-2)",
    },
    {
      id: 2,
      img: vpsLogo,
      school: "ZPHS Elukurthy(H)",
      date: "June 2015 - May 2020",
      grade: "10.0",
      desc: "I completed my 10th standard at Zilla Parishad High School (ZPHS), Elukurthy (H), during the academic years 2015 to 2020. My schooling provided me with a strong foundation in core subjects such as Mathematics, Science, and English, and helped build the discipline and learning habits that continue to support my academic journey.",
      degree: "Secondary School of Education",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Real Time Chat-App",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "MongoDB"],
      github:"https://github.com/kavati-poojitha/Realtime-Chat-App",
      webapp: "https://githubprofiledetective.netlify.app/",
    },
    {
      id: 1,
      title: "E-commerce Website",
      description:
        "Developed a fully functional E-commerce website using the MERN Stack (MongoDB, Express.js, React.js, Node.js). The application allows users to browse products, add items to cart, place orders, and securely pay online.",
      image: csprepLogo,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/kavati-poojitha/E-commerce_website",
      webapp: "https://csprep.netlify.app/",
    },
    {
      id: 2,
      title: "Movie Recommendation System",
      description:
        "Designed and implemented a Movie Recommendation System using Machine Learning techniques to suggest movies based on user preferences and behavior. The system leverages content-based filtering, collaborative filtering, and hybrid approaches to deliver personalized movie recommendations.",
      image: movierecLogo,
      tags: ["Python", "NumPy", "Matplotlib", "pandas", "Seaborn","HTML/CSS/JS", "Streamlit", "Kaggle Datasets"],
      github: "https://github.com/codingmastr/Movie-Recommendation-App",
      webapp: "https://movie-recommendation-app-jet.vercel.app/",
    },
    {
      id: 3,
      title: "Restaurant Website",
      description:
        "Developed a Swiggy-like online food delivery platform using a hybrid full-stack approach. The app allows users from multiple Indian states to browse local restaurants, order regional cuisines, and get food delivered to their location.",
      image: npmLogo,
      tags: ["React JS", "Node.js", "NPM", "Validation"],
      github: "https://github.com/kavati-poojitha/Restaurant_website",
      webapp: "https://www.npmjs.com/package/cmtk-email-validator",
    },
    {
      id: 4,
      title: "Text-to-Speech (TTS) Converter",
      description:
        "A Text-to-Speech (TTS) converter is a software application or tool that converts written text into spoken voice output. It uses speech synthesis technology to read digital text aloud, enabling users to hear the content instead of reading it.",
      image: taskremLogo,
      tags: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/codingmastr/Task-Reminder-Tool",
      webapp: "chrome://extensions/?id=kngheeibjnnidhfoomkpnbeghackheci",
    },
    {
      id: 5,
      title: "Calculator",
      description:
        "A Calculator is a software tool or application that performs arithmetic and mathematical operations. It allows users to enter numbers and operations to compute results accurately and quickly. Calculators are used in everyday life, academics, engineering, finance, and more.",
      image: webverLogo,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/codingmastr/Webverse-Digital",
      webapp: "https://webversedigital.com/",
    },
    {
      id: 6,
      title: "Movie Ticket Booking System",
      description:
        "A Movie Ticket Booking System is an application that allows users to browse movies, select showtimes, choose seats, and book tickets online or offline. It streamlines the ticketing process for both users and cinema operators.",
      image: cmLogo,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "Payment Integration"],
      github: "https://codingmasterweb.in/",
      webapp: "https://codingmasterweb.in/",
    },
    {
      id: 7,
      title: "Animal Movement Animation",
      description:
        "This project is a simple yet interactive animal animation system created using HTML, CSS, and JavaScript. It simulates the movement of a dog walking across the screen, providing both visual interest and user control through buttons to start and stop the animation.",
      image: imagesearchLogo,
      tags: ["React JS","CSS", "Javascript"],
      github: "https://github.com/codingmastr/Image-Search-App",
      webapp: "https://imagsearch.netlify.app/",
    },
    {
      id: 8,
      title: "Animated Name Banner with Colorful Particle Effects",
      description:
    "This project is a creative web-based name animation that showcases the user's name (POOJITHA KAVATI) with floating colorful particles. The animation is built using HTML, CSS, and JavaScript (Canvas API) to render visually engaging motion effects",
      image: removebgLogo,
      tags: ["API", "HTML", "CSS", "Javascript"],
      github: "https://github.com/codingmastr/Image-Background-Remover",
      webapp: "https://removeyourbg.netlify.app/",
    },
  ];  