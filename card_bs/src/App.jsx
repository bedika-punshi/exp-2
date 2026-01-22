import React from "react";

const cardData = [
  {
    title: "Technology",
    text: "Learn modern web technologies with practical examples.",
    color: "primary"
  },
  {
    title: "Design",
    text: "Create beautiful UI using Bootstrap components.",
    color: "success"
  },
  {
    title: "Development",
    text: "Build scalable applications with React.",
    color: "warning"
  }
];

function App() {
  return (
    <div className="container py-5 bg-light min-vh-100">
      
      {/* Heading */}
      <h2 className="text-center text-dark fw-bold mb-5 text-uppercase">
        Card-Based Layout
      </h2>

      {/* Cards */}
      <div className="row g-4">
        {cardData.map((card, index) => (
          <div className="col-md-4" key={index}>
            
            <div className="card h-100 shadow-lg border-0 rounded-4">
              
              {/* Card Header */}
              <div className={`card-header text-white bg-${card.color} text-center fw-semibold`}>
                {card.title}
              </div>

              {/* Card Body */}
              <div className="card-body text-center">
                <p className="card-text text-muted">
                  {card.text}
                </p>

                <button className={`btn btn-outline-${card.color} px-4`}>
                  Explore
                </button>
              </div>

              {/* Card Footer */}
              <div className="card-footer text-center bg-white">
                <small className="text-secondary">
                  Last updated just now
                </small>
              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
