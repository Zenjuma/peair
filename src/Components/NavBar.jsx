
import '../styles/NavBar.css';


export default function NavBar(){

    return(
        <div>

      <nav className="navbar fixed-top position-relative">
         <div class="container d-flex justify-content-start">
         
         <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
           <span class="navbar-toggler-icon"></span>
         </button>
         <div class="offcanvas offcanvas-start" tabindex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
         <div class="offcanvas-header">


         <div className="position-relative mt-5 start-50 translate-middle">
          
          <img className="image " src="./public/logo.jpg" />
          <h3 class="offcanvas-title text-success-emphasis fw-bold" id="offcanvasNavbarLabel">
            <span style={{ color: "green" }}>Pe</span>
            <span style={{ color: "red" }}>Air</span>
          </h3>


         </div>

        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body">
        <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
          <li class="nav-item">
            <a className="nav-link active" aria-current="page" href="#Home">
              <i className="bi bi-house-door-fill"></i> Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">
              <i class="bi bi-share-fill"></i> Refer and Earn</a>

          </li>
          <li class="nav-item">
            <a className="nav-link active" aria-current="page" href="#">
              <i class="bi bi-telephone-outbound-fill"></i> Contact Us</a>
          </li>

           <li class="nav-item">
            <a className="nav-link active" aria-current="page" href="#">
              <i class="bi bi-chat-text-fill"></i> About Us</a>
          </li>
         
        </ul>
        
      </div>
      
    </div>
    <a class="navbar-brand mb-0 text-success-emphasis ps-4 fw-bold" href="#">PeAir</a>
  </div>

  
</nav>
 
  </div>
  
 
  
    )
}