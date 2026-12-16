import { SHOW_PREVIEW } from '../lib/siteEnv.js';
import { About } from '../sections/About.jsx';
import { Advocates } from '../sections/Advocates.jsx';
import { Approach } from '../sections/Approach.jsx';
import { DemoTestimonials } from '../sections/DemoTestimonials.jsx';
import { EnquirySection } from '../sections/Enquiry.jsx';
import { FaqPreview } from '../sections/FaqPreview.jsx';
import { Hero } from '../sections/Hero.jsx';
import { PracticeAreas } from '../sections/PracticeAreas.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <PracticeAreas />
      <Advocates />
      <Approach />
      {SHOW_PREVIEW && <DemoTestimonials />}
      <FaqPreview />
      <EnquirySection />
    </>
  );
}
