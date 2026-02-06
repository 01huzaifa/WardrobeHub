import { Phone, Mail, MapPin, Instagram, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/app/components/ui/card';

export function ContactSection() {
  const contactInfo = {
    phone: '+91 95688 71087',
    phone2: '+91 99279 77273',
    // email removed
    address: 'New Jeans Wala, Shop no. 345 Bara Bazaar, Mallital, Nainital. 263001',
    whatsapp: '+919568871087',
    instagram: 'https://www.instagram.com/new_jeans_wala?utm_source=qr&igsh=MWh5NjBrYWxsanFjeg%3D%3D',
    googleMaps: 'https://maps.app.goo.gl/JFYEkbunLAMyAFQP8',
  };

  return (
    <div className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Get in touch with us for any queries or visit our store
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Phone */}
          <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2 text-white">Phone</h3>
              <a href={`tel:${contactInfo.phone}`} className="block text-sm text-gray-300 hover:text-white mb-1">
                {contactInfo.phone}
              </a>
              <a href={`tel:${contactInfo.phone2}`} className="block text-sm text-gray-300 hover:text-white">
                {contactInfo.phone2}
              </a>
            </CardContent>
          </Card>

          {/* WhatsApp */}
          <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
            <CardContent className="p-6 text-center">
              <a
                href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2 text-white">WhatsApp</h3>
                <p className="text-sm text-gray-300">Chat with us</p>
              </a>
            </CardContent>
          </Card>

          {/* Instagram */}
          <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
            <CardContent className="p-6 text-center">
              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Instagram</h3>
                <p className="text-sm text-gray-300">@new_jeans_wala</p>
              </a>
            </CardContent>
          </Card>

          {/* Location */}
          <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
            <CardContent className="p-6 text-center">
              <a
                href={contactInfo.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-red-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Location</h3>
                <p className="text-sm text-gray-300">View on Map</p>
              </a>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <div className="border-t border-gray-700 pt-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 max-w-2xl mx-auto">
            <div>
              <h4 className="font-semibold mb-2">Address</h4>
              <p className="text-gray-300">{contactInfo.address}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Store Hours</h4>
              <p className="text-gray-300">Mon - Sat: 10AM - 8PM</p>
              <p className="text-gray-300">Sunday: 11AM - 6PM</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2026 New Jeans Wala. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}