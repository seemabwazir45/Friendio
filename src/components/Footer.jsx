import "bootstrap/dist/css/bootstrap.min.css";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5">
      <div className="container">
        <div className="row text-center text-md-start">

          <div className="col-md-3 mb-3">
            <h5 className="text-success">About Us</h5>
            <p>
              We provide high quality services and solutions to help your business grow.
            </p>
          </div>

          <div className="col-md-3 mb-3">
            <h5 className="text-info">Contact</h5>
            <p>Email: Seemabwazir6@gmail.com</p>
            <p>Phone: +92 3329768501</p>
          </div>

          <div className="col-md-3 mb-3">
            <h5 className="text-warning">Follow Us</h5>
            <a href="https://facebook.com/@seemab_wazir" className="text-light d-block text-decoration-none">Facebook</a>
            <a href="#" className="text-light d-block text-decoration-none">Instagram</a>
            <a href="#" className="text-light d-block text-decoration-none">Twitter</a>
          </div>

          <div className="col-md-3 mb-3">
            <h5 className="text-primary">App Features</h5>
            <ul className="list-unstyled">
              <li>Add Tasks</li>
              <li>Delete Tasks</li>
              <li>Set Due Dates</li>
            </ul>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center pb-2">
          © {new Date().getFullYear()} Seemab Wazir. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;