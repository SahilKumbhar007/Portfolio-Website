import React, { useState, useRef } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_2exl81r",
        "template_0gh7ibk",
        form.current,
        "caApjofOiKCi61Isi"
      )
      .then(
        () => {
          setIsSent(true);
          form.current.reset();

          toast.success("Message sent successfully!", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: 'dark',
          });
        },
        (error) => {
          console.log(error);

          toast.error("Failed to send Message please Try Again.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: 'dark',
          });
        }
      );
  };

  return (
    <section
      id="education"
      className="flex flex-col items-center justify-center py-24 px-[12vw] lg:px-[20vw]"
    >
      <ToastContainer />

      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">CONATCT</h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>

        <p className="text-gray-400 mt-4 text-lg font-semibold">
          I'd love to hear from you-reach out for any opportunities or question!
        </p>
      </div>

      <div className='mt-8 w-full max-w-md bg rounded-lg shadow-lg border border-gray-700'>
        <h3 className='text-xl font-semibold text-white text-center'>
          Connect With Me
        </h3>

        <form
          ref={form}
          onSubmit={sendEmail}
          className='mt-4 flex flex-col space-y-4'
        >
          <input
            type="email"
            name='user_email'
            placeholder='Your Email'
            required
            className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500'
          />

          <input
            type="text"
            name='user_name'
            placeholder='Your Name'
            required
            className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500'
          />

          <input
            type="text"
            name='subject'
            placeholder='Subject'
            required
            className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500'
          />

          <textarea
            name="message"
            placeholder='Message'
            rows="4"
            className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500'
          >
          </textarea>

          <button
            type="submit"
            className='w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition'
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;