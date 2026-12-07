import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return [
    <>
    
    <div className='cotainer m-4 p-5'>
  <div className='row align-items-center'>
  
  <div className='col-lg-6'>
<h1 className="fw-bold mb-3" >I'm a Web Developer Supraja M</h1>
<hr style={{ width: "90px", height: "3px", background: "#f00808", border: "none" }} />
<p className='mt-3'>
  I am a B.Tech Computer Science graduate with hands-on experience in developing responsive,
   interactive, and visually appealing static as well as dynamic web pages. Skilled in HTML,
    CSS, JavaScript, and modern frontend frameworks such as React.js/Angular, I have worked
     on projects that emphasize both functionality and user experience. My expertise lies in
      creating web applications that are optimized for performance, accessibility,
       and cross-device compatibility, ensuring seamless usage across desktops, tablets, and 
       mobile devices. Along with strong knowledge of UI/UX principles, I am proficient in 
       using tools like Git/GitHub for version control and collaboration.
     </p>
         <Link to="/about"><button className="btn btn-danger mt-3 px-4 py-2">Download Resume</button></Link>
 
    </div>

    <div className='col-lg-6'>
  <img src='https://nuixingeniousinfotech.com/wp-content/uploads/2024/04/web-development-image-01.png'></img>
</div>
</div>
</div>

<div class="col-lg-12">
<div class="row text-align centre">
    <div class="col-lg-12"  >
  <h2 class="abotdiv">About Me </h2>
  <p class="pardiv">I have completed my bachelors degree in computer science engineering</p>
 <div class="underline"></div>
</div>
<div class="col-lg-6">
 <img class="imgsecdiv" src="https://static.vecteezy.com/system/resources/thumbnails/006/697/635/small/seo-web-development-software-coding-and-programming-on-application-in-laptop-computer-devices-with-script-language-testing-and-graphical-icons-vector.jpg"></img>
</div>
  
    <div class="col-lg-6 p-5">
  <h2>Developing with passion while Exploring the World.</h2>

  <div class="row">
    <div class="col-lg-6"  >
  <p>As a graduade student from the gitam university bangalore, where I obtained bachelor of technology in computer science and engineering.
    with strong expertise in frontend development, specializing in HTML, CSS, JavaScript, and modern frameworks like React.js/Angular. 
    Skilled in building responsive, interactive, and user-friendly web applications with a focus on performance and clean design.</p> 
   <p> Proficient in version control (Git/GitHub) and familiar with UI/UX principles to deliver intuitive digital experiences. 
    Quick learner with problem-solving abilities and a passion for adapting to new technologies in the ever-evolving web development landscape.</p>
<Link to="/about"><button className="btn btn-danger mt-3 px-4 py-2">More</button></Link>
    </div>
    <div class="col-lg-6">
    
<p>Have an handson experience in developing responsive static as well as dynamic web pages I have worked on projects that emphasize both functionality and
     user experience. My expertise lies in creating web applications that are optimized for performance, accessibility, and cross-device compatibility,
      ensuring seamless usage across desktops, tablets, and mobile devices. Along with strong knowledge of UI/UX principles,</p>
      <p> I am proficient in using tools like Git/GitHub for version control and collaboration. With a passion for frontend technologies, 
       I continuously enhance my skills by exploring modern trends and frameworks, 
    enabling me to build scalable and maintainable solutions that meet both business and user needs.</p>
  
   </div>
 </div>
 </div>
 </div>
 </div>
    
    <section class="services">
    <h2>What Services I'm Providing</h2>
    <p class="subtitle">Having an Experience to develop a website from the scratch </p>
    <div class="underline"></div>

    <div class="service-cards">

      <div class="card">
        <div class="icon-circle">
          <i class="fas fa-layer-group"></i>
        </div>
        <h3>UI/UX Design</h3>
        <p>
          A UI/UX designer creates user-friendly and engaging digital products by focusing on both User Interface (UI) and User Experience (UX). 
  UX designers focus on the overall journey, functionality, and structure of a product to ensure it meets user needs and is intuitive, 
  while UI designers focus on the visual and interactive aspects, including the look, feel, and layout of the interfaces users interact with. 
  Together, they ensure a product is both enjoyable to use and visually appeling</p>
        <div class="arrow">
          <i class="fas fa-arrow-right"></i>
        </div>
      </div>

      <div class="card">
        <div class="icon-circle">
          <i class="fas fa-bullhorn"></i>
        </div>
        <h3>Digital Marketing</h3>
        <p>
          Digital marketing is the process of promoting and selling products and services using online-based digital technologies like the internet, mobile devices, and 
    digital media platforms. It encompasses various tactics such as search engine optimization (SEO), social media marketing, email campaigns, content marketing,
     and online advertising to connect with target audiences, drive brand awareness, generate leads, and foster customer loyalty. 
     Digital marketing offers measurable results, personalized messaging, and broad reach compared to traditional marketing, making it a powerful tool for
      businesses to engage with customers where they spend their time—online. 
        </p>
        <div class="arrow">
          <i class="fas fa-arrow-right"></i>
        </div>
      </div>

      <div class="card">
        <div class="icon-circle">
          <i class="fas fa-desktop"></i>
        </div>
        <h3>Web Development</h3>
        <p>
         Web development is the process of creating and maintaining websites and web applications that run on the internet.
   It involves both technical and creative problem-solving, covering aspects like front-end (user interface and interaction),
    back-end (server-side logic and databases), and full-stack (both front-end and back-end) development. 
    Key technologies include HTML, CSS, and JavaScript for building interactive and responsive web pages. </p>
        <div class="arrow">
          <i class="fas fa-arrow-right"></i>
        </div>
      </div>

    </div>
  </section>

<div class="col-log-12">
      <div class="vidiv">
        <img src="https://media.journoportfolio.com/support/Screenshot_2022-11-12_at_21.14.23.jpg"></img>
      </div>
    </div>

    
    <div class="row d-flex justify-content-center">
<div class="portdiv">
  <h2>My Portfolio</h2>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
</div>
</div>
<div class="col-lg-12">
  <div class="row">
<div class="col-lg-4">
  <img class="websitdiv" src="https://cdn.dribbble.com/userupload/19253362/file/original-64ad970794cbc794fa17c329ad363833.png?resize=400x0"></img>
</div>
<div class="col-lg-4">
  <img class="websitdiv" src="https://www.grahamfoster.co.uk/wp-content/uploads/2020/12/SCMM-website-design.jpg"></img>
</div>
<div class="col-lg-4">
<img class="websitdiv" src="https://www.flexboxdigital.com.au/wp-content/uploads/2023/11/web-design.jpg"></img>
</div>
</div>
</div>

<div class="col-lg-12 clintbgdiv">
 <div class="row">
   <div class="clintdiv">
 <h2>What My Clients Says</h2>
 <p>**Professionalism, Timely Delivery,  and the tangible results**</p>
 </div>
 <div class="underline"></div>
 <div class="container">
   <div class="row">
     <div class="col-lg-4">
       <div class="articldiv">

      <p>"Easy your websites are to update and manage," "never have any problem at all"."A pleasure to work with," "clear explanations," "responsive," </p>
      <p>John Doe</p>
     </div>
     </div>
     <div class="col-lg-4">
       <div class="articldiv">
       <p>"They helped us achieve X," "increased our conversions," "made our business look great"."Fantastic experience from idea to creation," "spectacular in every way," </p>
       <p>Jenna Smith</p>
     </div>
     </div>
     <div class="col-lg-4">
       <div class="articldiv">
       <p> "People love the app," "helped us grow," "transformed our online presence".ease of use/updates, "delivered on time".</p>
       <p>Samuel Stevens</p>
     </div>
     </div>
 </div>
 </div>
 </div>
 </div>

 <footer class="emaildiv">
  <div class="icodiv">
     <a href="#" class="text-white me-3 fs-4"><i class="bi bi-facebook"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-twitter"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-instagram"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-behance"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-dribbble"></i></a>
  </div>
  <img src="https://websitedemos.net/personal-portfolio-02/wp-content/uploads/sites/770/2021/02/logo-footer.png"></img>
    <h3>mail@example.com</h3>
    <p>Copyright © 2025 Personal Portfolio</p>
</footer>

    
    </>
  ]
  
  
}

function About() {
  return [
    <>
    
<div class="col-lg-12">
  <div class="row text-align centre">
    <div class="col-lg-12"  >
  <h2 class="abotdiv">About Me </h2>
  <div class="underline"></div>
</div>
<div class="col-lg-6">
 <img class="imgsecdiv" src="https://static.vecteezy.com/system/resources/thumbnails/006/697/635/small/seo-web-development-software-coding-and-programming-on-application-in-laptop-computer-devices-with-script-language-testing-and-graphical-icons-vector.jpg"></img>
    </div>
<div class="col-lg-6 p-5">
  
  <div class="row">
    <div class="col-lg-6"  >
      <h2>Designing With Passion </h2>
      <div class="underline"></div>
  <p>As a graduade student from the gitam university bangalore, where I obtained bachelor of technology in computer science and engineering.
    with strong expertise in frontend development, specializing in HTML, CSS, JavaScript, and modern frameworks like React.js/Angular. 
    Skilled in building responsive, interactive, and user-friendly web applications with a focus on performance and clean design.</p> 
   <p> Proficient in version control (Git/GitHub) and familiar with UI/UX principles to deliver intuitive digital experiences. 
    Quick learner with problem-solving abilities and a passion for adapting to new technologies in the ever-evolving web development landscape.</p>
<button className="btn btn-danger mt-3 px-4 py-2">Contact Me</button>
    </div>
    <div class="col-lg-6">
    <h2>I Create Products Not Just Arts</h2>
    <div class="underline"></div>
<p>Have an handson experience in developing responsive static as well as dynamic web pages I have worked on projects that emphasize both functionality and
     user experience. My expertise lies in creating web applications that are optimized for performance, accessibility, and cross-device compatibility,
      ensuring seamless usage across desktops, tablets, and mobile devices. Along with strong knowledge of UI/UX principles,</p>
      <p> I am proficient in using tools like Git/GitHub for version control and collaboration. With a passion for frontend technologies, 
       I continuously enhance my skills by exploring modern trends and frameworks, 
    enabling me to build scalable and maintainable solutions that meet both business and user needs.</p>

   </div>
 </div>
 </div>
    
</div>
</div>

<div className="container py-5">
      <div className="row align-items-center">
      
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">Frontend and Backend Developer</h2>
           <hr style={{ width: "90px", height: "3px", background: "#f61404ff", border: "none" }} />
          <p className="mt-3 ">
            “I am a passionate Web Developer with 2 years of hands-on experience in building and maintaining responsive websites and 
            dynamic web applications.</p> <p>Skilled in frontend technologies like HTML, CSS, JavaScript, and React, as well as 
            backend development with Node.js and databases. </p> <p>Adept at creating user-friendly interfaces, 
            optimizing performance, and collaborating in agile environments to deliver high-quality digital solutions.”
          </p>
          <button className="btn btn-danger mt-3 px-4 py-2">Download CV</button>
        </div>

        <div className="col-md-6 mt-4 mt-md-0">
          <div className="mb-4">
            <label className="fw-semibold">JavaScript</label>
            <div className="progress">
              <div className="progress-bar bg-danger" style={{ width: "75%" }}></div>
            </div>
          </div>
          <div className="mb-4">
            <label className="fw-semibold">HTML</label>
            <div className="progress">
              <div className="progress-bar bg-danger" style={{ width: "65%" }}></div>
            </div>
          </div>

          <div className="mb-4">
            <label className="fw-semibold">CSS</label>
            <div className="progress">
              <div className="progress-bar bg-danger" style={{ width: "78%" }}></div>
            </div>
          </div>

          <div className="mb-4">
            <label className="fw-semibold">Bootstrap</label>
            <div className="progress">
              <div className="progress-bar bg-danger" style={{ width: "85%" }}></div>
            </div>
          </div>
          <div className="mb-4">
            <label className="fw-semibold">ReactJs</label>
            <div className="progress">
              <div className="progress-bar bg-danger" style={{ width: "85%" }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="col-lg-12 clintbgdiv">
 <div class="row">
   <div class="clintdiv">
 <h2>What My Clients Says</h2>
 <p>**Professionalism, Timely Delivery, and the tangible results** </p>
 </div>
 <div class="underline"></div>
 <div class="container">
   <div class="row">
     <div class="col-lg-4">
       <div class="articldiv">

      <p>"A pleasure to work with," "clear explanations," "responsive," "professional team"."Easy your websites are to update and manage," "never have any problem at all".</p>
      <p>John Doe</p>
     </div>
     </div>
     <div class="col-lg-4">
       <div class="articldiv">
       <p>"They helped us achieve X," "increased our conversions," "made our business look great". "Fantastic experience from idea to creation," "spectacular in every way," </p>
       <p>Jenna Smith</p>
     </div>
     </div>
     <div class="col-lg-4">
       <div class="articldiv">
       <p>"People love the app," "helped us grow," "transformed our online presence".ease of use/updates "delivered on time". </p>
       <p>Samuel Stevens</p>
     </div>
     </div>
     <div class="col-lg-6">
       <div class="articlbigdiv">
       <p>delivering user-friendly, visually appealing sites that solve business problems (like lead gen or sales), 
        improve efficiency, and are easy to manage, often mentioning specific features, quick results, 
        professional communication, and great ROI, using phrases about ease of use, great design, or business growth</p>
       <p>Samuel Stevens</p>
     </div>
     </div>
     <div class="col-lg-6">
       <div class="articlbigdiv">
       <p>They highlight positive experiences, seamless processes, and how the new site solves their specific business problems, making them look good and feel confident in their choice. 
        focusing on benefits and storytelling for your portfolio. </p>
       <p>Samuel Stevens</p>
     </div>
     </div>
 </div>
 </div>
 </div>
 </div>

      <footer class="emaildiv">
  <div class="icodiv">
     <a href="#" class="text-white me-3 fs-4"><i class="bi bi-facebook"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-twitter"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-instagram"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-behance"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-dribbble"></i></a>
  </div>
  <img src="https://websitedemos.net/personal-portfolio-02/wp-content/uploads/sites/770/2021/02/logo-footer.png"></img>
    <h3>mail@example.com</h3>
    <p>Copyright © 2025 Personal Portfolio</p>
</footer>
    </>
  ]
}

function Contact() {
  return [
    <>
  <section class="contact">
    <h2>Contact</h2>
    <div class="underline"></div>

    <div class="contact-cards">
    
      <div class="card">
        <div class="icon">
          <i class="fas fa-mobile-alt"></i>
        </div>
        <h3>+1 2222 54748 7</h3>
        <p>Monday - Friday</p>
        <span>from 7am - 5pm</span>
      </div>

      <div class="card">
        <div class="icon">
          <i class="fas fa-map-marker-alt"></i>
        </div>
        <h3>London, United Kingdom</h3>
        <p>Rosemead, UK 91117</p>
      </div>

      <div class="card">
        <div class="icon">
          <i class="fas fa-envelope"></i>
        </div>
        <h3>contact@domain.com</h3>
        <p>Contact me every time!</p>
      </div>
    </div>
  </section>

  <section class="contact-wrapper">
    <h2>Get In Touch</h2>
    <div class="underline"></div>

    <form>
      <div class="form-group">
        <input type="text" placeholder="Enter your name"></input>
      </div>

      <div class="form-group">
        <input type="email" placeholder="Enter email address"></input>
      </div>

      <div class="form-group">
        <textarea placeholder="Enter your message"></textarea>
        <div class="char-count">0 of 1 max characters.</div>
      </div>

      <button type="submit" class="btn">Send Message</button>
    </form>
  </section>

  <footer class="emaildiv">
  <div class="icodiv">
     <a href="#" class="text-white me-3 fs-4"><i class="bi bi-facebook"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-twitter"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-instagram"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-behance"></i></a>
    <a href="#" class="text-white me-3 fs-4"><i class="bi bi-dribbble"></i></a>
  </div>
  <img src="https://websitedemos.net/personal-portfolio-02/wp-content/uploads/sites/770/2021/02/logo-footer.png"></img>
    <h3>mail@example.com</h3>
    <p>Copyright © 2025 Personal Portfolio</p>
</footer>

        </>
  ]
}



function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <>
      


      <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <a class="navbar-brand" style={{marginLeft:'10%', fontSize:'30px', fontFamily:'monospace'}}  href="#">Supraja M</a>
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>

  <div class="collapse navbar-collapse" style={{marginLeft:'20%', fontFamily:'initial', fontSize:'28px'}} id="navbarSupportedContent">
    <ul class="navbar-nav mr-auto">
      <li class="nav-item active">
         <Link className='nav-link'  style={{color:'red'}} to="/">Home</Link>
         

        {/* <a class="" href="#">Home <span class="sr-only">(current)</span></a> */}
   
      </li>
      <li class="nav-item">
        <Link className='nav-link' style={{color:'red'}} to="/about">About</Link>
        {/* <a class="" href="#">Link</a> */}
      </li>

      <li class="nav-item">
        <Link className='nav-link' style={{color:'red'}} to="/contact">Contact</Link>
        {/* <a class="" href="#">Link</a> */}
      </li>
      </ul>
  
  </div>
  <button className="btn btn-danger mt-1 px-4 py-1">Hire Me</button>
</nav>





</>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
