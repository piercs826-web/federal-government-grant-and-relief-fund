import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface QA {
  q: string;
  a: string;
}

interface Category {
  name: string;
  items: QA[];
}

const CATEGORIES: Category[] = [
  {
    name: 'About the programme',
    items: [
      { q: 'What is NERSI?', a: 'NERSI — the National Emergency Relief and Stabilisation Intervention — is a relief programme run by the Federal Ministry of Humanitarian Affairs and Poverty Reduction. It pays a one-off ₦50,000 into the mobile wallet of each selected household.' },
      { q: 'How much will I receive?', a: '₦50,000, paid once. Nothing is deducted — the full amount arrives in your wallet.' },
      { q: 'Is it a loan?', a: 'No. It is a grant from the Federal Government of Nigeria. You do not pay it back, and you do not pay any fee to receive it.' },
      { q: 'Who is eligible?', a: 'Households are selected from the National Social Register and verified national identity records, screened to reach poor and vulnerable households. You cannot apply — if you are selected, you get an SMS.' },
      { q: 'Why was I selected? How did you get my number?', a: 'Your number came from the same verified national records used to select households. It is shared only with the payment provider delivering your money.' },
      { q: 'Is my personal information safe?', a: 'Yes. Your details are used only to pay you under NERSI and are protected under the Nigeria Data Protection Act 2023. No one from the programme will ever ask for your PIN, OTP or BVN.' },
      { q: 'Who are ALAT, MoMo PSB and NairaGram?', a: 'They are the three approved payment providers: ALAT is the digital bank of Wema Bank; MoMo PSB is a licensed Payment Service Bank; NairaGram is a digital money transfer service.' },
      { q: 'Is it only for some states or groups?', a: 'No. NERSI covers all six geopolitical zones. Households are included based on need alone, and payments are made in phases.' },
      { q: 'Does it cost anything?', a: 'Nothing at all. A POS agent may charge their usual withdrawal fee when you cash out — ask what it is before you withdraw.' },
    ],
  },
  {
    name: 'Selection and accepting',
    items: [
      { q: 'How will I know I have been selected?', a: 'You get an SMS from one of the three providers with a code to dial. For example: "Relief! FGN has selected you to receive ₦50,000 under NERSI to help with living costs. This is FREE. Enq? Call 07000222222. Dial *945*23# to accept." You can also dial your provider\u2019s code at any time to check.' },
      { q: 'How do I accept?', a: 'Dial the code in the message and follow the steps. Your wallet opens, the ₦50,000 is credited, and an SMS confirms it. Nothing is paid until you accept.' },
      { q: 'Do I need a smartphone or data?', a: 'No. The codes work on any basic phone, with no internet needed.' },
      { q: 'Is there a deadline?', a: 'Accept as soon as you can. If you have not accepted yet, reminders are sent.' },
      { q: 'I said No by mistake. What do I do?', a: 'Your choice is recorded, but you can change it — dial the code again and choose Yes.' },
      { q: 'Others have been paid but not me. Why?', a: 'Payments go out in phases, with a limited number of households per phase. Dial your provider\u2019s code to check — if it says "You are currently not selected to receive this relief support", you are simply not in this phase. No one can add you or speed up payment for a fee. Anyone claiming so is a fraudster.' },
    ],
  },
  {
    name: 'Getting your money',
    items: [
      { q: 'How will I know the money has arrived?', a: 'You get an SMS confirming the credit. You can also dial your provider\u2019s code to check your wallet balance.' },
      { q: 'Where and how do I withdraw the money?', a: 'A POS agent is usually quickest — send the money from your wallet to the agent and collect your cash. ALAT: dial *945*23*Account Number*Amount# from your registered phone or visit any Wema Bank branch. MoMo PSB: visit any MoMo or POS agent, dial *671*0#, or use the MoMo NG App. NairaGram: dial *726*00# and follow the steps.' },
      { q: 'Can I take part of the money and keep the rest?', a: 'Yes. Whatever you do not withdraw stays safely in your wallet.' },
      { q: 'Can I send money to a bank account or another person?', a: 'Yes — use your provider\u2019s code or app to transfer to a bank account or another wallet.' },
      { q: 'Can someone collect the money for me?', a: 'No. The money is paid to your phone number. A trusted family member may help you dial, but always enter your PIN yourself. Never hand over your phone, PIN or OTP.' },
    ],
  },
  {
    name: 'If something goes wrong',
    items: [
      { q: 'The code does not work', a: 'Check your signal and try again. If it still fails, call your provider\u2019s help line.' },
      { q: 'I lost my phone or SIM', a: 'Call your provider immediately so your wallet can be protected. Replace the SIM with the same phone number — your money stays safely in the wallet.' },
      { q: 'Someone says the payment was a mistake and asks for it back', a: 'Do not send any money. This is a common trick. Call the provider\u2019s official line to check.' },
    ],
  },
  {
    name: 'Staying safe',
    items: [
      { q: 'What does a genuine SMS look like?', a: 'Genuine messages come only from the official sender names — ALAT / Wema Bank, MoMo PSB or NairaGram. They never ask for money, PIN, OTP or BVN, and never contain a link.' },
      { q: 'Someone called asking for my PIN or OTP', a: 'Hang up and report it. No official call will ever ask for these.' },
      { q: 'I was asked to pay to "release" my money', a: 'Do not pay. The programme is free. Report the request to the help line.' },
      { q: 'Someone asked for my personal details', a: 'Do not give them. Call the provider\u2019s official line yourself to check who they are.' },
      { q: 'I got a link or an app-download instruction', a: 'The programme never sends links. Only your provider\u2019s code is needed (MoMo PSB customers may use the official MoMo NG App from their app store). Do not click unknown links or install unknown apps.' },
      { q: 'I received a WhatsApp chain message about ₦50,000', a: 'It is fake. Delete it and do not forward it.' },
      { q: 'Someone says they can add me to the list', a: 'No one can add you — not for a fee and not for a favour. Report it to the help line.' },
    ],
  },
];

function FaqItem({ q, a }: QA) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-gray-900">{q}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-emerald-600 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && <p className="px-5 pb-5 text-sm leading-relaxed text-gray-600">{a}</p>}
    </div>
  );
}

export default function Faq() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-16 sm:py-20" id="faq">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Questions</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="FAQ categories">
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat.name}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active === i
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-emerald-50 hover:text-emerald-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {CATEGORIES[active].items.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
