import { DollarSign, Shield, Users, Recycle, ArrowRight, Check } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Affordable',
      description: 'Save money by renting instead of buying. Student-friendly pricing.'
    },
    {
      icon: Shield,
      title: 'Student-Verified',
      description: 'All users verified with university email. Safe and trustworthy.'
    },
    {
      icon: Users,
      title: 'Community-Driven',
      description: 'Built by students, for students. Share within your campus community.'
    },
    {
      icon: Recycle,
      title: 'Sustainable',
      description: 'Reduce waste and promote reuse. Good for you and the planet.'
    }
  ];

  const howItWorks = [
    { step: '1', title: 'Sign up with student email', description: 'Verify your university account' },
    { step: '2', title: 'Browse or list items', description: 'Find what you need or share what you have' },
    { step: '3', title: 'Connect and rent', description: 'Message owners and arrange rentals' },
    { step: '4', title: 'Rate and review', description: 'Build trust in the community' }
  ];

  const categories = [
    'Textbooks',
    'Electronics',
    'Kitchen Appliances',
    'Furniture',
    'Sports Equipment',
    'Clothing',
    'Musical Instruments',
    'Tools'
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Text Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm mb-6">
                <Shield size={16} />
                <span>University-Verified Students Only</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Rent what you need.<br />
                <span className="text-blue-600">Share what you don't.</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                A trusted rental exchange platform exclusively for verified university students. 
                Save money, support sustainability, and build community.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => onNavigate('login')}
                  className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                >
                  <span>Sign up with student email</span>
                  <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => onNavigate('browse')}
                  className="px-8 py-4 bg-white text-gray-700 rounded-lg border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-colors font-semibold"
                >
                  Browse items
                </button>
              </div>

              <div className="mt-8 flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Check size={18} className="text-green-600" />
                  <span>Free to join</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check size={18} className="text-green-600" />
                  <span>Secure platform</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check size={18} className="text-green-600" />
                  <span>Campus-verified</span>
                </div>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758270705290-62b6294dd044?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBzaGFyaW5nJTIwbGFwdG9wfGVufDF8fHx8MTc3MDU1MjIxN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Students sharing and collaborating"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-xl shadow-lg p-6 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">5,000+</div>
                  <div className="text-xs text-gray-600">Active Students</div>
                </div>
                <div className="text-center border-l border-r border-gray-200">
                  <div className="text-2xl font-bold text-blue-600">12,000+</div>
                  <div className="text-xs text-gray-600">Items Listed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">4.8★</div>
                  <div className="text-xs text-gray-600">Avg Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why StudentRent?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A rental platform designed specifically for the student community.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-blue-600" size={24} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get started in minutes. It's simple and secure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
                {/* Arrow connector for desktop */}
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-4 text-gray-300">
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Popular Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore thousands of items across various categories.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => onNavigate('browse')}
                className="bg-gray-50 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 border-2 border-transparent rounded-xl p-4 text-center transition-all"
              >
                <span className="text-sm font-medium">{category}</span>
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => onNavigate('browse')}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold inline-flex items-center space-x-2"
            >
              <span>View all items</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Join thousands of students already saving money and building community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('login')}
              className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              Sign up with student email
            </button>
            <button
              onClick={() => onNavigate('browse')}
              className="px-8 py-4 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-semibold border-2 border-blue-500"
            >
              Browse items
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
