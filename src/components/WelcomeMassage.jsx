import "bootstrap/dist/css/bootstrap.min.css";

const WelcomeMassage = ({ ongetpostsclicked }) => {
  return (
    <div className="wlcmmassge text-center">
      <h1 className="display-6 text-success fw-bold">
        There Is NO New Posts
      </h1>

      <button
        type="button"
        className="btn btn-primary"
        onClick={ongetpostsclicked}
      >
        Get Posts From Server
      </button>
    </div>
  );
};

export default WelcomeMassage;