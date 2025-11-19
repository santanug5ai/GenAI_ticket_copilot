import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from './ChatMessage';
import { QuickActions } from './QuickActions';
import { RecommendationPanel } from './RecommendationPanel';
import { sendMessage } from '../services/api';
import { Message, ConversationResponse } from '../types';
import './ConversationalInterface.css';

export const ConversationalInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `# Welcome to TCS Digital Portal! 👋

I'm your AI-powered assistant for all BUY service requests. I can help you with:

🎯 **Portfolio Information** - Explore our use cases and case studies
💼 **Skills & Expertise** - Find the right talent for your needs
🏆 **Certifications** - View our accreditations and partnerships
👥 **Pre-sales Engagement** - Connect with SMEs and consultants
🚀 **Incubation Requests** - Innovation and POC support
📊 **Project Status** - Track ongoing projects and reports

**How can I assist you today?**`,
      timestamp: new Date(),
      metadata: {}
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [showRecommendations, setShowRecommendations] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = messageText || inputMessage.trim();

    if (!textToSend || isLoading) return;

    // Add user message
    const userMessage: Message = {
      role: 'user',
      content: textToSend,
      timestamp: new Date(),
      metadata: {}
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Call API
      const response: ConversationResponse = await sendMessage({
        message: textToSend,
        conversation_id: conversationId,
        user_profile: {
          name: 'User',
          role: 'Business Analyst'
        }
      });

      // Update conversation ID
      if (response.conversation_id) {
        setConversationId(response.conversation_id);
      }

      // Add assistant response
      const assistantMessage: Message = {
        role: 'assistant',
        content: response.message,
        timestamp: new Date(),
        metadata: {
          intent: response.intent,
          confidence: response.confidence,
          suggested_actions: response.suggested_actions
        }
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Update recommendations
      if (response.recommendations && response.recommendations.length > 0) {
        setRecommendations(response.recommendations);
        setShowRecommendations(true);
      }

    } catch (error) {
      console.error('Error sending message:', error);

      // Add error message
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again or contact support.',
        timestamp: new Date(),
        metadata: { error: true }
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleQuickAction = (action: string) => {
    const quickActionMessages: { [key: string]: string } = {
      'portfolio': 'Show me TCS portfolio and case studies',
      'skills': 'I need to find skilled resources',
      'certifications': 'What certifications does TCS have?',
      'presales': 'I need pre-sales support',
      'incubation': 'I want to submit an incubation request',
      'projects': 'Show me project status'
    };

    const message = quickActionMessages[action];
    if (message) {
      handleSendMessage(message);
    }
  };

  return (
    <div className="conversational-interface">
      <div className="chat-container">
        <div className="messages-area">
          <div className="messages-list">
            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                message={message}
                onActionClick={handleQuickAction}
              />
            ))}

            {isLoading && (
              <div className="typing-indicator">
                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="typing-text">AI is thinking...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <QuickActions onActionClick={handleQuickAction} />
          )}
        </div>

        <div className="input-area">
          <div className="input-container">
            <textarea
              ref={inputRef}
              className="message-input"
              placeholder="Ask me anything about TCS services, portfolio, skills, or submit a request..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              rows={1}
              disabled={isLoading}
            />
            <button
              className="send-button"
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || isLoading}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="input-hints">
            <span className="hint-icon">💡</span>
            <span>Try: "Show me AI/ML case studies" or "I need Azure certified developers"</span>
          </div>
        </div>
      </div>

      {showRecommendations && recommendations.length > 0 && (
        <RecommendationPanel
          recommendations={recommendations}
          onClose={() => setShowRecommendations(false)}
          onRecommendationClick={(rec) => {
            console.log('Recommendation clicked:', rec);
          }}
        />
      )}
    </div>
  );
};
