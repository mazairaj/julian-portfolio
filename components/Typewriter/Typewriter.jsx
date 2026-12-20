"use client";
import { useReducedMotion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import './Typewriter.css';

// Screen readers get the full word list once (sr-only); the animated text is hidden from them.
// Under prefers-reduced-motion the first word is shown without typing.
const Typewriter = ({ words, typingSpeed = 100, deletingSpeed = 50, delayBetweenWords = 2000, delayBeforeDelete = 1000 }) => {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [typingDelay, setTypingDelay] = useState(typingSpeed);
  const [startTyping, setStartTyping] = useState(false);

  // Delay before starting the typewriter effect
  useEffect(() => {
    if (reduceMotion) return;
    const startTimeout = setTimeout(() => {
      setStartTyping(true);
    }, 2000);

    return () => clearTimeout(startTimeout);
  }, [reduceMotion]);

  useEffect(() => {
    if (!startTyping || reduceMotion) return;

    const handleTyping = () => {
      const currentWord = words[wordIndex];
      const updatedText = isDeleting
        ? currentWord.substring(0, text.length - 1)
        : currentWord.substring(0, text.length + 1);

      setText(updatedText);

      if (!isDeleting && updatedText === currentWord) {
        setTimeout(() => setIsDeleting(true), delayBeforeDelete);
      } else if (isDeleting && updatedText === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        setTypingDelay(delayBetweenWords);
      } else {
        setTypingDelay(isDeleting ? deletingSpeed : typingSpeed);
      }
    };

    const typingTimeout = setTimeout(handleTyping, typingDelay);
    return () => clearTimeout(typingTimeout);
  }, [text, isDeleting, typingDelay, words, wordIndex, typingSpeed, deletingSpeed, delayBeforeDelete, delayBetweenWords, startTyping, reduceMotion]);

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className="inline-flex items-center">
        {reduceMotion ? words[0] : text}
        {startTyping && !reduceMotion && <span className="cursor"></span>}
      </span>
    </>
  );
};

export default Typewriter;
