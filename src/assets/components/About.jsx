import ExpertiseAbout from "./ExpertiseAbout";
import HeaderAbout from "./HeaderAbout";
import HeaderBlock from "./HeaderBlock";
import Footer from "./Footer.jsx";

const About = () => {
  return (
    <div>
      <HeaderBlock title="ABOUT US" />
      <p className="px-4 py-2 text-left text-lg">
        At Code & Clap, we specialize in delivering intelligent, scalable, and
        future-ready SAP ERP solutions that help businesses transform the way
        they operate. With deep technical expertise and a strong understanding
        of business processes, we bridge the gap between technology and
        real-world outcomes. We don't just implement SAP systems — we build
        long-term digital foundations that grow with your organization.Our team
        brings together strong technical capabilities and a clear understanding
        of real-world business processes, allowing us to design solutions that
        are not only robust and high-performing, but also aligned with evolving
        business goals.We believe that successful digital transformation goes
        beyond system implementation. It requires thoughtful planning, precision
        execution, and a long-term vision. That is why our approach focuses on
        creating scalable architectures, optimizing performance, and ensuring
        maintainability from day one. Whether it is a new SAP implementation,
        system conversion, enhancement, or ongoing optimization, we follow best
        practices that keep systems clean, adaptable, and ready for future
        innovations. With years of hands-on experience across SAP S/4HANA,
        custom ABAP development, clean core architecture, and cloud-enabled ERP
        landscapes, our team brings clarity to complex enterprise challenges.We
        believe successful SAP projects are driven by strategy, precision, and
        collaboration.We believe that successful digital transformation goes
        beyond system implementation. It requires thoughtful planning, precision
        execution, and a long-term vision. That is why our approach focuses on
        creating scalable architectures, optimizing performance, and ensuring
        maintainability from day one.
      </p>
      <ExpertiseAbout />
      <Footer />
    </div>
  );
};
export default About;
