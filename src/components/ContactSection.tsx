import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link
    const mailtoLink = `mailto:tishyachauhan07@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.email}`;
    window.location.href = mailtoLink;
    
    toast({
      title: "Opening email client!",
      description: "Your message is ready to send.",
    });
  };

  return (
    <section id="contact" className="py-20 bg-card relative overflow-hidden">
      {/* Decorative blocks */}
      <div className="absolute top-20 left-20 w-12 h-12 bg-primary/20 minecraft-block animate-float hidden lg:block" />
      <div className="absolute bottom-20 right-20 w-16 h-16 bg-accent/20 minecraft-block animate-float hidden lg:block" style={{ animationDelay: '1.5s' }} />

      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-pixel text-4xl md:text-5xl text-foreground mb-4">
            <span className="text-primary">{'>'}</span> Contact Me
          </h2>
          <p className="font-silkscreen text-sm text-muted-foreground max-w-xl mx-auto">
            Ready to start a new adventure? Drop me a message!
          </p>
          <div className="w-32 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="minecraft-block bg-muted p-6">
              <h3 className="font-pixel text-xl text-gold mb-6">Get In Touch</h3>
              
              <div className="space-y-4">
                <a
                  href="mailto:tishyachauhan07@gmail.com"
                  className="flex items-center gap-4 p-3 bg-card minecraft-block hover:bg-primary/10 transition-colors group"
                >
                  <div className="w-10 h-10 bg-primary/20 minecraft-block flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Mail size={20} className="text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-pixel text-sm text-foreground">Email</p>
                    <p className="font-silkscreen text-xs text-muted-foreground">tishyachauhan07@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+918800512210"
                  className="flex items-center gap-4 p-3 bg-card minecraft-block hover:bg-accent/10 transition-colors group"
                >
                  <div className="w-10 h-10 bg-accent/20 minecraft-block flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Phone size={20} className="text-accent group-hover:text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-pixel text-sm text-foreground">Phone</p>
                    <p className="font-silkscreen text-xs text-muted-foreground">+91 8800512210</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-3 bg-card minecraft-block">
                  <div className="w-10 h-10 bg-gold/20 minecraft-block flex items-center justify-center">
                    <MapPin size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-pixel text-sm text-foreground">Location</p>
                    <p className="font-silkscreen text-xs text-muted-foreground">New Delhi, India</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 pt-6 border-t-2 border-border">
                <p className="font-pixel text-sm text-muted-foreground mb-4">Connect with me</p>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/tishyachauhan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 minecraft-block bg-card flex items-center justify-center hover:bg-primary transition-colors group"
                  >
                    <Github size={24} className="text-foreground group-hover:text-primary-foreground" />
                  </a>
                  <a
                    href="https://linkedin.com/in/tishyachauhan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 minecraft-block bg-card flex items-center justify-center hover:bg-accent transition-colors group"
                  >
                    <Linkedin size={24} className="text-foreground group-hover:text-accent-foreground" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="minecraft-block bg-muted p-6">
            <h3 className="font-pixel text-xl text-accent mb-6">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-pixel text-sm text-foreground mb-2 block">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-card minecraft-block font-silkscreen text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Steve"
                />
              </div>

              <div>
                <label className="font-pixel text-sm text-foreground mb-2 block">Your Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-card minecraft-block font-silkscreen text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="steve@minecraft.net"
                />
              </div>

              <div>
                <label className="font-pixel text-sm text-foreground mb-2 block">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-card minecraft-block font-silkscreen text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Let's build something amazing together..."
                />
              </div>

              <button
                type="submit"
                className="minecraft-btn font-pixel text-foreground w-full flex items-center justify-center gap-2"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
