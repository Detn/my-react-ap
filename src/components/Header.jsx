import "./style.css";

const Header = () => {
  return (
    <div className="header">
      <div className="container header-inner">
        <div className="logo">{"<SS />"}</div>

        <div className="menu">
          <span>About</span>
          <span>Work</span>
          <span>Testimonials</span>
          <span>Contact</span>
        </div>
        <button className="btn">Download CV</button>
      </div>
    </div>
  );
};
export default Header;
