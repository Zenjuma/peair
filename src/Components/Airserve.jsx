import '../styles/Airserve.css';


export default function Airserve() {
  return (

    <div className="airserve-wrapper">
      
      <div className="airserve-bg"></div>

     
      <div className="airserve-content">

    
    <div className="container my-3">
      <h5>Hello 👋, Welcome to Pear</h5>

      <div className="row justify-content-center py-4">

        {[
          "Buy Airtime",
          "Buy Data",
          "Redeem Bonga Points",
          "Change Airtime to Cash",
          "Pay Bills",
          "Check Airtel Offers"
        ].map((title, index) => (
          <div key={index} className="col-6 col-md-4 d-flex py-3">
            <div
              className="service-card text-center border-danger flex-fill"
             
            >
              <div className="card-body text-danger fw-bold">
                {title}
              </div>
            </div>
          </div>
        ))}

      </div>


       <div className="text-center mt-4">
      <img 
        src="/public/Airfoot.jpg"  
        className="air-photo"
      />
    </div>



    </div>
    </div>
    </div>
    
  );
}
