'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode, RefObject } from 'react';
import { replyTime } from '@/lib/data';
import './contact-chat.css';

const fields = ['name', 'email', 'message'] as const;
type Field = typeof fields[number];
type Answers = Record<Field, string>;

const emptyAnswers: Answers = { name: '', email: '', message: '' };
const maxLengths = { name: 100, email: 200, message: 5000 };
const placeholders = {
  name: 'Type your name...',
  email: 'Type your email address...',
  message: 'Type your message...'
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* unfinished chats stay here until the tab is closed */
const STORAGE_KEY = 'contact-chat';
const TYPING_TIME = 600;

function question(field: Field, answers: Answers) {
  if (field === 'name') return "Hi! What's your name?";
  if (field === 'email') return `Nice to meet you, ${answers.name}! What's your email address?`;
  return 'Thanks! What would you like to talk about?';
}

async function sendEmail(answers: Answers) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answers),
  });

  if (!response.ok) {
    const { error } = await response.json().catch(() => ({ error: '' }));
    throw new Error(error || 'The message could not be sent.');
  }
}

/* who wrote the message */
const chatIcons = { robot: 'fas fa-robot', user: 'fas fa-user' };

function ChatRow({ from, isEditing, children }: { from: 'robot' | 'user'; isEditing?: boolean; children: ReactNode }) {
  return (
    <div className={`chat-row from-${from} ${isEditing ? 'is-editing' : ''}`}>
      <span className="chat-icon"><i className={chatIcons[from]} aria-hidden="true"></i></span>
      {children}
    </div>
  );
}

function EditButton({ field, onClick }: { field: Field; onClick: () => void }) {
  return (
    <button type="button" className="chat-edit" aria-label={`Change your ${field}`} title={`Change your ${field}`} onClick={onClick}>
      <i className="fas fa-pen" aria-hidden="true"></i>
    </button>
  );
}

export default function ContactChat() {
  const [answers, setAnswers] = useState(emptyAnswers);
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState<Field | null>(null);
  const [status, setStatus] = useState<'open' | 'sending' | 'sent'>('open');
  const [notice, setNotice] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const sendRef = useRef<HTMLButtonElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /* what was in the box before an older answer was opened again */
  const heldDraft = useRef('');
  const hasStarted = useRef(false);

  const nextField = fields.find(field => !answers[field]);
  const active = editing ?? nextField;
  const isReview = !active && !isTyping && status !== 'sent';
  const answered = fields.filter(field => answers[field]).length;
  const canReset = status !== 'sending' && (answered > 0 || draft !== '');

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}');
      const text = (value: unknown) => (typeof value === 'string' ? value : '');
      /* the server has no sessionStorage, so this can only be read once the page has loaded */
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnswers({ name: text(saved.name), email: text(saved.email), message: text(saved.message) });
      setDraft(text(saved.draft));
    } catch {
      /* nothing saved, or the browser does not allow it */
    }
    setIsLoaded(true);

    return () => clearTimeout(typingTimer.current);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const unsent = editing ? heldDraft.current : draft;

    try {
      if (status === 'sent' || (!answers.name && !unsent)) sessionStorage.removeItem(STORAGE_KEY);
      else sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...answers, draft: unsent }));
    } catch {
      /* the chat works without it */
    }
  }, [isLoaded, answers, draft, editing, status]);

  /* shows the newest message, or the answer that is being changed as long as nothing is wrong with it */
  useEffect(() => {
    const messages = messagesRef.current;
    if (!messages) return;
    const edited = !notice && messages.querySelector<HTMLElement>('.is-editing');
    messages.scrollTop = edited ? edited.offsetTop - 20 : messages.scrollHeight;
  }, [answers, editing, isTyping, notice, status]);

  /* keeps the cursor in the box from one question to the next, but not before the visitor starts */
  useEffect(() => {
    if (!hasStarted.current || isTyping || status === 'sending') return;
    (inputRef.current ?? sendRef.current)?.focus({ preventScroll: true });
  }, [active, isTyping, status]);

  const closeEditing = () => {
    setEditing(null);
    setNotice('');
    setDraft(heldDraft.current);
  };

  const startEditing = (field: Field) => {
    if (!editing) heldDraft.current = draft;
    hasStarted.current = true;
    setEditing(field);
    setDraft(answers[field]);
    setNotice('');
  };

  const answer = () => {
    const value = active === 'name' ? draft.trim().replace(/\s+/g, ' ') : draft.trim();
    if (!active || !value || isTyping) return;

    hasStarted.current = true;

    if (active === 'email' && !emailPattern.test(value)) {
      setNotice("Hmm, that doesn't look like a valid email address. Could you check it?");
      return;
    }

    setAnswers({ ...answers, [active]: value });

    if (editing) {
      closeEditing();
      return;
    }

    setDraft('');
    setNotice('');
    setIsTyping(true);
    typingTimer.current = setTimeout(() => setIsTyping(false), TYPING_TIME);
  };

  const send = async () => {
    setStatus('sending');
    setNotice('');

    try {
      await sendEmail(answers);
      setStatus('sent');
    } catch (error) {
      setStatus('open');
      const reason = error instanceof Error ? error.message : 'The message could not be sent.';
      setNotice(`Oops! ${reason} Nothing is lost: you can try again, or write to my email address instead.`);
    }
  };

  const reset = () => {
    clearTimeout(typingTimer.current);
    heldDraft.current = '';
    hasStarted.current = true;
    setAnswers(emptyAnswers);
    setDraft('');
    setEditing(null);
    setStatus('open');
    setNotice('');
    setIsTyping(false);
    setIsResetting(false);
    requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      answer();
    }
    if (event.key === 'Escape' && editing) closeEditing();
  };

  const inputProps = {
    value: draft,
    onChange: (event: { target: { value: string } }) => setDraft(event.target.value),
    onKeyDown: handleKeyDown,
    placeholder: active && placeholders[active],
    'aria-label': `Your ${active}`,
    maxLength: active && maxLengths[active],
    className: 'chat-input',
  };

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <span className="chat-avatar" aria-hidden="true">M</span>
        <div className="chat-owner">
          <strong>Muddasar</strong>
          <span>Replies {replyTime}</span>
        </div>

        {isResetting ? (
          <div className="chat-confirm" role="group" aria-label="Start over?">
            <span>Start over?</span>
            <button type="button" autoFocus onClick={() => setIsResetting(false)}>No</button>
            <button type="button" onClick={reset}>Yes</button>
          </div>
        ) : (
          <>
            <div className="chat-progress">
              <span className="chat-steps" aria-hidden="true">
                {fields.map(field => <span key={field} className={answers[field] ? 'is-done' : ''}></span>)}
              </span>
              {status === 'sent' ? 'Sent' : nextField ? `${answered + 1} of ${fields.length}` : 'Review'}
            </div>
            {status !== 'sent' && (
              <button
                type="button"
                className="chat-reset"
                aria-label="Start over"
                title="Start over"
                disabled={!canReset}
                onClick={() => setIsResetting(true)}
              >
                <i className="fas fa-rotate-left" aria-hidden="true"></i>
              </button>
            )}
          </>
        )}
      </div>

      <div ref={messagesRef} className="chat-messages" role="log" aria-label="Conversation" tabIndex={0}>
        {fields.map((field, index) => {
          const isAsked = index === 0 || answers[fields[index - 1]];
          if (!isAsked || (isTyping && field === nextField)) return null;

          return (
            <Fragment key={field}>
              <ChatRow from="robot">
                <p className="chat-bubble">{question(field, answers)}</p>
              </ChatRow>
              {answers[field] && (
                <ChatRow from="user" isEditing={editing === field}>
                  <p className="chat-bubble">{answers[field]}</p>
                  {!isReview && !editing && status === 'open' && <EditButton field={field} onClick={() => startEditing(field)} />}
                </ChatRow>
              )}
            </Fragment>
          );
        })}

        {isReview && (
          <ChatRow from="robot">
            <div className="chat-bubble chat-review">
              <p>Is everything right? Then send it.</p>
              <dl>
                {fields.map(field => (
                  <div key={field}>
                    <dt>{field}</dt>
                    <dd>{answers[field]}</dd>
                    {status === 'open' && <EditButton field={field} onClick={() => startEditing(field)} />}
                  </div>
                ))}
              </dl>
            </div>
          </ChatRow>
        )}

        {notice && (
          <ChatRow from="robot">
            <p className="chat-bubble">{notice}</p>
          </ChatRow>
        )}

        {(isTyping || status === 'sending') && (
          <ChatRow from="robot">
            <div className="chat-bubble chat-typing"><span></span><span></span><span></span></div>
          </ChatRow>
        )}

        {status === 'sent' && (
          <ChatRow from="robot">
            <p className="chat-bubble">{`Your message is sent. Thanks for reaching out, ${answers.name}! I'll get back to you ${replyTime}.`}</p>
          </ChatRow>
        )}
      </div>

      <div className="chat-bar">
        {editing && (
          <div className="chat-editing">
            <span>Changing your {editing}</span>
            <button type="button" onClick={closeEditing}>Cancel</button>
          </div>
        )}

        {status === 'sent' ? (
          <button ref={sendRef} type="button" className="chat-wide is-plain" onClick={reset}>
            <i className="fas fa-plus" aria-hidden="true"></i> New message
          </button>
        ) : active ? (
          <div className="chat-field">
            {active === 'message' ? (
              <textarea {...inputProps} ref={inputRef as RefObject<HTMLTextAreaElement>} rows={1} />
            ) : (
              <input
                {...inputProps}
                key={active}
                ref={inputRef as RefObject<HTMLInputElement>}
                type={active === 'email' ? 'email' : 'text'}
                autoComplete={active}
              />
            )}
            <button
              type="button"
              className="chat-send"
              aria-label={editing ? 'Save' : 'Next'}
              disabled={!draft.trim() || isTyping}
              onClick={answer}
            >
              <i className={editing ? 'fas fa-check' : 'fas fa-paper-plane'} aria-hidden="true"></i>
            </button>
          </div>
        ) : (
          <button ref={sendRef} type="button" className="chat-wide" disabled={!isReview || status === 'sending'} onClick={send}>
            {status === 'sending' ? 'Sending...' : 'Send message'} <i className="fas fa-paper-plane" aria-hidden="true"></i>
          </button>
        )}
      </div>
    </div>
  );
}
