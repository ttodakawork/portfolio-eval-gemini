'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="container-padding section-padding container mx-auto max-w-2xl">
      <h1 className="text-primary-600 mb-8 text-center text-4xl font-bold">Contact</h1>

      <div className="bg-background border-border rounded-2xl border p-8 shadow-sm">
        {isSuccess ? (
          <div className="py-12 text-center">
            <div className="bg-secondary-500/10 text-secondary-500 mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full">
              <Send size={32} />
            </div>
            <h2 className="mb-2 text-2xl font-bold">Message sent successfully!</h2>
            <p className="text-muted mb-8">
              Thank you for reaching out. I will get back to you soon.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="bg-primary-600 hover:bg-primary-500 rounded-full px-6 py-2 font-medium text-white transition-colors"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="border-border bg-background focus:ring-primary-500 w-full rounded-lg border px-4 py-3 transition-shadow focus:ring-2 focus:outline-none"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="border-border bg-background focus:ring-primary-500 w-full rounded-lg border px-4 py-3 transition-shadow focus:ring-2 focus:outline-none"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="border-border bg-background focus:ring-primary-500 w-full resize-none rounded-lg border px-4 py-3 transition-shadow focus:ring-2 focus:outline-none"
                placeholder="How can I help you?"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary-600 hover:bg-primary-500 flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <span className="animate-pulse">Sending...</span>
              ) : (
                <>
                  <Send size={20} />
                  Send Message
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
