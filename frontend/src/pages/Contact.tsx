import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const CONTACT_INFO = [
  {
    icon: MapPin,
    title: 'Our Address',
    lines: ['123 Food Street', 'Flavor City, FC 12345'],
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['+1 (555) 123-4567', 'Mon–Sun, 8am–10pm'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['support@quickbite.com', 'We reply within 24 hours'],
  },
  {
    icon: Clock,
    title: 'Business Hours',
    lines: ['Mon–Fri: 8am – 10pm', 'Sat–Sun: 9am – 11pm'],
  },
];

export default function Contact() {
  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-white/80 text-xl">
            Have a question or feedback? We'd love to hear from you.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {CONTACT_INFO.map(info => {
            const Icon = info.icon;
            return (
              <div key={info.title} className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{info.title}</h3>
                {info.lines.map((line, i) => (
                  <p key={i} className="text-muted-foreground text-sm">{line}</p>
                ))}
              </div>
            );
          })}
        </div>

        {/* Form + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ContactForm />
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border/50">
            <div className="h-full min-h-[400px] bg-muted flex flex-col items-center justify-center gap-4 p-8 text-center">
              <MapPin className="w-16 h-16 text-primary/30" />
              <div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-2">Find Us Here</h3>
                <p className="text-muted-foreground">123 Food Street, Flavor City, FC 12345</p>
                <p className="text-muted-foreground text-sm mt-1">Near the Central Market</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white font-semibold px-6 py-2.5 rounded-full hover:bg-primary/90 transition text-sm"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
