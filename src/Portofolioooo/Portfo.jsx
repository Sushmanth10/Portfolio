import './CSS/style.css'
import Self from './image/Self.jpeg'
import Self1 from './image/image.png'
import Project1 from './image/Project1.png'
import Project2 from './image/Project2.png'
import Project3 from './image/Project3.png'

function Portfo() {
    return (
        <>
            <header>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" />
            </header>
            <nav className="Nav">
                <h2>Portofolio</h2>
                <span className='navRight' style={{ display: "flex", gap: "5vw" }}>
                    <h5 className='HeaderTags'>Home</h5>
                    <h5 className='HeaderTags'>About</h5>
                    <h5 className='HeaderTags'>Contact</h5>
                    <span>
                        <input className='seachInput' type="text" placeholder='Search' />
                    </span>
                </span>
            </nav>
            <div className='landingPage'>
                <img className='img' src={Self} alt="" />
                <p className='Name'>Sushmanth Katta</p>
                <p className='SelfIntro'>FrontEnd Developer</p>
                <button className='contactMe'>Contact Me</button>
            </div>
            <div className='about'>
                <section className='selfimage'>
                    <img src={Self1} alt="" />
                </section>
                <aside className='aboutText'>
                    <p className='aboutName'>About</p><br />
                    <p className='aboutpara'>B.Tech Computer Science student (JNTUH R22) with strong skills in Data Structures, Algorithms, and <br />
                        Full-Stack Development. Built scalable applications and optimized algorithms by 30%. Passionate <br /> about system design, problem-solving, and building impactful software solutions.</p>
                </aside>
            </div>
            {/* <div className="education">
                <div className="educationRow">
                    <strong>B.Tech in Computer Science Engineering</strong>
                    <span>2022 - 2026</span>
                </div>

                <div className="educationRow">
                    <span>Vijaya Engineering College</span>
                    <span>CGPA: 7.8</span>
                </div>
            </div> */}
            <div className='skills'>
                <p className='skillName'>Technical Skills</p>
                <div className='SkillsDIv'>
                    <div className='div1'>
                        <i id='React1' class="fa-brands fa-react"></i>
                        <p className='fontName'>React</p>
                    </div>
                    <div className='div1'>
                        <i id='JSImage' class="fa-brands fa-square-js"></i>
                        <p className='fontName'>JavaScript</p>
                    </div>
                    <div className='div1'>
                        <i id='htmlImage' class="fa-duotone fa-solid fa-code"></i>
                        <p className='fontName'>Html</p>
                    </div>
                    <div className='div1'>
                        <i id='cssImage' class="fa-brands fa-css3"></i>
                        <p className='fontName'>CSS</p>
                    </div>
                    <div className='div1'>
                        <i id='tailwindImage' class="fa-brands fa-tailwind-css"></i>
                        <p className='fontName'>Tailwind</p>
                    </div>
                    <div className='div1'>
                        <i id='BootStrap' class="fa-brands fa-bootstrap"></i>
                        <p className='fontName'>BootStrap</p>
                    </div>
                    <div className='div1'>
                        <i id='pythonImage' class="fa-brands fa-python"></i>
                        <p className='fontName'>Python</p>
                    </div>
                    <div className='div1'>
                        <i id='javaImage' class="fa-brands fa-java"></i>
                        <p className='fontName'>Java</p>
                    </div>
                    <div className='div1'>
                        <i id='sqlImage' class="fa-duotone fa-solid fa-database"></i>
                        <p className='fontName'>SQL</p>
                    </div>
                    <div className='div1'>
                        <i id='dockerImage' class="fa-brands fa-docker"></i>
                        <p className='fontName'>Docker</p>
                    </div>
                    <div className='div1'>
                        <i id='gitImage' class="fa-brands fa-git-alt"></i>
                        <p className='fontName'>Git Source Control</p>
                    </div>
                    <div className='div1'>
                        <i id='expressImage' class="fa-brands fa-js"></i>
                        <p className='fontName'>Express</p>
                    </div>
                </div>
            </div>
            <div className='ProjDIv'>
                <p className='Projects'>Projects</p>
                <div id='Project'>
                    <section className='Proj1para'>
                        <p>
                            <span style={{ fontSize: "30px" }}>Project 1 &nbsp;</span>
                            <u>Personal Finance & Finance Tracker</u>
                        </p>
                        <p>
                            I developed a Responsive Personal Finance Tracker using HTML5, CSS3, JavaScript, Chart.js, Font Awesome, and LocalStorage. The application helps users track income, expenses, total balance, and transaction count through a clean and interactive dashboard.
                            Users can add, edit, and delete transactions, categorize financial activities, and filter records by category or transaction type. A dynamic Chart.js doughnut chart visualizes expenses by category, making it easier to understand spending patterns. The application also supports Light and Dark themes and stores all transaction data in LocalStorage, ensuring information remains available after a page refresh.
                            The responsive, card-based interface adapts smoothly to mobile, tablet, and desktop screens. Features such as input validation, confirmation prompts, category badges, and Font Awesome icons enhance usability. This project strengthened my skills in JavaScript, DOM manipulation, responsive design, data handling, and data visualization. Future improvements could include budget limits, search functionality, CSV/PDF export, recurring transactions, and cloud-based user authentication.
                        </p>
                        <a href="https://personalfinanceandexpensetracker.vercel.app/" target='_blank' className='ProjectLink'>Demo Link</a>
                    </section>

                    <aside className='ProjectImage'>
                        <img src={Project1} alt="Personal Finance Tracker project preview" />
                    </aside>
                </div>
                <div id='Project'>
                    <section className='ProjectImage'>
                        <img src={Project2} alt="Personal Finance Tracker project preview" />
                    </section>
                    <aside className='Proj1para'>
                        <p>
                            <span style={{ fontSize: "30px" }}>Project 2 &nbsp;</span>
                            <u>Food E-commerce Platform (Foodie Order)</u>
                        </p>
                        <p>
                            Tech Stack: HTML, CSS, JavaScript <br />
                            Built a responsive food e-commerce platform using HTML5, CSS3, and modern JavaScript (ES6+), enabling users to browse menus, filter food categories, manage cart items, and place orders. Implemented dynamic UI components with real-time cart updates and automated calculations for item quantity, subtotal, delivery charges, taxes, and final order total. Used Flexbox and CSS Grid to create a mobile-first responsive design that works smoothly across mobile, tablet, and desktop devices. Added interactive features such as menu filtering, search, quantity selection, add/remove cart items, order history tracking, and smooth checkout animations. Followed modular JavaScript practices and semantic HTML to maintain clean, reusable, and maintainable frontend code. Applied accessibility and performance practices, including keyboard-friendly navigation, optimized assets, and responsive typography. Deployed the static website on GitHub Pages, showcasing version control, clean frontend architecture, and user-centric e-commerce functionality.
                        </p>
                        <a href="https://sushmanth10.github.io/Foodie_order/" target='_blank' className='ProjectLink'>Demo Link</a>
                    </aside>

                </div>
                <div id='Project'>
                    <section className='Proj1para'>
                        <p>
                            <span style={{ fontSize: "30px" }}>Project 3&nbsp;</span>
                            <u>Flip Flop — Memory Card Game</u>
                        </p>
                        <p>
                            I developed a Responsive Personal Finance Tracker using HTML5, CSS3, JavaScript, Chart.js, Font Awesome, and LocalStorage. The application helps users track income, expenses, total balance, and transaction count through a clean and interactive dashboard.
                            Users can add, edit, and delete transactions, categorize financial activities, and filter records by category or transaction type. A dynamic Chart.js doughnut chart visualizes expenses by category, making it easier to understand spending patterns. The application also supports Light and Dark themes and stores all transaction data in LocalStorage, ensuring information remains available after a page refresh.
                            The responsive, card-based interface adapts smoothly to mobile, tablet, and desktop screens. Features such as input validation, confirmation prompts, category badges, and Font Awesome icons enhance usability. This project strengthened my skills in JavaScript, DOM manipulation, responsive design, data handling, and data visualization. Future improvements could include budget limits, search functionality, CSV/PDF export, recurring transactions, and cloud-based user authentication.
                        </p>
                        <a href="https://sushmanth10.github.io/Flip_Flop---Memory-Card-Game/" target='_blank' className='ProjectLink'>Demo Link</a>
                    </section>

                    <aside className='ProjectImage'>
                        <img src={Project3} alt="Personal Finance Tracker project preview" />
                    </aside>
                </div>
            </div>
            <footer class="portfolio-footer">
                <p class="footer-name">Sushmanth Katta — Frontend Developer</p>
                <p class="footer-skills">HTML | CSS | JavaScript | Responsive Design</p>

                <div class="footer-links">
                    <a href="mailto:sushmanth314@email.com">Email Me</a>
                    <a href="https://github.com/Sushmanth10" target="_blank" rel="noopener">GitHub</a>
                    <a href="https://linkedin.com/in/sushmanthk10" target="_blank" rel="noopener">LinkedIn</a>
                </div>
            </footer>
        </>
    )
}
export default Portfo