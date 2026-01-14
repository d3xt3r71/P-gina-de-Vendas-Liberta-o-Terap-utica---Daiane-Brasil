
import React from 'react';

export interface Testimonial {
  name: string;
  text: string;
  avatar?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}