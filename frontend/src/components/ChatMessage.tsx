import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';
import './ChatMessage.css';

interface ChatMessageProps {
  message: Message;
  onActionClick?: (action: string) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, onActionClick }) => {
  const isUser = message.role === 'user';
  const isError = message.metadata?.error;

  return (
    <div className={`chat-message ${isUser ? 'user-message' : 'assistant-message'} ${isError ? 'error-message' : ''}`}>
      <div className="message-avatar">
        {isUser ? (
          <div className="user-avatar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
        ) : (
          <div className="ai-avatar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
              <circle cx="9" cy="10" r="1.5"/>
              <circle cx="15" cy="10" r="1.5"/>
            </svg>
          </div>
        )}
      </div>

      <div className="message-content">
        <div className="message-header">
          <span className="message-sender">
            {isUser ? 'You' : 'TCS AI Assistant'}
          </span>
          <span className="message-time">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div className="message-text">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>

        {message.metadata?.intent && !isUser && (
          <div className="message-metadata">
            <span className="intent-badge">
              {message.metadata.intent.replace(/_/g, ' ')}
            </span>
            {message.metadata.confidence && (
              <span className="confidence-badge">
                {Math.round(message.metadata.confidence * 100)}% confident
              </span>
            )}
          </div>
        )}

        {message.metadata?.suggested_actions && message.metadata.suggested_actions.length > 0 && (
          <div className="suggested-actions">
            {message.metadata.suggested_actions.map((action: string, idx: number) => (
              <button
                key={idx}
                className="action-button"
                onClick={() => onActionClick?.(action.toLowerCase().replace(/\s+/g, '_'))}
              >
                {action}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
