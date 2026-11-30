"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle, Loader2, Send } from "lucide-react";
import { saveContactMessage } from "@/lib/supabase/queries";

const serviceOptions = [
  "Kurumsal web sitesi",
  "E-ticaret sitesi",
  "İşletme otomasyonu",
  "Özel yazılım",
  "Mobil uygulama",
  "Yapay zekâ entegrasyonu",
  "Yazılım testi ve kalite",
  "Diğer",
];

const budgetOptions = [
  "5.000 TL altı",
  "5.000–15.000 TL",
  "15.000–30.000 TL",
  "30.000 TL üzeri",
  "Henüz belirlemedim",
];

const deliveryOptions = ["1 hafta", "2–4 hafta", "1–2 ay", "Esnek"];

const initialFormData = {
  name: "",
  company: "",
  email: "",
  service: "",
  budget: "",
  delivery: "",
  details: "",
};

type QuoteFormData = typeof initialFormData;
type QuoteField = keyof QuoteFormData;
type QuoteErrors = Partial<Record<QuoteField, string>>;

export default function QuoteRequestForm() {
  const [formData, setFormData] = useState<QuoteFormData>(initialFormData);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const pending = useRef(false);
  const detailsField = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get("hizmet");
    if (requestedService && serviceOptions.includes(requestedService)) {
      setFormData((previous) => ({ ...previous, service: requestedService }));
    }
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
    if (submitStatus !== "idle") setSubmitStatus("idle");

    if (event.target instanceof HTMLTextAreaElement) {
      event.target.style.height = "auto";
      event.target.style.height = `${event.target.scrollHeight}px`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current) return;

    const nextErrors: QuoteErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Adınızı ve soyadınızı yazın.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Geçerli bir e-posta adresi yazın: ornek@alan.com";
    }
    if (!formData.service) nextErrors.service = "İhtiyacınız olan hizmeti seçin.";
    if (!formData.budget) nextErrors.budget = "Bir bütçe aralığı seçin.";
    if (!formData.delivery) nextErrors.delivery = "Hedef teslimat süresini seçin.";
    if (!formData.details.trim()) nextErrors.details = "Projeniz hakkında kısa bir bilgi yazın.";

    setErrors(nextErrors);
    setSubmitStatus("idle");

    const firstError = Object.keys(nextErrors)[0] as QuoteField | undefined;
    if (firstError) {
      const field = event.currentTarget.elements.namedItem(firstError);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    const message = [
      "Teklif talebi",
      `İhtiyaç duyulan hizmet: ${formData.service}`,
      `Tahmini bütçe: ${formData.budget}`,
      `Hedef teslimat süresi: ${formData.delivery}`,
      formData.company.trim() ? `Firma: ${formData.company.trim()}` : undefined,
      "",
      "Proje hakkında bilgi:",
      formData.details.trim(),
    ]
      .filter((line): line is string => line !== undefined)
      .join("\n");

    pending.current = true;
    setIsSubmitting(true);

    try {
      const result = await saveContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message,
      });
      if (!result.success) throw new Error("Teklif talebi kaydedilemedi.");

      setSubmitStatus("success");
      setFormData(initialFormData);
      if (detailsField.current) detailsField.current.style.height = "auto";
    } catch {
      setSubmitStatus("error");
    } finally {
      pending.current = false;
      setIsSubmitting(false);
    }
  };

  const fieldError = (field: QuoteField) =>
    errors[field] ? (
      <span className="quote-field-error" id={`quote-${field}-error`}>
        {errors[field]}
      </span>
    ) : null;

  const fieldDescription = (field: QuoteField, hintId?: string) =>
    [hintId, errors[field] ? `quote-${field}-error` : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <form className="quote-form" onSubmit={handleSubmit} noValidate>
      <div className="quote-form-grid">
        <div className="quote-field">
          <label htmlFor="quote-name">Adınız ve soyadınız <span className="quote-required" aria-hidden="true">*</span></label>
          <input
            id="quote-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            value={formData.name}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={fieldDescription("name")}
          />
          {fieldError("name")}
        </div>

        <div className="quote-field">
          <label htmlFor="quote-company">Firma adı <span>İsteğe bağlı</span></label>
          <input
            id="quote-company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={160}
            value={formData.company}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>

        <div className="quote-field">
          <label htmlFor="quote-email">E-posta <span className="quote-required" aria-hidden="true">*</span></label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={fieldDescription("email")}
          />
          {fieldError("email")}
        </div>

        <div className="quote-field">
          <label htmlFor="quote-service">İhtiyacınız olan hizmet <span className="quote-required" aria-hidden="true">*</span></label>
          <select
            id="quote-service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={fieldDescription("service", "quote-service-hint")}
          >
            <option value="">Bir hizmet seçin</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <span className="quote-field-hint" id="quote-service-hint">
            Birden fazla hizmet gerekiyorsa proje alanında belirtebilirsiniz.
          </span>
          {fieldError("service")}
        </div>

        <div className="quote-field">
          <label htmlFor="quote-budget">Tahmini bütçeniz <span className="quote-required" aria-hidden="true">*</span></label>
          <select
            id="quote-budget"
            name="budget"
            required
            value={formData.budget}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={errors.budget ? true : undefined}
            aria-describedby={fieldDescription("budget")}
          >
            <option value="">Bütçe aralığı seçin</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {fieldError("budget")}
        </div>

        <div className="quote-field">
          <label htmlFor="quote-delivery">Hedef teslimat süresi <span className="quote-required" aria-hidden="true">*</span></label>
          <select
            id="quote-delivery"
            name="delivery"
            required
            value={formData.delivery}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={errors.delivery ? true : undefined}
            aria-describedby={fieldDescription("delivery")}
          >
            <option value="">Bir süre seçin</option>
            {deliveryOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {fieldError("delivery")}
        </div>

        <div className="quote-field quote-field-wide">
          <label htmlFor="quote-details">Projeniz hakkında bilgi <span className="quote-required" aria-hidden="true">*</span></label>
          <textarea
            ref={detailsField}
            className="resize-none"
            id="quote-details"
            name="details"
            rows={6}
            maxLength={4000}
            required
            value={formData.details}
            onChange={handleChange}
            disabled={isSubmitting}
            placeholder="Projenizin amacını, ihtiyaçlarınızı veya özellikle belirtmek istediklerinizi paylaşın."
            aria-invalid={errors.details ? true : undefined}
            aria-describedby={fieldDescription("details")}
          />
          {fieldError("details")}
        </div>
      </div>

      <button
        className="button button-dark quote-submit"
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting ? (
          <Loader2 size={17} className="animate-spin" aria-hidden="true" />
        ) : (
          <Send size={17} aria-hidden="true" />
        )}
        {isSubmitting ? "Gönderiliyor…" : "Teklif Talebi Gönder"}
      </button>

      <div className="quote-feedback" aria-live="polite" aria-atomic="true">
        {submitStatus === "success" && (
          <p className="form-success">
            <CheckCircle size={20} aria-hidden="true" />
            Talebiniz iletildi. Projeniz hakkında e-posta üzerinden iletişime geçeceğim.
          </p>
        )}
        {submitStatus === "error" && (
          <p className="form-error">
            <AlertCircle size={20} aria-hidden="true" />
            <span>
              Talebiniz gönderilemedi. Bilgileriniz formda duruyor; yeniden deneyebilir
              veya <a href="mailto:yusuffdemirci10@gmail.com">doğrudan e-posta gönderebilirsiniz</a>.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
