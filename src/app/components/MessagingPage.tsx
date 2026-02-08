import { useState } from 'react';
import { Send, Search, MoreVertical, Check, CheckCheck } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Conversation {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  status?: 'pending' | 'accepted' | 'completed';
}

interface Message {
  id: string;
  sender: 'me' | 'other';
  content: string;
  timestamp: string;
  read: boolean;
}

export function MessagingPage() {
  const [selectedConversation, setSelectedConversation] = useState<string>('1');
  const [messageInput, setMessageInput] = useState('');

  const conversations: Conversation[] = [
    {
      id: '1',
      user: {
        name: 'Alex Thompson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
      },
      lastMessage: 'Hi! Is the laptop still available?',
      timestamp: '5 min ago',
      unread: true,
      status: 'pending'
    },
    {
      id: '2',
      user: {
        name: 'Olivia Martinez',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
      },
      lastMessage: 'Thanks for the rental! Everything worked perfectly.',
      timestamp: '2 hours ago',
      unread: false,
      status: 'completed'
    },
    {
      id: '3',
      user: {
        name: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150'
      },
      lastMessage: 'Can we extend the rental for 2 more days?',
      timestamp: '1 day ago',
      unread: true,
      status: 'accepted'
    },
    {
      id: '4',
      user: {
        name: 'Emma Williams',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
      },
      lastMessage: 'Perfect, I\'ll pick it up tomorrow at 2pm.',
      timestamp: '2 days ago',
      unread: false,
      status: 'accepted'
    }
  ];

  const messages: Record<string, Message[]> = {
    '1': [
      {
        id: '1',
        sender: 'other',
        content: 'Hi! I\'m interested in renting your MacBook Pro. Is it still available for next week?',
        timestamp: '10:30 AM',
        read: true
      },
      {
        id: '2',
        sender: 'me',
        content: 'Hi Alex! Yes, it\'s available. Which days were you thinking?',
        timestamp: '10:35 AM',
        read: true
      },
      {
        id: '3',
        sender: 'other',
        content: 'I\'d like to rent it from Feb 15-20. I need it for a project.',
        timestamp: '10:37 AM',
        read: true
      },
      {
        id: '4',
        sender: 'me',
        content: 'That works for me! That would be $75 total for 5 days. I can meet you on campus.',
        timestamp: '10:40 AM',
        read: true
      },
      {
        id: '5',
        sender: 'other',
        content: 'Sounds great! What\'s the best place to meet?',
        timestamp: '10:42 AM',
        read: false
      }
    ],
    '2': [
      {
        id: '1',
        sender: 'other',
        content: 'Thanks for the rental! Everything worked perfectly.',
        timestamp: 'Yesterday',
        read: true
      },
      {
        id: '2',
        sender: 'me',
        content: 'I\'m so glad! Thanks for taking good care of it. Would you mind leaving a review?',
        timestamp: 'Yesterday',
        read: true
      },
      {
        id: '3',
        sender: 'other',
        content: 'Already done! 5 stars ⭐',
        timestamp: 'Yesterday',
        read: true
      }
    ]
  };

  const currentConversation = conversations.find(c => c.id === selectedConversation);
  const currentMessages = messages[selectedConversation] || [];

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // Handle sending message
      setMessageInput('');
    }
  };

  const getStatusBadge = (status?: string) => {
    if (!status) return null;
    
    const statusConfig = {
      pending: { label: 'Request Pending', color: 'bg-yellow-100 text-yellow-700' },
      accepted: { label: 'Rental Accepted', color: 'bg-green-100 text-green-700' },
      completed: { label: 'Completed', color: 'bg-gray-100 text-gray-700' }
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <span className={`px-2 py-1 rounded-md text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="bg-gray-50 h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full py-6">
        <div className="bg-white rounded-lg shadow-sm h-full flex overflow-hidden">
          {/* Conversations List - Left Sidebar */}
          <div className="w-full sm:w-80 border-r border-gray-200 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto">
              {conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={`w-full p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors text-left ${
                    selectedConversation === conversation.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <ImageWithFallback
                        src={conversation.user.avatar}
                        alt={conversation.user.name}
                        className="w-12 h-12 rounded-full"
                      />
                      {conversation.unread && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`text-sm truncate ${conversation.unread ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>
                          {conversation.user.name}
                        </h3>
                        <span className="text-xs text-gray-500 ml-2">{conversation.timestamp}</span>
                      </div>
                      <p className={`text-sm truncate mb-1 ${conversation.unread ? 'text-gray-900' : 'text-gray-600'}`}>
                        {conversation.lastMessage}
                      </p>
                      {getStatusBadge(conversation.status)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area - Right Side */}
          {currentConversation ? (
            <div className="flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <ImageWithFallback
                    src={currentConversation.user.avatar}
                    alt={currentConversation.user.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{currentConversation.user.name}</h3>
                    {getStatusBadge(currentConversation.status)}
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical size={20} className="text-gray-600" />
                </button>
              </div>

              {/* Rental Request Card (if pending) */}
              {currentConversation.status === 'pending' && (
                <div className="p-4 bg-yellow-50 border-b border-yellow-200">
                  <div className="flex items-start space-x-3">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1625297672303-64bf96394e10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBtYWNib29rJTIwZGVza3xlbnwxfHx8fDE3NzA0OTA5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Item"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">Rental Request</h4>
                      <p className="text-sm text-gray-700 mb-3">MacBook Pro 14" • Feb 15-20 • $75 total</p>
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                          Accept Request
                        </button>
                        <button className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                          Decline
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {currentMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${message.sender === 'me' ? 'order-2' : 'order-1'}`}>
                      <div
                        className={`rounded-2xl px-4 py-2 ${
                          message.sender === 'me'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <div className={`flex items-center space-x-1 mt-1 text-xs text-gray-500 ${
                        message.sender === 'me' ? 'justify-end' : 'justify-start'
                      }`}>
                        <span>{message.timestamp}</span>
                        {message.sender === 'me' && (
                          message.read ? (
                            <CheckCheck size={14} className="text-blue-600" />
                          ) : (
                            <Check size={14} />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-end space-x-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              Select a conversation to start messaging
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
