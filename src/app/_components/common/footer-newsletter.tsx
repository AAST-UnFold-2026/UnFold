'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div
      className="flex flex-row items-stretch overflow-hidden"
      style={{
        width: '395px',
        height: '55px',
        background: '#FFFFFF',
        border: '1px solid #EEEEEE',
        borderRadius: '12px',
      }}
    >
      <Input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
        placeholder="Your Email Address"
        className="flex-1 h-full border-0 shadow-none outline-none ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-[20px] font-normal text-gray-700 placeholder:text-[#D0D0D0] px-6 bg-transparent rounded-none"
      />
      <div className="transition duration-200 hover:brightness-90 active:scale-[0.97]">
        <Button
          onClick={handleSubmit}
          className="h-full w-[110px] rounded-none rounded-r-[12px] border-0 text-white font-normal text-[20px] leading-[25px] cursor-pointer"
          style={{ background: '#4F1B99' }}
        >
          {submitted ? '✓' : 'Submit'}
        </Button>
      </div>
    </div>
  );
}