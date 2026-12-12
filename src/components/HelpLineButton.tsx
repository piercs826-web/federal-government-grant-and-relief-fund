import { Phone } from 'lucide-react';

export function HelpLineButton() {
  return (
    <a
      href="tel:07000222222"
      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
    >
      <Phone className="h-4 w-4" aria-hidden="true" />
      Call 0700-022-2222
    </a>
  );
}
