import Hero from '../components/Hero';
import Stats from '../components/Stats';
import TodaysBake from '../components/TodaysBake';
import Marquee from '../components/Marquee';
import BuildYourBox from '../components/BuildYourBox';
import OurStory from '../components/OurStory';
import HowItsMade from '../components/HowItsMade';
import CustomCakeCTA from '../components/CustomCakeCTA';
import CustomerSnapshot from '../components/CustomerSnapshot';
import BigCTA from '../components/BigCTA';

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Stats />
      <TodaysBake />
      <Marquee />
      <BuildYourBox />
      <OurStory />
      <HowItsMade />
      <CustomCakeCTA />
      <section className="text-center px-4">
        <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-brand-terracotta mb-3">From our tables</p>
        <h2 className="font-heading text-5xl md:text-6xl leading-[1.05] text-gray-900">
          Regulars, <em className="text-brand-blue">two & four legged.</em>
        </h2>
      </section>
      <CustomerSnapshot />
      <BigCTA />
    </main>
  );
}
