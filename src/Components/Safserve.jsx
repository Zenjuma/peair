import '../styles/Safserve.css';


export default function Safserve() {
  return (

    <div className="safserve-wrapper">
      

      <div className="safserve-bg"></div>

      <div className="safserve-content">

    
    <div className="container my-3">
      <h5>Hello 👋, Welcome to Pear</h5>

      <div className="row justify-content-center py-4">

        {[
          "Buy Airtime",
          "Buy Data",
          "Redeem Bonga Points",
          "Change Airtime to Cash",
          "Pay Bills",
          "Check Safaricom Offers"
        ].map((title, index) => (
          <div key={index} className="col-6 col-md-4 d-flex py-3">
            <div
              className="service-card text-center border-success flex-fill"
              onClick={() => alert(title)}
            >
              <div className="card-body text-success fw-bold">
                {title}
              </div>
            </div>
          </div>
        ))}

      </div>


       <div className="text-center mt-4">
      <img 
        src="/public/saffoot.jpg" 
        alt="Happy Safaricom user" 
        className="happy-photo"
      />
    </div>



    </div>
    </div>
    </div>
    
  );
}
