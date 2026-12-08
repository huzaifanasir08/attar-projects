import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function TypewriterText() {
  const { language } = useLanguage();

  const phrasesEn = [
    "Business ERP & Invoicing Systems",
    "Smart Inventory & Offline-First POS",
    "Bilingual WhatsApp AI Chatbots",
    "Android, iOS & Desktop Applications",
    "JazzCash, EasyPaisa & Stripe Payments",
  ];

  const phrasesUr = [
    "دکانوں اور گوداموں کے لیے اسمارٹ انوینٹری اور POS",
    "واٹس ایپ پر 24 گھنٹے فعال اردو AI چیٹ بوٹس",
    "بزنس مینجمنٹ، خودکار بلنگ اور کھاتہ سسٹمز",
    "موبائل ایپس (Android و iOS) اور کمپیوٹر سافٹ ویئر",
    "جاز کیش، ایزی پیسہ اور اسٹرائپ کے محفوظ گیٹ ویز",
  ];

  const phrases = language === 'ur' ? phrasesUr : phrasesEn;

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(70);

  useEffect(() => {
    // Reset on language switch
    setDisplayText('');
    setIsDeleting(false);
    setPhraseIndex(0);
  }, [language]);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex % phrases.length];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing forward
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));

        if (displayText.length + 1 === currentPhrase.length) {
          // Pause at full word
          setTimeout(() => setIsDeleting(true), 1800);
          setTypingSpeed(40);
        } else {
          setTypingSpeed(55);
        }
      } else {
        // Deleting backward
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));

        if (displayText.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          setTypingSpeed(350);
        } else {
          setTypingSpeed(30);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, typingSpeed, phrases]);

  return (
    <div className="flex items-center justify-center lg:justify-start gap-1 min-h-[28px] sm:min-h-[40px] max-w-full">
      <span className="min-w-0 text-cyan-300 font-bold text-sm sm:text-xl lg:text-2xl font-mono break-words">
        {displayText}
      </span>
      <span className="shrink-0 w-2 sm:w-2.5 h-5 sm:h-7 bg-cyan-400 inline-block animate-pulse ml-0.5" />
    </div>
  );
}

