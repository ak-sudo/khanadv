import { About } from '../sections/About.jsx';
import { Advocates } from '../sections/Advocates.jsx';
import { Approach } from '../sections/Approach.jsx';
import { Gallery } from '../sections/Gallery.jsx';
import { EnquirySection } from '../sections/Enquiry.jsx';
import { FaqPreview } from '../sections/FaqPreview.jsx';
import { Hero } from '../sections/Hero.jsx';
import { PracticeAreas } from '../sections/PracticeAreas.jsx';
import { Testimonials } from '../sections/Testimonials.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <PracticeAreas />
      <Advocates />
      <Approach />
      <Testimonials />
      <Gallery />
      <FaqPreview />
      <EnquirySection />
    </>
  );
}
