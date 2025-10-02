import { Link } from "react-router-dom"
import {
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaPython,
  FaGit,
  FaGithub,
  FaDocker,
  FaAws
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiFlask,
  SiPostgresql,
  SiVercel,
  SiSupabase,
  SiCypress,
  SiTypescript,
  SiGooglechrome,
  SiExpress,
  SiSequelize,
  SiJest
} from "react-icons/si";
import { VscAzure, VscVscode, VscCode } from "react-icons/vsc";
import { CgPerformance } from "react-icons/cg"


const Portfolio = () => {
  return (
    <div className="bg-dark">
      <div className="container">
        <div className="row d-flex justify-content-center">
          <div className="col-md-6">
            <div className="d-flex justify-content-between py-5">
              <a
                href="#about"
                className="fs-5 fw-medium link-offset-2 link-underline link-underline-opacity-0"
                style={{ cursor: "pointer" }}
              >
                About
              </a>
              <a
              href="#skills"
                className="fs-5 fw-medium link-offset-2 link-underline link-underline-opacity-0"
                style={{ cursor: "pointer" }}
              >
                Skills
              </a>
              <a
              href="#projects"
                className="fs-5 fw-medium link-offset-2 link-underline link-underline-opacity-0"
                style={{ cursor: "pointer" }}
              >
                Project
              </a>
              <a
                className="fs-5 fw-medium link-offset-2 link-underline link-underline-opacity-0"
                style={{ cursor: "pointer" }}
              >
                Contact
              </a>
            </div>
          </div>
        </div>

        <div className="py-5">
          <h3 className="display-3 text-light fw-normal">Hi, I'm Divyanshu</h3>
          <h5 className="display-5 text-primary">Full Stack MERN Developer</h5>
          <hr className="text-light" />
          <div className="row">
            <div className="col-md-6">
              <p className="fs-4 fw-light text-light">
                Passionate full-stack developer crafting intuitive digital experiences with modern technologies.
              </p>
              <p className="fs-4 fw-light text-light">
                Specializing in React, Node.js, and MongoDB to build scalable and user-centered applications.
              </p>
              <div className="d-flex">
                <a className="btn btn-success" href="#contact">Contact Me</a>
                <a className="btn btn-primary ms-4">Resume</a>
              </div>
              <div className="d-flex py-4">
                <a
                href="https://github.com/divyanshu40"
                target="blank"
                className="fs-2 fw-medium"
                  style={{cursor: "pointer" }}
                >
                <i className="bi bi-github"></i>
                </a>
                <a
                href="https://www.linkedin.com/in/divyanshu-no-last-name-8b3014214/"
                target="blank"
                  className="fs-2 fw-medium"
                  style={{cursor: "pointer" }}
                >
                  <i className="bi bi-linkedin ms-5"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div id="about">
          <div className="row d-flex justify-content-center">
            <div className="col">
              <p className="fs-2 fw-medium text-center text-light">About Me</p>
              <p className="fs-5 fw-light text-center text-light">
                Hello! I'm Divyanshu, a passionate Full Stack Developer with a love for creating elegant and efficient
                solutions. My journey into web development started with a simple "Hello World" and has since grown into
                a full-fledged passion for building scalable and user-friendly web applications using the MERN stack.
              </p>
              <p className="fs-5 fw-light text-center text-light">
                I thrive on challenges and am constantly learning new technologies to stay at the forefront of the
                industry.
              </p>
            </div>
          </div>
        </div>
        <hr className="text-light"/>
        <div className="py-4 text-light text-center" id="skills">
          <p className="fs-2 fw-medium text-center text-light">Tech Stack</p>
          <p className="fs-5 fw-normal text-light text-center">Technologies and tools I work with</p>
          <div className="row mt-4">
            <div className="col-md-3">
              <FaReact style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">React</p>
            </div>
            <div className="col-md-3">
              <SiNextdotjs style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Next.js</p>
            </div>
            <div className="col-md-3">
              <SiRedux style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Redux</p>
            </div>
            <div className="col-md-3">
              <SiTailwindcss style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Tailwind CSS</p>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-3">
              <FaBootstrap style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Bootstrap</p>
            </div>
            <div className="col-md-3">
              <FaNodeJs style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Node.js</p>
            </div>
            <div className="col-md-3">
              <SiExpress style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Express</p>
            </div>
            <div className="col-md-3">
              <SiJsonwebtokens style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">JWT</p>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-3">
              <SiMongodb style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">MongoDB</p>
            </div>
            <div className="col-md-3">
              <SiMongoose style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Mongoose</p>
            </div>
            <div className="col-md-3">
              <FaPython style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Python</p>
            </div>
            <div className="col-md-3">
              <SiFlask style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Flask</p>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-3">
              <SiPostgresql style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">PostgreSQL</p>
            </div>
            <div className="col-md-3">
              <SiSequelize style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Sequelize</p>
            </div>
            <div className="col-md-3">
              <SiVercel style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Vercel</p>
            </div>
            <div className="col-md-3">
              <SiSupabase style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Supabase</p>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-3">
              <FaDocker style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">CI/CD</p>
            </div>
            <div className="col-md-3">
              <FaAws style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">AWS</p>
            </div>
            <div className="col-md-3">
              <VscAzure style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Azure</p>
            </div>
             <div className="col-md-3">
              <SiTypescript style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Typescript</p>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-3">
              <VscVscode style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">VS Code</p>
            </div>
            <div className="col-md-3">
              <FaGit style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Git</p>
            </div>
            <div className="col-md-3">
              <FaGithub style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">GitHub</p>
            </div>
            <div className="col-md-3">
              <VscCode style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Dev Tools</p>
            </div>
          </div>
          <div className="row my-4">
            <div className="col-md-3">
              <CgPerformance style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Performance</p>
            </div>
             <div className="col-md-3">
              <SiJest style={{ fontSize: "50px"}}/>
              <p className="fs-5 fw-normal">Testing</p>
            </div>
          </div>
        </div>
        <hr className="text-light"/>
        <div className="py-4" id="projects">
          <p className="fs-2 fw-medium text-light text-center">My Projects</p>
          <div className="row py-4">
            <div className="col-md-4">
              <div className="card">
                <img src="https://i.ibb.co/mCPbDY5F/download.jpg" className="img-fluid rounded"/>
                <div className="card-body bg-dark">
                  <p className="fs-3 text-light">Techmart</p>
                  <p className="fs-5 fw-medium text-light">Experience seamless shopping with our cutting-edge platform designed for electronics.</p>
                  <div className="d-flex">
                    <span className="badge rounded-pill bg-secondary">React</span>
                    <span className="badge rounded-pill bg-secondary ms-2">Bootstrap</span>
                    <span className="badge rounded-pill bg-secondary ms-2">node.js</span>
                    <span className="badge rounded-pill bg-secondary ms-2">JWT</span>
                    <span className="badge rounded-pill bg-secondary ms-2">MongoDB</span>
                  </div>
                  <div className="d-flex mt-4">
                    <a href="https://techkart-frontend.vercel.app/" target="blank" className="fs-5 fw-normal link-offset-2 link-underline link-underline-opacity-0" style={{ cursor: "pointer"}}><i className="bi bi-eye"></i> Demo</a>
                    <a href="https://github.com/divyanshu40/techkart-frontend" target="blank" className="fs-5 fw-normal link-offset-2 link-underline link-underline-opacity-0" style={{ cursor: "pointer"}}><i className="bi bi-code-slash ms-4"></i> Code</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <img src="https://i.ibb.co/5gnjS6Wt/project-management.jpg" style={{ height: "200px"}} className="card-img-top"/>
                <div className="card-body bg-dark">
                  <p className="fs-3 fw-medium text-light">Workasna</p>
                  <p className="fs-5 fw-medium text-light">A collaborative project management tool inspired by asna that allows team to coordinate and work together.</p>
                  <div className="d-flex">
                    <span className="badge rounded-pill bg-secondary">React</span>
                    <span className="badge rounded-pill bg-secondary ms-2">Bootstrap</span>
                    <span className="badge rounded-pill bg-secondary ms-2">node.js</span>
                    <span className="badge rounded-pill bg-secondary ms-2">JWT</span>
                    <span className="badge rounded-pill bg-secondary ms-2">MongoDB</span>
                  </div>
                  <div className="d-flex mt-3">
                    <a href="https://workasna-frontend.vercel.app/" target="blank" className="fs-5 fw-medium link-offset-2 link-underline link-underline-opacity-0" style={{ cursor: "pointer"}}><i className="bi bi-eye"></i> Demo</a>
                    <a href="https://github.com/divyanshu40/workasna_frontend" target="blank" className="fs-5 fw-medium link-offset-2 link-underline link-underline-opacity-0" style={{ cursor: "pointer"}}><i className="bi bi-code-slash ms-4"></i> Code</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <img src="https://i.ibb.co/JFcvyHNX/download-1.jpg" className="card-img-top"/>
                <div className="card-body bg-dark">
                  <p className="fs-2 fw-medium text-light">Anvaya</p>
                  <p className="fs-5 fw-medium text-light">An intuitive CRM system designed for lead management with pipeline visualization, automated follow-ups, and detailed analytics.</p>
                  <div className="d-flex">
                    <span className="badge rounded-pill bg-secondary">React</span>
                    <span className="badge rounded-pill bg-secondary ms-2">node.js</span>
                    <span className="badge rounded-pill bg-secondary ms-2">Bootstrap</span>
                    <span className="badge rounded-pill bg-secondary ms-2">MongoDB</span>
                    <span className="badge rounded-pill bg-secondary ms-2">Chart.js</span>
                  </div>
                  <div className="d-flex mt-3">
                    <a href="https://anvaya-crm-frontend-weld.vercel.app/" target="blank" className="fs-5 fw-medium link-offset-2 link-underline link-underline-opacity-0" style={{ cursor: "pointer"}}><i className="bi bi-eye"></i> Demo</a>
                    <a href="https://github.com/divyanshu40/anvaya_CRM_frontend" target="blank" className="fs-5 fw-medium ms-4 link-offset-2 link-underline link-underline-opacity-0" style={{ cursor: "pointer"}}><i className="bi bi-code-slash"></i> Code</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr className="text-light"/>
        <div className="py-4" id="contact">
          <p className="fs-2 fw-medium text-center text-light">Contact</p>
          <p className="fs-5 fw-light text-light text-center">Let's collaborate on something amazing together</p>
          <div className="row">
            <div className="col">
              <div className="card">
                <div className="card-body bg-dark">
                  <p className="fs-3 fw-medium text-light"><i className="bi bi-envelope-fill"></i> Email</p>
                  <p className="fs-5 fw-medium text-light">divyanshuprajapati40@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card">
                <div className="card-body bg-dark">
                  <a href="https://www.linkedin.com/in/divyanshu-no-last-name-8b3014214/" target="blank" className="fs-3 fw-medium link-offset-2 link-underline link-underline-opacity-0" style={{ cursor: "pointer" } }><i className="bi bi-linkedin"></i> Linkedin</a>
                  <p className="fs-5 fw-medium text-light mt-2">Connect on Linkedin</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-light text-light text-center py-4">
        <p className="fs-5 fw-medium text-secondary">&copy; 2025 Divyanshu. All rights reserved.</p>
      </div>
    </div>
  );
};



const PortfolioPage = () => {
  return (
    <Portfolio/>
  )
}

export default PortfolioPage