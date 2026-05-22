import footerAPI from "../../api/footerApi"
import {MdPlace} from 'react-icons/md'
import { MdEmail } from "react-icons/md";
import {MdCall}  from 'react-icons/md'

const Footer = () => {
  const footerIcon = {
    MdPlace: <MdPlace/>,
    MdCall: <MdCall />,
    MdEmail: <MdEmail />,
 };
  return (
    <footer className="footer-section">
      <div className="container grid grid-three-cols">

        {footerAPI.map((item) => {
          const { id, icon, title, details } = item;

          return (
            <div className="footer-card" key={id}>
              <div className="icon">
                {footerIcon[icon]}
              </div>

              <div>
                <h3>{title}</h3>
                <p>{details}</p>
              </div>
            </div>
          );
        })}

      </div>
    </footer>
  );
};

export default Footer;
