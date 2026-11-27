import { Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "@/i18n/language-context";
import { Reveal } from "./Reveal";

const inputClassName =
  "w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary";

export const ContactSection = () => {
  const { t } = useLanguage();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    submitting: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true });

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        import.meta.env.VITE_EMAIL_JS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY
      );

      toast({
        title: t.contact.successTitle,
        description: t.contact.successText,
      });

      // Vider le formulaire après l'envoi
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Failed to send email:", error);
      toast({
        title: t.contact.errorTitle,
        description: t.contact.errorText,
        variant: "destructive",
      });
    } finally {
      setFormStatus({ submitting: false });
    }
  };

  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <Reveal as="h2" className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {t.contact.title} <span className="text-primary">{t.contact.titleAccent}</span>
        </Reveal>

        <Reveal as="p" delay={100} className="text-center text-foreground/75 mb-12 max-w-2xl mx-auto">
          {t.contact.intro}
        </Reveal>

        {/* Carte du formulaire, centrée */}
        <Reveal delay={200} className="mx-auto max-w-xl bg-card p-8 rounded-2xl shadow-lg text-left">
          <h3 className="text-2xl font-semibold mb-6">{t.contact.formTitle}</h3>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">{t.contact.name}</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
                className={inputClassName}
                placeholder={t.contact.namePlaceholder}
                onChange={handleChange}
                value={formData.name}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">{t.contact.email}</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                className={inputClassName}
                placeholder={t.contact.emailPlaceholder}
                onChange={handleChange}
                value={formData.email}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">{t.contact.message}</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className={cn(inputClassName, "resize-none")}
                placeholder={t.contact.messagePlaceholder}
                onChange={handleChange}
                value={formData.message}
              />
            </div>
            <button
              type="submit"
              disabled={formStatus.submitting}
              className="cosmic-button w-full flex items-center justify-center gap-2"
            >
              {formStatus.submitting ? t.contact.sending : t.contact.send}
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
