import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Loader2, Search, AlertCircle, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function GrantCheck() {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    if (!supabase) {
      setErrorMessage('Eligibility checks are temporarily unavailable. Please try again later.');
      setStatus('error');
      return;
    }

    const { error } = await supabase.from('grant_eligibility_checks').insert({
      full_name: fullName.trim(),
      phone_number: phoneNumber.trim(),
    });

    if (error) {
      setErrorMessage('We could not record your details. Please check your connection and try again.');
      setStatus('error');
      return;
    }

    setStatus('success');
    setFullName('');
    setPhoneNumber('');
  }

  return (
    <section className="bg-white py-16 sm:py-20" id="grants">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Other grants
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Check for other eligible grants
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Leave your name and phone number and our team will check which
              other government grants and support programmes you may qualify
              for, then contact you with the details.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-emerald-900">
                Checking is completely free. We will never ask you for money,
                your PIN, your OTP or your BVN — anyone who does is a fraudster.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm sm:p-8">
            {status === 'success' ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="text-lg font-bold text-gray-900">Details received</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    Thank you. Our team will review programmes you may qualify
                    for and reach you on the number you provided.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="rounded-xl border border-emerald-600 px-5 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
                >
                  Check for another person
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="grant-name" className="block text-sm font-semibold text-gray-900">
                    Full name
                  </label>
                  <input
                    id="grant-name"
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Amina Bello"
                    className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  />
                </div>

                <div>
                  <label htmlFor="grant-phone" className="block text-sm font-semibold text-gray-900">
                    Phone number
                  </label>
                  <input
                    id="grant-phone"
                    type="tel"
                    required
                    maxLength={20}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g. 0803 000 0000"
                    className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    We only use your number to contact you about grants — nothing else.
                  </p>
                </div>

                {status === 'error' && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                    <p className="text-sm text-red-800">{errorMessage}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Search className="h-4 w-4" aria-hidden="true" />
                  )}
                  {status === 'submitting' ? 'Checking…' : 'Check my eligibility'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
