import React, { useEffect, useState } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';

const WEB3FORMS_ACCESS_KEY = '23959f15-7ad1-4684-9cb3-ab851bad194d';

interface ContactDiscussProps {
  prefilledMessage?: string;
}

const ContactDiscuss: React.FC<ContactDiscussProps> = ({
  prefilledMessage = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [prefilledMessage]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setStatusMessage('Sending...');

    const formData = new FormData(e.currentTarget);
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        setStatusMessage('Thanks! Your message has been sent.');
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => {
          setIsSuccess(false);
          setStatusMessage('');
        }, 5000);
      } else {
        setStatusMessage('Error submitting form. Please try again.');
      }
    } catch {
      setStatusMessage('Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[71px] py-10 md:py-14 flex flex-col items-center gap-7"
    >
      {/* Headline */}
      <h2 className="text-[32px] sm:text-[44px] md:text-[52px] font-semibold leading-[1.15] tracking-[-0.9px] text-center text-[#344054] max-w-[740px]">
        Have an Awesome Project Idea?{' '}
        <span className="text-[#fd853a]">Let&rsquo;s Discuss</span>
      </h2>

      {/* Contact Form (Connected to Web3Forms -> krishchaudhary144@gmail.com) */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[780px] rounded-[28px] border border-[#e4e7ec] bg-white p-5 sm:p-7 shadow-sm flex flex-col gap-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-name"
              className="text-sm font-medium text-[#344054]"
            >
              Name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter Your Name"
              className="w-full h-[48px] px-4 rounded-[16px] border border-[#e4e7ec] bg-[#f9fafb] focus:bg-white focus:border-[#fd853a] outline-none font-urbanist font-medium text-[16px] text-[#171717] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="text-sm font-medium text-[#344054]"
            >
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email Address"
              className="w-full h-[48px] px-4 rounded-[16px] border border-[#e4e7ec] bg-[#f9fafb] focus:bg-white focus:border-[#fd853a] outline-none font-urbanist font-medium text-[16px] text-[#171717] transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="text-sm font-medium text-[#344054]"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message..."
            className="w-full p-4 rounded-[16px] border border-[#e4e7ec] bg-[#f9fafb] focus:bg-white focus:border-[#fd853a] outline-none font-urbanist font-medium text-[16px] text-[#171717] resize-none transition-colors"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          {statusMessage ? (
            <p
              className={`text-sm font-medium flex items-center gap-1.5 ${
                isSuccess ? 'text-emerald-600' : 'text-[#fb6514]'
              }`}
            >
              {isSuccess && <CheckCircle2 className="w-4 h-4" />}
              <span>{statusMessage}</span>
            </p>
          ) : (
            <span />
          )}

          <button
            type="submit"
            disabled={isSubmitting || isSuccess}
            className={`inline-flex items-center justify-center gap-2 transition-colors text-white font-urbanist font-medium text-[17px] tracking-[-0.25px] px-9 py-3.5 rounded-[60px] shrink-0 ${
              isSuccess
                ? 'bg-emerald-500 cursor-default'
                : 'bg-[#fd853a] hover:bg-[#fb6514] cursor-pointer'
            } disabled:opacity-75`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending...</span>
              </>
            ) : isSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Sent</span>
              </>
            ) : (
              <span>Send</span>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ContactDiscuss;
