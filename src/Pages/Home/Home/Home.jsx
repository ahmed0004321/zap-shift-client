import React from "react";
import Banner from "../Banner/Banner";
import Works from "../Works/Works";
import OurServices from "../OurServices/OurServices";
import ScrollBar from "../ScrollBar/ScrollBar";
import ServiceHighlights from "../ServicesHighLight/ServicesHighlight";
import HeroBanner from "../HeroBanner/HeroBanner";
import TestimonialCarousel from "../TestimonialCarousel/TestimonialCarousel";
import FAQAccordion from "../FAQAccordion/FAQAccordion";
import useAuth from "../../../Hooks/useAuth";
import Loading from "../../Shared/Loader/Loading";

const Home = () => {
  const { loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading></Loading>
      </div>
    );
  }
  return (
    <div>
      <Banner></Banner>
      <Works></Works>
      <OurServices></OurServices>
      <ScrollBar></ScrollBar>
      <ServiceHighlights></ServiceHighlights>
      <HeroBanner></HeroBanner>
      <TestimonialCarousel></TestimonialCarousel>
      <FAQAccordion></FAQAccordion>
    </div>
  );
};

export default Home;
