
import React from 'react';
import { PHONE_NUMBER, WHATSAPP_NUMBER, ADDRESS } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-stone-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-2">Visit Us</h2>
              <h3 className="text-4xl font-serif font-bold text-stone-900">Get In Touch</h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-amber-900 uppercase text-xs tracking-wider">Address</h4>
                <p className="text-stone-600 leading-relaxed">
                  {ADDRESS}
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-amber-900 uppercase text-xs tracking-wider">Opening Hours</h4>
                <p className="text-stone-600 leading-relaxed">
                  Mon – Sun: 10 AM – 10 PM<br />
                  <span className="text-amber-600 font-medium">Open on Holidays</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
                className="flex items-center gap-3 bg-amber-800 text-white px-8 py-4 rounded-xl hover:bg-amber-900 transition-all shadow-lg group"
              >
                <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us
              </a>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                className="flex items-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-xl hover:bg-emerald-700 transition-all shadow-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.207l-.694 2.54 2.595-.682c.905.53 1.956.81 3.041.811h.002c3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.766-5.769-5.766zm3.381 8.213c-.147.414-.722.756-1.002.802-.28.046-.62.073-1.018-.055-.24-.078-.543-.186-.913-.346-1.571-.678-2.578-2.263-2.656-2.367-.078-.103-.637-.847-.637-1.613 0-.766.401-1.143.543-1.293.142-.15.31-.186.414-.186h.256c.084 0 .197-.03.308.239l.423 1.025c.046.113.078.225.006.368-.073.143-.108.233-.216.362-.108.129-.228.287-.326.386-.108.109-.221.228-.095.445.127.217.564.931 1.211 1.507.834.743 1.536.973 1.753 1.082.217.108.344.091.472-.057.127-.148.547-.637.694-.855.147-.217.294-.182.497-.108.203.074 1.286.607 1.507.72.221.112.368.167.423.262.054.095.054.549-.093.963z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14011.661141706684!2d77.18958748715821!3d28.5467431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce26d83a9386d%3A0xc0787e1482f34789!2sHauz%20Khas%20Village%2C%20Deer%20Park%2C%20Hauz%20Khas%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1710500000000!5m2!1sen!2sin" 
              className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg text-xs font-bold text-amber-900 pointer-events-none">
              📍 Find Us Here
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
