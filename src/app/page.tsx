import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import SignUpForm from '@/components/SignUpForm';
import Polaroids from '@/components/Polaroids';
import Faqs from '@/components/Faqs';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <Hero />
      <main>
        <Intro />
        <SignUpForm />
        <Polaroids />
        <Faqs />
      </main>
      <Footer />
    </>
  );
}
