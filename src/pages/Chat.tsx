import { useState } from 'react';
import { Send, Paperclip, Zap, Settings } from 'lucide-react';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: 'Hello! I\'m your AI Assistant. I can help you with coding, writing, analysis, and much more. What would you like to know?',
      timestamp: new Date(Date.now() - 3600000).toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userInput = input;

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: userInput,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI response with intelligent replies
    setTimeout(() => {
      const responses = [
        `That's a great question about "${userInput}". In software development, this involves understanding the core concepts and applying best practices. Would you like me to elaborate on any specific aspect?`,
        `I can help you with "${userInput}". This is a common challenge that many developers face. Let me break it down step by step for you.`,
        `Interesting topic! "${userInput}" relates to several important principles in modern web development. Here's what you need to know...`,
        `Great choice! "${userInput}" is something I can definitely assist with. Based on your question, I'd recommend starting with the fundamentals and building up from there.`,
        `I understand you're asking about "${userInput}". This is a key concept in full-stack development. Let me explain how it works in practice.`,
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: randomResponse,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setLoading(false);
    }, 1000);
  };

  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
    // Auto-send after a short delay
    setTimeout(() => {
      const userMessage: Message = {
        id: Date.now(),
        role: 'user',
        content: prompt,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setInput('');
      setLoading(true);

      setTimeout(() => {
        const responses = [
          `That's a great question about "${prompt}". In software development, this involves understanding the core concepts and applying best practices. Would you like me to elaborate on any specific aspect?`,
          `I can help you with "${prompt}". This is a common challenge that many developers face. Let me break it down step by step for you.`,
          `Interesting topic! "${prompt}" relates to several important principles in modern web development. Here's what you need to know...`,
        ];
        
        const assistantMessage: Message = {
          id: Date.now() + 1,
          role: 'assistant',
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date().toLocaleTimeString(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setLoading(false);
      }, 1000);
    }, 100);
  };

  const suggestedPrompts = [
    'Help me debug this code',
    'Write a React component',
    'Explain machine learning',
    'Create a project plan',
  ];

  return (
    <div className="flex h-full flex-col p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">AI Chat Assistant</h1>
          <p className="mt-2 text-slate-400">Powered by advanced AI models</p>
        </div>
        <button className="rounded-lg border border-slate-700 bg-slate-800/40 p-3 text-slate-300 hover:bg-slate-800/60">
          <Settings className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto rounded-xl border border-slate-700 bg-slate-800/30 backdrop-blur-sm p-6 mb-6">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <Zap className="mx-auto mb-4 h-12 w-12 text-violet-400" />
              <p className="text-slate-400">Start a conversation with the AI</p>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-md rounded-lg px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white'
                    : 'border border-slate-700 bg-slate-800/50 text-slate-200'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <span className="mt-1 block text-xs opacity-70">{message.timestamp}</span>
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="space-y-2 rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3">
              <div className="flex gap-2">
                <div className="h-2 w-2 rounded-full bg-slate-500 animate-bounce"></div>
                <div className="h-2 w-2 rounded-full bg-slate-500 animate-bounce [animation-delay:0.2s]"></div>
                <div className="h-2 w-2 rounded-full bg-slate-500 animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {messages.length === 1 && (
        <div className="mb-6 grid gap-3 grid-cols-2">
          {suggestedPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handlePromptClick(prompt)}
              className="rounded-lg border border-slate-700 bg-slate-800/40 p-3 text-left text-sm text-slate-300 hover:bg-slate-800/60 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      <div className="flex gap-3">
        <button className="rounded-lg border border-slate-700 bg-slate-800/40 p-3 text-slate-300 hover:bg-slate-800/60">
          <Paperclip className="h-5 w-5" />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask me anything..."
          className="flex-1 rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-3 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500/50"
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 p-3 text-white hover:from-violet-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
