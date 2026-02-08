import { Star, Calendar, MessageCircle, Shield, ChevronLeft, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockItems } from '../data/mockData';
import { useState } from 'react';

interface ItemDetailPageProps {
  itemId: string | null;
  onNavigate: (page: string) => void;
}

export function ItemDetailPage({ itemId, onNavigate }: ItemDetailPageProps) {
  const [selectedStartDate, setSelectedStartDate] = useState('');
  const [selectedEndDate, setSelectedEndDate] = useState('');
  
  const item = mockItems.find(i => i.id === itemId);

  if (!item) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Item not found</h2>
          <button
            onClick={() => onNavigate('browse')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Browse
          </button>
        </div>
      </div>
    );
  }

  const totalCost = selectedStartDate && selectedEndDate
    ? item.pricePerDay * Math.ceil((new Date(selectedEndDate).getTime() - new Date(selectedStartDate).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Button */}
        <button
          onClick={() => onNavigate('browse')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ChevronLeft size={20} />
          <span>Back to browse</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
              <div className="relative h-[400px] sm:h-[500px] bg-gray-100">
                <ImageWithFallback
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-2 rounded-lg text-sm font-medium text-gray-700 shadow-md">
                  {item.condition}
                </div>
              </div>
            </div>

            {/* Item Details */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-3">
                    {item.category}
                  </span>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{item.title}</h1>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Star className="text-yellow-400 fill-yellow-400" size={20} />
                      <span className="font-semibold text-gray-900">{item.rating}</span>
                      <span className="text-gray-600">({item.totalRatings} reviews)</span>
                    </div>
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-sm font-medium ${
                      item.availability === 'Available now'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {item.availability}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6 mb-6">
                <h2 className="font-semibold text-gray-900 mb-3">Description</h2>
                <p className="text-gray-700 leading-relaxed">{item.description}</p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="font-semibold text-gray-900 mb-4">Item Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-600">Condition</span>
                    <p className="font-medium text-gray-900">{item.condition}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Category</span>
                    <p className="font-medium text-gray-900">{item.category}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Price per day</span>
                    <p className="font-medium text-gray-900">${item.pricePerDay}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Location</span>
                    <p className="font-medium text-gray-900 flex items-center">
                      <MapPin size={14} className="mr-1" />
                      On Campus
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Reviews ({item.totalRatings})</h2>
              <div className="space-y-4">
                {/* Sample Reviews */}
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-start space-x-3">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
                      alt="Reviewer"
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-900">Alex Thompson</span>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="text-yellow-400 fill-yellow-400" size={14} />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">Great condition! Exactly as described.</p>
                      <span className="text-xs text-gray-500">2 weeks ago</span>
                    </div>
                  </div>
                </div>

                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-start space-x-3">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150"
                      alt="Reviewer"
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-900">Maria Garcia</span>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="text-yellow-400 fill-yellow-400" size={14} />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">Owner was very responsive and helpful. Highly recommend!</p>
                      <span className="text-xs text-gray-500">1 month ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card and Owner Info */}
          <div className="lg:col-span-1">
            {/* Booking Card */}
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20 mb-6">
              <div className="mb-6">
                <div className="flex items-baseline mb-2">
                  <span className="text-4xl font-bold text-blue-600">${item.pricePerDay}</span>
                  <span className="text-gray-600 ml-2">/day</span>
                </div>
                <p className="text-sm text-gray-600">Affordable student pricing</p>
              </div>

              {/* Date Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline mr-1" size={16} />
                  Select rental dates
                </label>
                <div className="space-y-3">
                  <input
                    type="date"
                    value={selectedStartDate}
                    onChange={(e) => setSelectedStartDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min={new Date().toISOString().split('T')[0]}
                  />
                  <input
                    type="date"
                    value={selectedEndDate}
                    onChange={(e) => setSelectedEndDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min={selectedStartDate || new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Cost Summary */}
              {totalCost > 0 && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Daily rate</span>
                    <span className="font-medium">${item.pricePerDay}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Number of days</span>
                    <span className="font-medium">
                      {Math.ceil((new Date(selectedEndDate).getTime() - new Date(selectedStartDate).getTime()) / (1000 * 60 * 60 * 24))}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-900">Total</span>
                      <span className="font-bold text-blue-600 text-xl">${totalCost}</span>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => onNavigate('messages')}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold mb-3"
              >
                Request to Rent
              </button>
              <button
                onClick={() => onNavigate('messages')}
                className="w-full px-6 py-3 bg-white text-gray-700 border-2 border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors font-semibold flex items-center justify-center space-x-2"
              >
                <MessageCircle size={18} />
                <span>Message Owner</span>
              </button>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Shield size={16} className="text-green-600" />
                  <span>Protected by StudentRent guarantee</span>
                </div>
              </div>
            </div>

            {/* Owner Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Owner</h3>
              <div className="flex items-center space-x-3 mb-4">
                <ImageWithFallback
                  src={item.owner.avatar}
                  alt={item.owner.name}
                  className="w-14 h-14 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-gray-900">{item.owner.name}</h4>
                    {item.owner.verified && (
                      <Shield className="text-blue-600" size={16} />
                    )}
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-yellow-400" size={14} />
                    <span className="text-sm font-medium text-gray-900">{item.owner.rating}</span>
                    <span className="text-sm text-gray-600">rating</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Member since</span>
                  <span className="font-medium text-gray-900">Jan 2024</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Response time</span>
                  <span className="font-medium text-gray-900">Within 1 hour</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total rentals</span>
                  <span className="font-medium text-gray-900">45+</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('profile')}
                className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
              >
                View Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
