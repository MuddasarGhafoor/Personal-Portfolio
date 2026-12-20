export interface PrivacyPoint {
  icon: string;
  title: string;
  text: string;
  /* puts the email address after the text */
  withEmail?: boolean;
}

/* the page at /privacy. Update it when the site starts to collect or keep anything else */
export const privacyContent: { title: string; description: string; points: PrivacyPoint[]; updated: string } = {
  title: 'Privacy',
  description: 'What happens to your data on this site',
  points: [
    {
      icon: 'fas fa-envelope',
      title: 'When you write to me',
      text: "The chat in Contact sends your name, email address and message to my Gmail inbox. I use them only to reply to you. The site itself doesn't keep a copy, and I don't sell or share them.",
    },
    {
      icon: 'fas fa-laptop-code',
      title: 'What stays in your browser',
      text: "Your browser remembers the theme you chose until you clear its data. It also keeps a message you haven't sent yet, until you send it or close the tab. I can't see either of them.",
    },
    {
      icon: 'fas fa-shield-halved',
      title: 'No tracking',
      text: 'There are no ads, no visitor tracking and no cookies.',
    },
    {
      icon: 'fas fa-server',
      title: 'Services behind this site',
      text: 'Vercel hosts the site, and Google provides its font and my inbox. Both see your IP address when your browser connects to them, as with any website. To stop spam, the chat counts how many messages come from one IP address within ten minutes.',
    },
    {
      icon: 'fas fa-user',
      title: 'Your choice',
      text: 'Do you want to see what you sent me, or have it deleted? Write to me at',
      withEmail: true,
    },
  ],
  updated: '20 December 2026',
};
