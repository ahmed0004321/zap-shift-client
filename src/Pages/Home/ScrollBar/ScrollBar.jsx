import Marquee from "react-fast-marquee";

// Import logos from assets
import amazon from "../../../assets/brands/amazon.png";
import amazonVector from "../../../assets/brands/amazon_vector.png";
import casio from "../../../assets/brands/casio.png";
import monstar from "../../../assets/brands/moonstar.png";
import randstad from "../../../assets/brands/randstad.png";
import star from "../../../assets/brands/star.png";
import starPeople from "../../../assets/brands/start_people.png";

const ScrollBar = () => {
  const companies = [
    { name: "Amazon", logo: amazon },
    { name: "Amazon Vector", logo: amazonVector },
    { name: "Casio", logo: casio },
    { name: "Moonstar", logo: monstar },
    { name: "Randstad", logo: randstad },
    { name: "Star", logo: star },
    { name: "Star People", logo: starPeople },
  ];

  return (
    <div className="w-full py-8">
      <h3 className="text-center text-gray-600 text-sm font-medium mb-6 tracking-wider uppercase">
        Trusted by Industry Leaders
      </h3>

      <Marquee speed={60} gradient={false} pauseOnHover={true}>
        {companies.map((company, index) => (
          <div key={index} className="mx-12 flex items-center justify-center">
            <img
              src={company.logo}
              alt={company.name}
              className="max-h-16 max-w-[140px] object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default ScrollBar;
