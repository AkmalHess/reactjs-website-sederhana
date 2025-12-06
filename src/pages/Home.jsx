import Navbar from "../components/Navbar";
import "../styles/Home.css";
import Footer from "../components/Footer";
import Tutors from "../components/Tutors";
import Partners from "../components/Partners";
import Contact from "../components/Contact";
import { homeSection } from "../data/HomeSection";
import { courseSection } from "../data/CourseSectioin";
import { tutorSection, tutorList } from "../data/TutorSection";
import { partnerSection, partnersList } from "../data/PartnerSection";
import { contactSection } from "../data/ContactSection";
import parse from "html-react-parser";

function Home() {
  return (
    <>
      <Navbar />

      <div className="wrapper">
        <section id="home">
          <img src={homeSection.image} />
          <div className="kolom">{parse(homeSection.content)}</div>
        </section>

        <section id="courses">
          <div className="kolom">{parse(courseSection.content)}</div>
          <img src={courseSection.image} alt="" />
        </section>

        <section id="tutors">
          <div className="tengah">
            <div className="kolom">{parse(tutorSection.tutorContent)}</div>
            <Tutors tutorList={tutorList} />
          </div>
        </section>

        <section id="partners">
          <div className="tengah">
            <div className="kolom">{parse(partnerSection.content)}</div>
            <Partners partnersList={partnersList} />
          </div>
        </section>
      </div>

      <Contact contactSection={contactSection} />

      <Footer />
    </>
  );
}

export default Home;
