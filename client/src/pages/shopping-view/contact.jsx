import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Send, MessageCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import BgImage from "@/assets/shopBg.jpg";
import { useTranslation } from "react-i18next";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call (replace with real backend later)
    setTimeout(() => {
      toast({
        title: t("contact.sent"),
        description: t("contact.responseTime"),
      });
      setFormData({ fullName: "", email: "", phone: "", message: "" });
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* HERO SECTION WITH BACKGROUND IMAGE */}
      <div
        className="relative h-[580px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url(${BgImage})`,
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center max-w-3xl px-6">
          <h1 className="gradient-heading text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
            {t("contact.title")}
          </h1>
          <p className="text-md md:text-xl text-white/90 max-w-md mx-auto">
            {t("contact.subtitle")}
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 backdrop-blur-sm">
              <a
                href="https://wa.me/213796952361"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                {t("contact.whatsapp")}
              </a>
            </Button>
            <Button
              variant="default"
              className="border-white bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-asugen-dark"
            >
              <a href="tel:0796952361" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                {t("contact.call")}
              </a>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 flex flex-col items-center">
          <span className="text-sm tracking-widest">SCROLL</span>
          <div className="w-px h-12 bg-white/40 mt-2" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* CONTACT FORM */}
          <div className="lg:col-span-7">
            <Card className="glass-card shadow-xl">
              <CardHeader>
                <CardTitle className="text-3xl font-semibold">
                  {t("contact.formTitle")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="fullName">{t("contact.fullName")}</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder={t("contact.fullNamePlaceholder")}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">{t("forms.email.label")}</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone">{t("forms.phone.label")}</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="07 96 95 23 61"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">{t("contact.message")}</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder={t("contact.messagePlaceholder")}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-14 text-lg bg-asugen-orange hover:bg-asugen-orange/90 flex items-center justify-center gap-3"
                  >
                    {isLoading ? (
                      t("contact.sending")
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        {t("contact.send")}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* CONTACT INFORMATION + MAP */}
          <div className="lg:col-span-5 space-y-8">
            {/* Info Cards */}
            <div className="space-y-6 ">
              <Card className="glass-card flex items-start gap-5 p-6">
                <MapPin className="w-8 h-8 text-asugen-orange mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">
                    {t("contact.address")}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Aokas, Bejaïa, Algérie
                  </p>
                </div>
              </Card>

              <Card className="glass-card flex items-start gap-5 p-6">
                <Phone className="w-8 h-8 text-asugen-orange mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">
                    {t("contact.phone")}
                  </h4>
                  <a
                    href="tel:0796952361"
                    className="text-2xl font-bold text-asugen-orange hover:text-asugen-orange/80 transition-colors"
                  >
                    0796 95 23 61
                  </a>
                </div>
              </Card>

              <Card className="glass-card flex items-start gap-5 p-6">
                <Mail className="w-8 h-8 text-asugen-orange mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">
                    {t("forms.email.label")}
                  </h4>
                  <a
                    href="mailto:contact@asugen.com"
                    className="text-md md:text-xl font-medium text-asugen-orange hover:text-asugen-orange/80 transition-colors"
                  >
                    contact@asugen.com
                  </a>
                </div>
              </Card>
            </div>

            {/* Google Map */}
            <Card className="glass-card overflow-hidden">
              <CardHeader className="pb-3">
                <CardTitle className="text-xl">{t("contact.findUs")}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.8!2d5.247354214497007!3d36.635006155787316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDM4JzA2LjAiTiA1wrAxNCc1MC4wIkU!5e0!3m2!1sfr!2sdz!4v1740000000000"
                  width="100%"
                  height="340"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Asugen - Aokas, Bejaïa"
                />
              </CardContent>
            </Card>

            <p className="text-center text-sm text-muted-foreground">
              {t("contact.responseTime")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
