import ContactForm from './ContactForm';
import Socials from '@/components/Socials/Socials';

// Contact, simplified in the 2026-12 redesign: email first, a short form second.
const ContactPage = () => {
  return (
    <div className="container mx-auto pb-16 xl:pb-24">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-16 pt-4 xl:pt-6">
        <header className="xl:col-span-5 flex flex-col gap-5">
          <p className="eyebrow">Contact</p>
          <h1 className="text-[30px] leading-[1.15] xl:text-[48px] xl:leading-[1.1] font-semibold">
            Let&apos;s <span className="text-accent">talk</span>.
          </h1>
          <p className="text-white/80 leading-relaxed max-w-[48ch]">
            Questions about my work, a product you&apos;re building, or a conversation about collaborative canvases and
            AI tools. Email is the fastest way to reach me.
          </p>
          <a
            href="mailto:julian.mazaira@gmail.com"
            className="text-lg xl:text-2xl font-semibold underline decoration-accent/50 underline-offset-[6px] hover:text-accent hover:decoration-accent transition-colors break-all w-max max-w-full"
          >
            julian.mazaira@gmail.com
          </a>
          <dl className="flex flex-col gap-1 pt-2">
            <dt className="eyebrow">Based in</dt>
            <dd className="text-white/80">New York &amp; Miami</dd>
          </dl>
          <Socials
            containerStyles="flex gap-2 -ml-2"
            iconStyles="w-10 h-10 flex justify-center items-center rounded-full text-white/60 text-lg hover:text-accent transition-colors"
          />
        </header>
        <div className="xl:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
