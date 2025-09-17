"use client";
import React, { useState } from 'react';
import { Search, Filter, MapPin, Leaf, Users, Shield, Heart, Star } from 'lucide-react';
import Link from 'next/link';

const Marketplace = () => {
  const [filters, setFilters] = useState({
    ecosystem: '',
    location: '',
    priceRange: '',
    sdgs: []
  });

  const projects: Array<{
    id: number;
    name: string;
    location: string;
    ecosystem: EcosystemType;
    area: string;
    pricePerCredit: number;
    availableCredits: number;
    totalCredits: number;
    cobenefits: string[];
    sdgs: number[];
    images: string[];
    verification: string;
    vintage: string;
    rating: number;
    reviews: number;
    organization: string;
    impactStory: string;
  }> = [
    {
      id: 1,
      name: 'Sundarbans Tiger Habitat Restoration',
      location: 'West Bengal, India',
      ecosystem: 'Mangrove',
      area: '450 Ha',
      pricePerCredit: 1250,
      availableCredits: 850,
      totalCredits: 1250,
      cobenefits: ['Tiger Habitat', 'Flood Protection', 'Local Employment', 'Fishery Support'],
      sdgs: [14, 15, 13, 1],
      images: ['https://images.pexels.com/photos/4894180/pexels-photo-4894180.jpeg'],
      verification: 'NCCR Verified',
      vintage: '2024',
      rating: 4.8,
      reviews: 24,
      organization: 'Bengal Conservation Society',
      impactStory: 'Protecting 450 hectares of critical tiger habitat while supporting 200+ families'
    },
    {
      id: 2,
      name: 'Chilika Lake Biodiversity Project',
      location: 'Odisha, India',
      ecosystem: 'Coastal Wetland',
      area: '600 Ha',
      pricePerCredit: 980,
      availableCredits: 1200,
      totalCredits: 1580,
      cobenefits: ['Migratory Birds', 'Fishery Support', 'Water Quality', 'Tourism'],
      sdgs: [6, 14, 15, 8],
      images: ['https://images.pexels.com/photos/4894172/pexels-photo-4894172.jpeg'],
      verification: 'NCCR Verified',
      vintage: '2024',
      rating: 4.9,
      reviews: 31,
      organization: 'Odisha Wetlands Trust',
      impactStory: 'Protecting Asia\'s largest brackish water lagoon and supporting local communities'
    },
    {
      id: 3,
      name: 'Pichavaram Seagrass Sanctuary',
      location: 'Tamil Nadu, India',
      ecosystem: 'Seagrass',
      area: '280 Ha',
      pricePerCredit: 1450,
      availableCredits: 420,
      totalCredits: 720,
      cobenefits: ['Marine Sanctuary', 'Tourism', 'Carbon Storage', 'Coastal Protection'],
      sdgs: [14, 8, 13, 11],
      images: ['https://images.pexels.com/photos/4894169/pexels-photo-4894169.jpeg'],
      verification: 'NCCR Verified',
      vintage: '2024',
      rating: 4.7,
      reviews: 18,
      organization: 'Tamil Nadu Marine Foundation',
      impactStory: 'Restoring critical seagrass beds for marine biodiversity and coastal resilience'
    },
    {
      id: 4,
      name: 'Kerala Backwaters Conservation',
      location: 'Kerala, India',
      ecosystem: 'Mangrove',
      area: '320 Ha',
      pricePerCredit: 1180,
      availableCredits: 650,
      totalCredits: 890,
      cobenefits: ['Water Quality', 'Tourism', 'Local Employment', 'Flood Control'],
      sdgs: [6, 8, 13, 11],
      images: ['https://images.pexels.com/photos/4894175/pexels-photo-4894175.jpeg'],
      verification: 'NCCR Verified',
      vintage: '2024',
      rating: 4.6,
      reviews: 22,
      organization: 'Kerala Backwaters Foundation',
      impactStory: 'Preserving unique backwater ecosystems while boosting eco-tourism'
    },
    {
      id: 5,
      name: 'Gujarat Salt Marsh Initiative',
      location: 'Gujarat, India',
      ecosystem: 'Salt Marsh',
      area: '180 Ha',
      pricePerCredit: 1350,
      availableCredits: 290,
      totalCredits: 450,
      cobenefits: ['Salt Production', 'Bird Habitat', 'Coastal Defense', 'Traditional Livelihoods'],
      sdgs: [1, 8, 13, 15],
      images: ['https://images.pexels.com/photos/4894171/pexels-photo-4894171.jpeg'],
      verification: 'NCCR Verified',
      vintage: '2024',
      rating: 4.5,
      reviews: 15,
      organization: 'Gujarat Coastal Trust',
      impactStory: 'Balancing traditional salt farming with ecological restoration'
    },
]
  type EcosystemType = 'Mangrove' | 'Seagrass' | 'Salt Marsh' | 'Coastal Wetland';

  const ecosystemColors: Record<EcosystemType, string> = {
    'Mangrove': 'from-green-500 to-teal-500',
    'Seagrass': 'from-blue-500 to-cyan-500',
    'Salt Marsh': 'from-purple-500 to-pink-500',
    'Coastal Wetland': 'from-teal-500 to-blue-500'
  };

  const ecosystems: EcosystemType[] = [
    'Mangrove',
    'Seagrass',
    'Salt Marsh',
    'Coastal Wetland'
  ];

 

  return (
    <div className="min-h-screen bg-slate-100 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Carbon Credit Marketplace</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover verified blue carbon projects with measurable impact on coastal ecosystems and communities
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-slate-50 rounded-xl shadow-lg border border-transparent p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-700 h-5 w-5" />
              <input
                type="text"
                placeholder="Search projects by name, location, or impact..."
                className="w-full pl-12 pr-4 py-3 border border-gray-400 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent text-lg placeholder:text-gray-400 text-black"
              />
            </div>
            
            <div className="flex flex-wrap gap-3">
              <select
                value={filters.ecosystem}
                onChange={(e) => setFilters(prev => ({ ...prev, ecosystem: e.target.value }))}
                className="px-4 py-3 border border-gray-400 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder:text-gray-600 text-black"
              >
                <option value="">All Ecosystems</option>
                <option value="mangrove">Mangrove</option>
                <option value="seagrass">Seagrass</option>
                <option value="saltmarsh">Salt Marsh</option>
                <option value="coastal_wetland">Coastal Wetland</option>
              </select>
              
              <select
                value={filters.location}
                onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                className="px-4 py-3 border border-gray-400 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent text-black"
              >
                <option value="">All States</option>
                <option value="west_bengal">West Bengal</option>
                <option value="odisha">Odisha</option>
                <option value="tamil_nadu">Tamil Nadu</option>
                <option value="kerala">Kerala</option>
                <option value="gujarat">Gujarat</option>
                <option value="andhra_pradesh">Andhra Pradesh</option>
              </select>
              
              <button className="flex items-center space-x-2 px-6 py-3 border border-gray-400 rounded-xl hover:bg-slate-50 transition-colors text-black">
                <Filter className="h-5 w-5" />
                <span>More Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-slate-600">
            <span className="font-semibold text-slate-900">{projects.length} projects</span> found
          </div>
          <select className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent">
            <option>Sort by: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Rating: Highest First</option>
            <option>Impact: Largest Area</option>
          </select>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map(project => (
            <div key={project.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 group">
              {/* Project Image */}
              <div className="relative h-56">
                <img
                  src={project.images[0]}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${ecosystemColors[project.ecosystem]} opacity-20`}></div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                    <Shield className="h-4 w-4 text-teal-600" />
                    <span className="text-xs font-medium text-slate-700">{project.verification}</span>
                  </div>
                </div>
                
                <div className="absolute top-4 right-4">
                  <button className="bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors">
                    <Heart className="h-5 w-5 text-slate-400 hover:text-coral-500" />
                  </button>
                </div>
                
                <div className="absolute bottom-4 left-4">
                  <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1">
                    <span className="text-white text-sm font-medium">{project.ecosystem}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {/* Project Header */}
                <div className="space-y-3 mb-6">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                    {project.name}
                  </h3>
                  
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Leaf className="h-4 w-4" />
                      <span>{project.area}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-slate-700">{project.rating}</span>
                    </div>
                    <span className="text-sm text-slate-500">({project.reviews} reviews)</span>
                  </div>

                  <p className="text-sm text-slate-600 line-clamp-2">
                    {project.impactStory}
                  </p>
                </div>

                {/* Co-benefits */}
                <div className="mb-6">
                  <div className="text-sm font-medium text-slate-700 mb-2">Co-benefits:</div>
                  <div className="flex flex-wrap gap-2">
                    {project.cobenefits.slice(0, 3).map((benefit, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-orange-50 text-orange-400 rounded-full text-xs font-medium border border-orange-200"
                      >
                        {benefit}
                      </span>
                    ))}
                    {project.cobenefits.length > 3 && (
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                        +{project.cobenefits.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Pricing and Availability */}
                <div className="bg-slate-50 rounded-xl p-4 mb-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="text-sm text-slate-600">Price per BCT</div>
                      <div className="text-2xl font-bold text-slate-900">₹{project.pricePerCredit}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-slate-600">Available</div>
                      <div className="text-lg font-semibold text-teal-600">{project.availableCredits} BCT</div>
                    </div>
                  </div>
                  
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-teal-500 to-seafoam-500 h-2 rounded-full"
                      style={{ width: `${(project.availableCredits / project.totalCredits) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {project.availableCredits} of {project.totalCredits} credits available
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <Link
                    href={`/project/${project.id}`}
                    className="flex-1 bg-gradient-to-r from-teal-500 to-seafoam-500 text-white py-3 px-4 rounded-xl font-semibold hover:from-teal-600 hover:to-seafoam-600 transition-all duration-200 text-center shadow-lg hover:shadow-teal-500/25"
                  >
                    View Details
                  </Link>
                  <button className="px-4 py-3 border border-teal-200 text-teal-600 rounded-xl hover:bg-teal-50 transition-colors font-medium">
                    Quick Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12 mb-8">
          <button className="bg-white border border-slate-200 text-slate-600 px-8 py-3 rounded-xl hover:bg-slate-50 transition-colors font-medium">
            Load More Projects
          </button>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;