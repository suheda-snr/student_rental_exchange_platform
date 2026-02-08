import { Calendar, Package, MessageSquare, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DashboardPageProps {
  onNavigate: (page: string, itemId?: string) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  // Mock dashboard data
  const activeRentals = [
    {
      id: '1',
      itemTitle: 'MacBook Pro 14"',
      itemImage: 'https://images.unsplash.com/photo-1625297672303-64bf96394e10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBtYWNib29rJTIwZGVza3xlbnwxfHx8fDE3NzA0OTA5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      renter: 'Michael Chen',
      renterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      startDate: '2026-02-05',
      endDate: '2026-02-12',
      status: 'active',
      dailyRate: 15
    },
    {
      id: '2',
      itemTitle: 'Canon EOS Camera',
      itemImage: 'https://images.unsplash.com/photo-1735980968208-1b85bdcd857b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBkc2xyJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcwNTM2NzU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      renter: 'Emma Williams',
      renterAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      startDate: '2026-02-06',
      endDate: '2026-02-10',
      status: 'active',
      dailyRate: 12
    }
  ];

  const upcomingReturns = [
    {
      id: '1',
      itemTitle: 'NutriBullet Blender',
      itemImage: 'https://images.unsplash.com/photo-1762186540963-efa1702b3379?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwYmxlbmRlciUyMGFwcGxpYW5jZXxlbnwxfHx8fDE3NzA1NTIyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      returnDate: '2026-02-09',
      owner: 'Sophia Lee',
      ownerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'
    },
    {
      id: '2',
      itemTitle: 'Mountain Bike',
      itemImage: 'https://images.unsplash.com/photo-1760588774804-7e048f01f50c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwYmlrZSUyMG1vZGVybnxlbnwxfHx8fDE3NzA1NTIyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      returnDate: '2026-02-11',
      owner: 'James Rodriguez',
      ownerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
    }
  ];

  const recentMessages = [
    {
      id: '1',
      sender: 'Alex Thompson',
      senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      message: 'Hi! Is the laptop still available for next week?',
      time: '5 min ago',
      unread: true
    },
    {
      id: '2',
      sender: 'Olivia Martinez',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      message: 'Thanks for the rental! Everything worked perfectly.',
      time: '2 hours ago',
      unread: false
    },
    {
      id: '3',
      sender: 'David Kim',
      senderAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
      message: 'Can we extend the rental for 2 more days?',
      time: '1 day ago',
      unread: true
    }
  ];

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const today = new Date();
    const diff = Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your rentals.</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="text-blue-600" size={24} />
              </div>
              <TrendingUp className="text-green-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">8</div>
            <div className="text-sm text-gray-600">Active Rentals</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="text-green-600" size={24} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">3</div>
            <div className="text-sm text-gray-600">Upcoming Returns</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="text-purple-600" size={24} />
              </div>
              <div className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                2
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">5</div>
            <div className="text-sm text-gray-600">Unread Messages</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-yellow-600" size={24} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">$567</div>
            <div className="text-sm text-gray-600">This Month's Earnings</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Active Rentals and Upcoming Returns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Rentals */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Active Rentals</h2>
                  <button
                    onClick={() => onNavigate('browse')}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    View all
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {activeRentals.map((rental) => (
                    <div
                      key={rental.id}
                      className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => onNavigate('messages')}
                    >
                      <ImageWithFallback
                        src={rental.itemImage}
                        alt={rental.itemTitle}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 mb-1">{rental.itemTitle}</h3>
                        <div className="flex items-center space-x-2 mb-2">
                          <ImageWithFallback
                            src={rental.renterAvatar}
                            alt={rental.renter}
                            className="w-5 h-5 rounded-full"
                          />
                          <span className="text-sm text-gray-600">Rented by {rental.renter}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            <Clock size={14} className="inline mr-1" />
                            {getDaysRemaining(rental.endDate)} days remaining
                          </div>
                          <div className="text-sm font-semibold text-blue-600">
                            ${rental.dailyRate}/day
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Upcoming Returns */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Upcoming Returns</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {upcomingReturns.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => onNavigate('messages')}
                    >
                      <div className="flex items-center space-x-4">
                        <ImageWithFallback
                          src={item.itemImage}
                          alt={item.itemTitle}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{item.itemTitle}</h3>
                          <div className="flex items-center space-x-2">
                            <ImageWithFallback
                              src={item.ownerAvatar}
                              alt={item.owner}
                              className="w-5 h-5 rounded-full"
                            />
                            <span className="text-sm text-gray-600">{item.owner}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900 mb-1">
                          {new Date(item.returnDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                        <div className="text-xs text-gray-600">Return date</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Messages */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Messages</h2>
                  <button
                    onClick={() => onNavigate('messages')}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center"
                  >
                    View all
                    <ArrowRight size={14} className="ml-1" />
                  </button>
                </div>
              </div>
              <div className="divide-y divide-gray-200">
                {recentMessages.map((message) => (
                  <button
                    key={message.id}
                    onClick={() => onNavigate('messages')}
                    className="w-full p-4 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <ImageWithFallback
                          src={message.senderAvatar}
                          alt={message.sender}
                          className="w-10 h-10 rounded-full"
                        />
                        {message.unread && (
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`text-sm truncate ${message.unread ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>
                            {message.sender}
                          </h4>
                          <span className="text-xs text-gray-500 ml-2">{message.time}</span>
                        </div>
                        <p className={`text-sm truncate ${message.unread ? 'text-gray-900' : 'text-gray-600'}`}>
                          {message.message}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="p-4 border-t border-gray-200">
                <button
                  onClick={() => onNavigate('messages')}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  View All Messages
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm mt-6 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('browse')}
                  className="w-full px-4 py-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium text-left"
                >
                  + List a New Item
                </button>
                <button
                  onClick={() => onNavigate('browse')}
                  className="w-full px-4 py-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium text-left"
                >
                  Browse Items
                </button>
                <button
                  onClick={() => onNavigate('profile')}
                  className="w-full px-4 py-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium text-left"
                >
                  View My Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
