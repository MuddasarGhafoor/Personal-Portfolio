'use client';

import { useEffect, useState, useRef } from 'react';
import { contactDetails, socialLinks } from '@/lib/data';
import './contact.css';

export default function Contact() {
  const [step, setStep] = useState<'name' | 'email' | 'message' | 'done'>('name');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [messages, setMessages] = useState<Array<{ type: 'bot' | 'user', content: string }>>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingError, setIsSendingError] = useState(false);
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());

  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    const container = document.querySelector('.chat-messages-container');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 100);
  }, [step, isTyping]);

  useEffect(() => {
    setMessages([{
      type: 'bot',
      content: "Hey there! I'd love to hear from you. What's your name?"
    }]);
  }, []);

  const sendEmail = async (data: { name: string; email: string; message: string }) => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send email');
      }

      return await response.json();
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setMessages(prev => [...prev, { type: 'user', content: userMessage }]);

    if (step === 'name') {
      const updatedFormData = { ...formData, name: userMessage };
      setFormData(updatedFormData);
      setTimeout(() => {
        setMessages(prev => [...prev, {
          type: 'bot',
          content: `Nice to meet you, ${userMessage}! Could you share your email address?`
        }]);
      }, 500);
      setStep('email');
    }
    else if (step === 'email') {
      if (!userMessage.includes('@') || !userMessage.includes('.')) {
        setMessages(prev => [...prev, {
          type: 'bot',
          content: "Hmm, that doesn't look like a valid email. Could you try again?"
        }]);
        setInputValue('');
        return;
      }
      const updatedFormData = { ...formData, email: userMessage };
      setFormData(updatedFormData);
      setTimeout(() => {
        setMessages(prev => [...prev, {
          type: 'bot',
          content: `Thanks ${formData.name || userMessage}! Now, what would you like to talk about?`
        }]);
      }, 500);
      setStep('message');
    }
    else if (step === 'message') {
      const updatedFormData = { ...formData, message: userMessage };
      setFormData(updatedFormData);

      setIsTyping(true);
      setIsSubmitting(true);
      setIsSendingError(false);

      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
          type: 'bot',
          content: "Perfect! Let me send your message..."
        }]);

        sendEmail(updatedFormData)
          .then(() => {
            setStep('done');
            setIsSubmitting(false);
            setMessages(prev => [...prev, {
              type: 'bot',
              content: `Message sent successfully!\n\n - Name: ${formData.name}\n - Email: ${formData.email}\n - Message: ${userMessage}\n\nI'll get back to you within 24 hours. Thanks for reaching out!`
            }]);
          })
          .catch((error) => {
            setIsSendingError(true);
            setIsSubmitting(false);
            setMessages(prev => [...prev, {
              type: 'bot',
              content: `Oops! Something went wrong while sending your message. Please try again or reach out via the contact details on the left.\n\nError: ${error.message}`
            }]);
            setStep('done');
          });
      }, 1500);
    }

    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const startNewConversation = () => {
    setStep('name');
    setFormData({ name: '', email: '', message: '' });
    setMessages([{
      type: 'bot',
      content: "Hey there! I'd love to hear from you. What's your name?"
    }]);
    setInputValue('');
    setIsTyping(false);
    setIsSubmitting(false);
    setIsSendingError(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.left-panel, .right-panel, .stats-header, .info-cards, .availability-card, .social-row').forEach(el => {
      observer.observe(el);
    });

    document.querySelectorAll('.chat-messages-container, .chat-input-section, .done-section').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [step]);

  return (
    <div className="section">
      <div className="contact-section">
        <div className="left-panel animate-on-scroll animate-left-right">
          <div className="stats-header animate-on-scroll animate-bottom-up" style={{ transitionDelay: '0.05s' }}>
            <div className="brand-circle">
              <i className="fas fa-comment-dots"></i>
            </div>
            <h2>Let's Connect</h2>
          </div>

          <div className="info-cards animate-on-scroll animate-bottom-up" style={{ transitionDelay: '0.1s' }}>
            {contactDetails.map((detail) => (
              <div key={detail.label} className="info-card">
                <div className="card-icon">
                  <i className={detail.icon}></i>
                </div>
                <div className="card-details">
                  <span className="card-label">{detail.label}</span>
                  <span className='card-value'>
                    {detail.link ? (
                      <a href={detail.link}>{detail.value}</a>
                    ) : (
                      detail.value
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="availability-card animate-on-scroll animate-bottom-up" style={{ transitionDelay: '0.15s' }}>
            <div className="availability-main">
              <span className="live-dot"></span>
              <span className="status-text">Available for work</span>
            </div>
            <span className="availability-sub">
              Open to new opportunities
            </span>
          </div>

          <div className="social-row animate-on-scroll animate-bottom-up" style={{ transitionDelay: '0.2s' }}>
            {socialLinks.map((social) => (
              <a key={social.name} href={social.url} className="social-icon-item" target="_blank" rel="noopener noreferrer">
                <i className={social.icon}></i>
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="right-panel animate-on-scroll animate-right-left">

          <div
            className={`chat-messages-container animate-on-scroll animate-bottom-up ${visibleItems.has('chat-messages') ? 'visible' : ''}`}
            data-animate-key="chat-messages"
            style={{ transitionDelay: '0.05s' }}
          >
            {messages.map((message, idx) => (
              <div key={idx} className={`chat-message ${message.type}`}>
                <div className="message-avatar">
                  {message.type === 'bot' ? (
                    <i className="fas fa-robot"></i>
                  ) : (
                    <i className="fas fa-user"></i>
                  )}
                </div>
                <div className={`message-bubble ${message.type}`}>
                  {message.content.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-message bot">
                <div className="message-avatar">
                  <i className="fas fa-robot"></i>
                </div>
                <div className="message-bubble bot typing-bubble">
                  <div className="typing-animation">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {step !== 'done' ? (
            <div
              className="chat-input-section animate-on-scroll animate-bottom-up visible"
              style={{ transitionDelay: '0.1s' }}
            >
              <div className="input-wrapper-flex">
                {step === 'message' ? (
                  <textarea
                    ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    rows={2}
                    className="chat-textarea"
                    disabled={isSubmitting}
                  />
                ) : (
                  <input
                    ref={inputRef as React.RefObject<HTMLInputElement>}
                    type={step === 'email' ? 'email' : 'text'}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={step === 'name' ? "Enter your name..." : "Enter your email..."}
                    className="chat-input"
                    disabled={isSubmitting}
                  />
                )}
                <button
                  onClick={handleSendMessage}
                  className="send-button"
                  disabled={!inputValue.trim() || isSubmitting}
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
              <div className="input-hint">
                <i className="fas fa-arrow-right"></i> Press Enter to send
              </div>
            </div>
          ) : (
            <div
              className="done-section animate-on-scroll animate-bottom-up visible"
              style={{ transitionDelay: '0.1s' }}
            >
              <button onClick={startNewConversation} className="new-chat-button">
                <i className="fas fa-plus-circle"></i>
                <span>Start new conversation</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}