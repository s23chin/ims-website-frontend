import { useState } from "react";
import { Send, MessageCircle, Mail, Phone, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import contactBg from "@/assets/supplybannerimage.png";

const getCurrentDateTimeLocal = () => {
  const now = new Date();
  now.setSeconds(0, 0);
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
};

export const Contact = () => {
  const [loading, setLoading] = useState(false);
  const minEta = getCurrentDateTimeLocal();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const etaValue = formData.get("eta") as string;

    if (!etaValue) {
      toast.error("ETA required", {
        description: "Please select ETA date and time.",
      });
      return;
    }

    const selectedDate = new Date(etaValue);
    const currentDate = new Date();

    currentDate.setSeconds(0, 0);
    currentDate.setMinutes(currentDate.getMinutes() - 1);

    if (selectedDate < currentDate) {
      toast.error("Invalid ETA", {
        description: "Please select current or future date and time.",
      });
      return;
    }

    const attachment = formData.get("attachment") as File | null;

    if (attachment && attachment.size > 10 * 1024 * 1024) {
      toast.error("File too large", {
        description: "Please upload a file smaller than 10MB.",
      });
      return;
    }

    setLoading(true);

    try {
     const response = await fetch("https://ims-backend-zlsi.onrender.com/api/contact", {
        method: "POST",
        body: formData,
});

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send request");
      }

      toast.success("Request sent", {
        description: "We'll be in touch within 30 minutes.",
      });

      form.reset();
    } catch (error) {
      console.error(error);

      toast.error("Failed to send request", {
        description: "Please try again or contact us on WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-16 md:py-20"
      style={{ backgroundImage: `url(${contactBg})` }}
    >
      <div className="absolute inset-0 bg-[#031827]/70" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Get in touch
            </div>

            <h2 className="mt-4 font-display text-4xl font-bold text-white md:text-5xl">
              Send a supply <span className="text-cyan-300">request.</span>
            </h2>

            <p className="mt-5 text-lg text-slate-300">
              Share your vessel details and ETA — we'll respond within 30 minutes.
            </p>

            <div className="mt-10 space-y-4 text-white">
              <ContactRow icon={MessageCircle} label="WhatsApp" value="+91 9137292573" />
              <ContactRow icon={Phone} label="Phone" value="+91 9137292573" />
              <ContactRow icon={Mail} label="Email" value="inport@zohomail.in" />
            </div>

            <Button asChild variant="whatsapp" size="lg" className="mt-8">
              <a href="https://wa.me/919137292573" target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          <form
            onSubmit={onSubmit}
            encType="multipart/form-data"
            className="space-y-5 rounded-[2rem] border border-white/10 bg-[#071827]/85 p-7 shadow-2xl backdrop-blur-md md:p-9 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Company Name" name="company" placeholder="e.g. ABC Shipping" required />
              <Field label="Vessel Name" name="vessel" placeholder="e.g. MV Ocean Star" required />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Port" name="port" placeholder="e.g. Nhava Sheva" required />
              <Field label="ETA" name="eta" type="datetime-local" min={minEta} required />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Supply Type" name="supply" placeholder="Provisions, Bonded..." required />
              <Field label="Email" name="email" type="email" placeholder="agent@line.com" required />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Phone" name="phone" placeholder="+91..." required />
            </div>

            <div>
              <Label htmlFor="notes" className="text-white">
                Notes
              </Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Any instructions..."
                className="mt-2 min-h-[120px] border-white/10 bg-cyan-950/60 text-white placeholder:text-white/50"
              />
            </div>

            <div>
              <Label htmlFor="attachment" className="text-white">
                Attachment
              </Label>

              <div className="mt-2 flex items-center gap-3 rounded-md border border-white/10 bg-cyan-950/60 px-4 py-3 text-white">
                <Upload className="h-5 w-5 text-cyan-400" />

                <Input
                  id="attachment"
                  name="attachment"
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,.xls,.xlsx"
                  className="cursor-pointer border-0 bg-transparent p-0 text-white file:mr-4 file:rounded-md file:border-0 file:bg-cyan-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-cyan-600"
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Upload PDF, DOC, DOCX, Excel, JPG, PNG or WEBP file. Max size 10MB.
              </p>
            </div>

            <Button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Supply Request"}
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Field = ({
  label,
  name,
  type = "text",
  placeholder,
  required,
  min,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  min?: string;
}) => (
  <div>
    <Label htmlFor={name} className="text-white">
      {label}
    </Label>
    <Input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      required={required}
      min={min}
      className="mt-2 border-white/10 bg-cyan-950/60 text-white placeholder:text-white/50"
    />
  </div>
);

const ContactRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) => (
  <div className="flex items-center gap-4">
    <Icon className="h-5 w-5 text-cyan-400" />
    <div>
      <div className="text-xs text-slate-300">{label}</div>
      <div className="font-medium text-white">{value}</div>
    </div>
  </div>
);