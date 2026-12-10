import React from 'react';

export default function Item() {
  const features = [
    { icon: "bi-collection", title: "Fresh new layout", desc: "With Bootstrap 5, we've created a fresh new layout for this template!" },
    { icon: "bi-cloud-download", title: "Free to download", desc: "As always, Start Bootstrap has a powerful collectin of free templates." },
    { icon: "bi-card-heading", title: "Jumbotron hero header", desc: "The heroic part of this template is the jumbotron hero header!" },
    { icon: "bi-bootstrap", title: "Feature boxes", desc: "We've created some custom feature boxes using Bootstrap icons!" },
    { icon: "bi-code", title: "Simple clean code", desc: "We keep our dependencies up to date and squash bugs as they come!" },
    { icon: "bi-patch-check", title: "A name you trust", desc: "Start Bootstrap has been the leader in free Bootstrap templates since 2013!" }
  ];

  return (
    <section className="pt-4">
      <div className="container px-lg-5">
        <div className="row gx-lg-5">
          {features.map((item, index) => (
            <div className="col-lg-6 col-xxl-4 mb-5" key={index}>
              <div className="card bg-light border-0 h-100">
                <div className="card-body text-center p-4 p-lg-5 pt-0 pt-lg-0">
                  <div className="feature bg-primary bg-gradient text-white rounded-3 mb-4 mt-n4 d-inline-flex align-items-center justify-content-center" style={{ width: '4rem', height: '4rem', marginTop: '-1.5rem', fontSize: '2rem' }}>
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <h2 className="fs-4 fw-bold">{item.title}</h2>
                  <p className="mb-0">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
