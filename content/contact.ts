export const contactHeader = {
  title: 'Contact',
  description: 'Write to me here, by email or on social media',
};

export const contactIntro = {
  title: 'Have something in mind?',
  text: 'Tell me what you want to build, or just ask a question. I read every message myself.'
};

/* also in the chat */
export const replyTime = 'within 24 hours';

export const contactEmail = 'muddasaralighafoor@gmail.com';

export interface ContactDetail {
  icon: string;
  label: string;
  value: string;
  link?: string;
  canCopy?: boolean;
}

export const contactDetails: ContactDetail[] = [
  {
    icon: 'fas fa-envelope',
    label: 'Email',
    value: contactEmail,
    link: `mailto:${contactEmail}`,
    canCopy: true
  },
  {
    icon: 'fas fa-location-dot',
    label: 'Location',
    value: 'Lahore, Pakistan'
  },
  {
    icon: 'fas fa-clock',
    label: 'Reply time',
    value: 'Within 24 hours'
  },
];
