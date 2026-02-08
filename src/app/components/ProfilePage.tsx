import { Shield, Star, MapPin, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockItems } from '../data/mockData';

interface ProfilePageProps {
  onNavigate: (page: string, itemId?: string) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  // Mock user data
  const user = {
    id: 'user1',
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
    university: 'University of California',
    major: 'Computer Science',
    year: 'Junior',
    memberSince: 'January 2024',
    verified: true,
    rating: 4.9,
    totalReviews: 67,
    totalRentals: 89,
    responseTime: 'Within 1 hour',
    bio: 'Tech enthusiast and avid reader. Happy to share my stuff with fellow students! Always open to making campus life easier for everyone.'
  };

  // User's listed items (subset of mock items)
  const userItems = mockItems.slice(0, 3);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            {/* Avatar */}
            <ImageWithFallback
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-full"
            />

            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{user.name}</h1>
                {user.verified && (
                  <div className="flex items-center space-x-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    <Shield size={14} />
                    <span className="font-medium">Verified Student</span>
                  </div>
                )}
              </div>

              <div className="space-y-1 mb-4">
                <p className="text-gray-700">{user.major} • {user.year}</p>
                <p className="text-gray-600 flex items-center">
                  <MapPin size={16} className="mr-1" />
                  {user.university}
                </p>
                <p className="text-sm text-gray-500 flex items-center">
                  <Calendar size={14} className="mr-1" />
                  Member since {user.memberSince}
                </p>
              </div>

              <p className="text-gray-700 mb-4 max-w-2xl">{user.bio}</p>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <Star className="text-yellow-400 fill-yellow-400" size={20} />
                  <span className="font-semibold text-gray-900">{user.rating}</span>
                  <span className="text-gray-600">({user.totalReviews} reviews)</span>
                </div>
                <div className="text-gray-600">•</div>
                <div className="text-gray-900">
                  <span className="font-semibold">{user.totalRentals}</span>
                  <span className="text-gray-600"> completed rentals</span>
                </div>
                <div className="text-gray-600">•</div>
                <div className="text-gray-900">
                  <span className="font-semibold">{user.responseTime}</span>
                  <span className="text-gray-600"> response time</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col space-y-2 w-full sm:w-auto">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium whitespace-nowrap">
                Edit Profile
              </button>
              <button className="px-6 py-2 bg-white text-gray-700 border-2 border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">
                Settings
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-3xl font-bold text-blue-600 mb-1">{userItems.length}</div>
            <div className="text-sm text-gray-600">Active Listings</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-3xl font-bold text-green-600 mb-1">12</div>
            <div className="text-sm text-gray-600">Items Rented Out</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-3xl font-bold text-purple-600 mb-1">$234</div>
            <div className="text-sm text-gray-600">Total Earnings</div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-lg shadow-sm">
          {/* Tab Headers */}
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6">
              <button className="py-4 border-b-2 border-blue-600 text-blue-600 font-medium">
                My Listings ({userItems.length})
              </button>
              <button className="py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900">
                Reviews ({user.totalReviews})
              </button>
              <button className="py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900">
                About
              </button>
            </div>
          </div>

          {/* Tab Content - My Listings */}
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {userItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onNavigate('item-detail', item.id)}
                  className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer group"
                >
                  <div className="relative h-48 bg-gray-200">
                    <ImageWithFallback
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-md text-xs font-medium">
                      {item.condition}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{item.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-blue-600">${item.pricePerDay}/day</span>
                      <div className="flex items-center space-x-1">
                        <Star className="text-yellow-400 fill-yellow-400" size={14} />
                        <span className="text-sm font-medium">{item.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                + Add New Item
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Reviews</h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
                alt="Reviewer"
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">Alex Thompson</h4>
                    <p className="text-sm text-gray-600">Rented: MacBook Pro 14"</p>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={16} />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-2">
                  Excellent experience! Sarah was very responsive and the item was exactly as described. 
                  Would definitely rent from her again.
                </p>
                <span className="text-sm text-gray-500">2 weeks ago</span>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150"
                alt="Reviewer"
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">Maria Garcia</h4>
                    <p className="text-sm text-gray-600">Rented: Calculus Textbook Bundle</p>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={16} />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-2">
                  Super helpful and easy to coordinate with. The textbooks were in great condition and 
                  saved me so much money!
                </p>
                <span className="text-sm text-gray-500">1 month ago</span>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
                alt="Reviewer"
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">Chris Johnson</h4>
                    <p className="text-sm text-gray-600">Rented: Canon Camera</p>
                  </div>
                  <div className="flex items-center">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={16} />
                    ))}
                    <Star className="text-gray-300" size={16} />
                  </div>
                </div>
                <p className="text-gray-700 mb-2">
                  Good rental experience overall. Item was as described and pickup was easy.
                </p>
                <span className="text-sm text-gray-500">2 months ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
