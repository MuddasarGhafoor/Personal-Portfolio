import { replyTime } from './contact';

/* what the chat in Contact says */
export const chatContent = {
  owner: 'Muddasar',
  status: `Replies ${replyTime}`,
  questions: {
    name: () => "Hi! What's your name?",
    email: (name: string) => `Nice to meet you, ${name}! What's your email address?`,
    message: () => 'Thanks! What would you like to talk about?',
  },
  placeholders: {
    name: 'Type your name...',
    email: 'Type your email address...',
    message: 'Type your message...',
  },
  invalidEmail: "Hmm, that doesn't look like a valid email address. Could you check it?",
  review: 'Is everything right? Then send it.',
  sent: (name: string) => `Your message is sent. Thanks for reaching out, ${name}! I'll get back to you ${replyTime}.`,
  failed: (reason: string) => `Oops! ${reason} Nothing is lost: you can try again, or write to my email address instead.`,
};
