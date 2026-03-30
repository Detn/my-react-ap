import "./style.css";
import avatar from "../assets/avatar.png";

const Hero = () => {
  return (
    <div className="Hero">
      <div className="container hero-inner">
        <div className="=hero-left">
          <h1>Hi, My Name Đệ 👋</h1>
          <p> I'm Supervisor for Warehouse Productions and Logistic</p>
          <p>
            {" "}
            Effective warehouse management requires core functions: accurate
            inventory receipts/deliveries, regular inventory checks, goods
            organization/storage, inventory management (real-time,
            location-specific, 3-4 tier shelving system), data reporting, and
            demand forecasting. These features help optimize space, reduce
            costs, mitigate risks, and increase revenue.
          </p>

          <p> Buu Long, Bien Hoa, Dong Nai</p>
          <p> Available for new projects</p>
        </div>
        <div className="hero-right">
          <img src={avatar} alt="" />
        </div>
      </div>
    </div>
  );
};
export default Hero;
