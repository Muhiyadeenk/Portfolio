import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { FaLinkedin } from 'react-icons/fa';
import { useState, useRef, useEffect } from 'react';
import emailjs from "@emailjs/browser";
import { BlurFade } from '@/components/ui/blur-fade';

const leftAlignVariant = {
  hidden: { x: -30, opacity: 0, filter: 'blur(6px)' },
  visible: { x: 0, opacity: 1, filter: 'blur(0px)' }
};

export default function Contact() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs
      .sendForm(
        "service_fghuytk",
        "template_9i7h94e",
        form.current,
        "g35LjD-WePM-bnMEM"
      )
      .then(
        () => {
          setStatus('success');
          form.current.reset();
        },
        (error) => {
          console.error(error.text);
          setStatus('error');
          setTimeout(() => setStatus('idle'), 5000);
        }
      );
  };

  const socials = [
    { 
      name: 'GitHub', 
      icon: FiGithub, 
      link: '#', 
      color: 'hover:text-white hover:border-white' 
    },
    { 
      name: 'LinkedIn', 
      icon: FaLinkedin, 
      link: '#', 
      color: 'hover:text-[#0A66C2] hover:border-[#0A66C2]' 
    },
    { 
      name: 'Email', 
      icon: Mail, 
      link: 'mailto:muhiyadeenkambran72@gmail.com', 
      color: 'hover:text-primary hover:border-primary' 
    },
  ];

  return (
    <section id="contact" className="relative w-full py-12 md:py-24 bg-background/80 z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <BlurFade 
          delay={0.1} 
          inView 
          variant={isMobile ? leftAlignVariant : undefined} 
          className="text-left md:text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary">
            Let's Connect
          </h2>

          <p className="mt-4 text-gray-400 max-w-2xl md:mx-auto">
            Ready to build something amazing? Whether it's a project, 
            job opportunity, or just a chat, feel free to reach out.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* LEFT SIDE */}
          <BlurFade delay={0.2} inView className="flex flex-col justify-center space-y-8 w-full">
            <div>
              <h3 className="text-3xl font-bold text-gray-100 mb-6">
                Reach out directly
              </h3>

              <p className="text-gray-400 mb-8">
                I'm currently open for new opportunities. 
                Let's discuss how I can help your team build the future.
              </p>
              
              <div className="flex flex-col gap-4">
                {socials.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.link}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center gap-4 p-4 rounded-xl glassmorphism border border-white/10 transition-all duration-300 group ${social.color}`}
                  >
                    <social.icon className="w-6 h-6 text-gray-400 group-hover:text-inherit transition-colors" />

                    <span className="font-semibold text-gray-300 group-hover:text-inherit transition-colors">
                      {social.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </BlurFade>

          {/* RIGHT SIDE FORM */}
          <BlurFade 
            delay={0.3} 
            inView 
            className="glassmorphism p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden w-full"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full filter blur-3xl -z-10"></div>

            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full filter blur-3xl -z-10"></div>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-8"
            >
              <div className="relative">
                <input 
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="peer w-full bg-black/10 border border-white/10 rounded-2xl text-gray-100 px-4 py-3 outline-none focus:border-primary transition-all duration-300"
                  placeholder=" "

                />

                <label 
                  htmlFor="name"
                  className="absolute left-4 top-3 text-gray-500 text-base transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:left-4 peer-placeholder-shown:text-base peer-focus:-top-6 peer-focus:left-0 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:left-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-400"
                >
                  Your Name
                </label>
              </div>

              <div className="relative">
                <input 
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="peer w-full bg-black/10 border border-white/10 rounded-2xl text-gray-100 px-4 py-3 outline-none focus:border-primary transition-all duration-300"
                  placeholder=" "

                />

                <label 
                  htmlFor="email"
                  className="absolute left-4 top-3 text-gray-500 text-base transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:left-4 peer-placeholder-shown:text-base peer-focus:-top-6 peer-focus:left-0 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:left-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-400"
                >
                  Your Email
                </label>
              </div>

              <div className="relative">
                <input 
                  type="tel"
                  name="phone"
                  id="phone"
                  className="peer w-full bg-black/10 border border-white/10 rounded-2xl text-gray-100 px-4 py-3 outline-none focus:border-primary transition-all duration-300"
                  placeholder=" "

                />

                <label 
                  htmlFor="phone"
                  className="absolute left-4 top-3 text-gray-500 text-base transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:left-4 peer-placeholder-shown:text-base peer-focus:-top-6 peer-focus:left-0 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:left-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-400"
                >
                  Your Mobile Number
                </label>
              </div>

              <div className="relative">
                <textarea 
                  name="message"
                  id="message"
                  rows="4"
                  required
                  className="peer w-full bg-black/10 border border-white/10 rounded-2xl text-gray-100 px-4 py-3 outline-none focus:border-primary transition-all duration-300 resize-none"
                  placeholder=" "

                ></textarea>

                <label 
                  htmlFor="message"
                  className="absolute left-4 top-3 text-gray-500 text-base transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:left-4 peer-placeholder-shown:text-base peer-focus:-top-6 peer-focus:left-0 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:left-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-400"
                >
                  Your Message
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={status === 'sending' ? {} : { scale: 1.02 }}
                whileTap={status === 'sending' ? {} : { scale: 0.98 }}
                className={`w-full py-4 rounded-xl transition-all duration-300 font-bold tracking-wide flex justify-center items-center gap-2 ${
                  status === 'sending'
                    ? 'bg-primary/10 text-primary/50 border border-primary/20 cursor-not-allowed'
                    : 'bg-primary/20 text-primary border border-primary/50 hover:bg-primary hover:text-background'
                }`}
              >
                {status === 'sending' ? (
                  <>
                    Sending...
                    <svg className="animate-spin h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </>
                ) : status === 'success' ? (
                  <>
                    Message Sent!
                    <svg className="w-5 h-5 text-current" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5" />
                  </>
                )}
              </motion.button>

              <AnimatePresence>
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center font-medium"
                  >
                    Failed to send message. Please try again or email directly.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </BlurFade>
        </div>
      </div>

      {/* Verification Success Modal overlay */}
      <AnimatePresence>
        {status === 'success' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setStatus('idle')}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 400 }}
              className="relative w-full max-w-sm bg-[#0d0d0d] border border-white/10 rounded-3xl p-8 shadow-2xl glassmorphism z-10 text-center"
            >
              {/* Decorative gradients */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/10 rounded-full filter blur-2xl -z-10"></div>
              <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-secondary/10 rounded-full filter blur-2xl -z-10"></div>

              {/* Header Icon */}
              <div className="flex justify-center mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: 'spring', damping: 10, stiffness: 200 }}
                  className="w-16 h-16 bg-green-500/10 border border-green-500/30 text-green-400 rounded-full flex items-center justify-center shadow-lg shadow-green-500/5"
                >
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.3, duration: 0.4 }}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </motion.div>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-2xl font-bold text-gray-100 mb-2 font-display">
                Message Sent!
              </h3>
              <p className="text-sm text-gray-400 mb-8 leading-relaxed">
                Thank you for reaching out. I'll get back to you as soon as possible.
              </p>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStatus('idle')}
                className="w-full py-3.5 rounded-xl bg-primary text-background hover:bg-primary/90 font-bold transition-all duration-300 shadow-lg shadow-primary/20"
              >
                Okay
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}