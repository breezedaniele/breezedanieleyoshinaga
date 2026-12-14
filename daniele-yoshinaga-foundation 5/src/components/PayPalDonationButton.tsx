import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, ShieldCheck, Heart, Sparkles, Check, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PayPalDonationButtonProps {
  selectedCampaignTitle?: string;
  className?: string;
}

export default function PayPalDonationButton({ 
  selectedCampaignTitle,
  className = '' 
}: PayPalDonationButtonProps) {
  const { t, language } = useLanguage();

  const [currency, setCurrency] = useState<'EUR' | 'USD'>('EUR');
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [hostedButtonId, setHostedButtonId] = useState<string>('');
  const [sdkLoaded, setSdkLoaded] = useState<boolean>(false);
  const [showAdvancedId, setShowAdvancedId] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const presetAmounts = currency === 'EUR' 
    ? [15, 30, 50, 100, 250] 
    : [20, 35, 60, 120, 300];

  const currencySymbol = currency === 'EUR' ? '€' : '$';

  const effectiveAmount = selectedAmount === 'custom' 
    ? (parseFloat(customAmount) > 0 ? parseFloat(customAmount) : 0)
    : selectedAmount;

  // Primary recipient for donations
  const recipientEmail = 'yoshinagadani@gmail.com';

  // Check if PayPal SDK is available on window
  useEffect(() => {
    const checkSdk = () => {
      if ((window as any).paypal?.HostedButtons) {
        setSdkLoaded(true);
      }
    };

    checkSdk();
    const interval = setInterval(checkSdk, 1000);
    return () => clearInterval(interval);
  }, []);

  // Try rendering hosted button if hostedButtonId is supplied
  useEffect(() => {
    if (hostedButtonId.trim() && (window as any).paypal?.HostedButtons && containerRef.current) {
      containerRef.current.innerHTML = '';
      try {
        (window as any).paypal.HostedButtons({
          hostedButtonId: hostedButtonId.trim()
        }).render(containerRef.current);
      } catch (err) {
        console.error('PayPal Hosted Button render notice:', err);
      }
    }
  }, [hostedButtonId, sdkLoaded]);

  // Direct PayPal donate link
  const directDonateUrl = `https://www.paypal.com/donate/?business=${encodeURIComponent(recipientEmail)}&currency_code=${currency}${effectiveAmount > 0 ? `&amount=${effectiveAmount}` : ''}`;

  return (
    <div className={`bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/90 border-2 border-amber-400/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-white ${className}`}>
      
      {/* Decorative ambient lights */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800">
        <div className="flex items-center space-x-3.5">
          {/* Official PayPal emblem icon */}
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center p-2 shadow-md flex-shrink-0">
            <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
              <path 
                d="M19.5 7.5c-.3-1.8-1.9-3.2-4.5-3.2H8.3c-.6 0-1 .4-1.1 1L4.5 20c-.1.4.2.8.6.8h3.4l.9-5.7c.1-.6.6-1 1.2-1h1.7c3.1 0 5.6-1.3 6.3-4.5.3-1.5.1-2.6-.9-3.1" 
                fill="#003087" 
              />
              <path 
                d="M18.8 9.2c-.4 2.2-2.1 3.5-4.8 3.5h-1.8c-.5 0-.9.4-1 1l-.8 5.1c-.1.4.2.7.6.7h2.8c.5 0 .9-.3 1-.8l.5-3.2c.1-.5.5-.8 1-.8h.8c2.6 0 4.6-1 5.2-3.8.3-1.3.1-2.4-.7-2.9-.2.4-.5.8-.8 1.2" 
                fill="#0079C1" 
              />
            </svg>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-[10px] font-bold text-amber-300 uppercase tracking-wider bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 rounded-full inline-flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>{t('PayPal Oficial · Doação Segura', 'Official PayPal · Secure Donation')}</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded-full">
                {currency === 'EUR' ? 'EUR (€)' : 'USD ($)'}
              </span>
            </div>

            <h3 className="font-display font-black text-xl sm:text-2xl text-white mt-1">
              {currency === 'EUR' 
                ? t('Doação via PayPal em EUR (€)', 'Donate via PayPal in EUR (€)')
                : t('Doação via PayPal em USD ($)', 'Donate via PayPal in USD ($)')
              }
            </h3>
          </div>
        </div>

        {/* Currency Switcher */}
        <div className="flex items-center space-x-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800 self-start sm:self-center">
          <button
            type="button"
            onClick={() => setCurrency('EUR')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              currency === 'EUR'
                ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            EUR (€)
          </button>
          <button
            type="button"
            onClick={() => setCurrency('USD')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              currency === 'USD'
                ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            USD ($)
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
        {currency === 'EUR' ? (
          t(
            'Contribua em Euros (EUR €) diretamente para a Breeze Daniele Yoshinaga Foundation através do sistema oficial e protegido do PayPal. Seu apoio acolhe crianças em abrigos e financia suas jornadas de educação e resiliência.',
            'Contribute in Euros (EUR €) directly to the Breeze Daniele Yoshinaga Foundation via PayPal’s official secure gateway. Your support shields children in sanctuaries and funds their education and mental healing.'
          )
        ) : (
          t(
            'Contribua em Dólares (USD $) diretamente para a Breeze Daniele Yoshinaga Foundation através do sistema oficial e protegido do PayPal.',
            'Contribute in US Dollars (USD $) directly to the Breeze Daniele Yoshinaga Foundation via PayPal’s official secure gateway.'
          )
        )}
      </p>

      {/* Preset Amount Selector */}
      <div className="mt-5 space-y-2">
        <label className="block text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
          {t('Selecione o Valor da Doação:', 'Select Donation Amount:')}
        </label>
        
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {presetAmounts.map((amt) => {
            const isSelected = selectedAmount === amt;
            return (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  setSelectedAmount(amt);
                  setCustomAmount('');
                }}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20 scale-[1.02]'
                    : 'bg-slate-950/70 text-slate-200 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                }`}
              >
                {currencySymbol} {amt}
              </button>
            );
          })}

          {/* Custom Amount Button */}
          <button
            type="button"
            onClick={() => setSelectedAmount('custom')}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
              selectedAmount === 'custom'
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-slate-950/70 text-slate-200 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
            }`}
          >
            {t('Outro', 'Other')}
          </button>
        </div>

        {/* Custom Amount Input Field */}
        {selectedAmount === 'custom' && (
          <div className="mt-2 flex items-center space-x-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 animate-in fade-in duration-200">
            <span className="text-amber-400 font-bold font-mono text-sm">{currencySymbol}</span>
            <input
              type="number"
              min="1"
              step="1"
              placeholder={t('Digite o valor desejado...', 'Enter desired amount...')}
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full bg-transparent text-white text-sm font-mono focus:outline-none placeholder:text-slate-500"
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Primary PayPal Action Button Form */}
      <div className="mt-6 pt-4 border-t border-slate-800">
        <form 
          action="https://www.paypal.com/donate" 
          method="post" 
          target="_blank"
          rel="noopener noreferrer"
          className="space-y-3"
        >
          {/* Standard PayPal Donation hidden parameters */}
          <input type="hidden" name="business" value={recipientEmail} />
          <input type="hidden" name="cmd" value="_donations" />
          <input type="hidden" name="currency_code" value={currency} />
          {effectiveAmount > 0 && (
            <input type="hidden" name="amount" value={effectiveAmount.toString()} />
          )}
          <input 
            type="hidden" 
            name="item_name" 
            value={`Breeze Daniele Yoshinaga Foundation${selectedCampaignTitle ? ` - ${selectedCampaignTitle}` : ''}`} 
          />

          {/* Big, authentic PayPal Gold Button */}
          <button
            type="submit"
            className="w-full py-4 px-6 rounded-2xl bg-[#FFC439] hover:bg-[#F2BA36] text-[#003087] font-display font-extrabold text-base sm:text-lg flex items-center justify-center space-x-3 shadow-xl shadow-amber-500/10 hover:shadow-amber-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer border border-[#E0AC30]"
          >
            {/* PayPal Icon */}
            <svg viewBox="0 0 24 24" className="w-6 h-6 flex-shrink-0" fill="none">
              <path 
                d="M19.5 7.5c-.3-1.8-1.9-3.2-4.5-3.2H8.3c-.6 0-1 .4-1.1 1L4.5 20c-.1.4.2.8.6.8h3.4l.9-5.7c.1-.6.6-1 1.2-1h1.7c3.1 0 5.6-1.3 6.3-4.5.3-1.5.1-2.6-.9-3.1" 
                fill="#003087" 
              />
              <path 
                d="M18.8 9.2c-.4 2.2-2.1 3.5-4.8 3.5h-1.8c-.5 0-.9.4-1 1l-.8 5.1c-.1.4.2.7.6.7h2.8c.5 0 .9-.3 1-.8l.5-3.2c.1-.5.5-.8 1-.8h.8c2.6 0 4.6-1 5.2-3.8.3-1.3.1-2.4-.7-2.9-.2.4-.5.8-.8 1.2" 
                fill="#0079C1" 
              />
            </svg>
            <span>
              {effectiveAmount > 0 ? (
                language === 'pt' 
                  ? `Doar ${currencySymbol} ${effectiveAmount} com PayPal`
                  : `Donate ${currencySymbol} ${effectiveAmount} with PayPal`
              ) : (
                language === 'pt' ? 'Doar com PayPal' : 'Donate with PayPal'
              )}
            </span>
            <ExternalLink className="w-4 h-4 text-[#003087]/80" />
          </button>
        </form>

        {/* Direct Link Alternative */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 mt-3 gap-2">
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{t('Ambiente criptografado e certificado pelo PayPal', 'Encrypted and certified by PayPal')}</span>
          </div>

          <a 
            href={directDonateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-2 flex items-center space-x-1"
          >
            <span>{t('Abrir link direto do PayPal', 'Open direct PayPal link')}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* PayPal Hosted Buttons SDK Container */}
      <div 
        ref={containerRef} 
        id="paypal-container-BAAp-EQrX" 
        className="empty:hidden mt-4 pt-4 border-t border-slate-800"
      />

      {/* Advanced Optional: Hosted Button ID configuration toggle */}
      <div className="mt-4 pt-3 border-t border-slate-800/80">
        <button
          type="button"
          onClick={() => setShowAdvancedId(!showAdvancedId)}
          className="text-[11px] font-mono text-slate-500 hover:text-slate-300 transition-colors flex items-center space-x-1 cursor-pointer"
        >
          <span>{showAdvancedId ? '−' : '+'}</span>
          <span>{t('Configuração Avançada de Botão Hospedado (Hosted Button ID)', 'Advanced Hosted Button ID configuration')}</span>
        </button>

        {showAdvancedId && (
          <div className="mt-2.5 p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 text-xs space-y-2 animate-in fade-in duration-200">
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {t(
                'Caso possua um Hosted Button ID gerado no Painel do PayPal (ex: BAAp-EQrX...), insira abaixo para renderização automática:',
                'If you have a Hosted Button ID generated in your PayPal Dashboard (e.g. BAAp-EQrX...), enter it below for automated rendering:'
              )}
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ex: 8XFXXXXXXXXXX"
                value={hostedButtonId}
                onChange={(e) => setHostedButtonId(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
              />
              {hostedButtonId && (
                <button
                  type="button"
                  onClick={() => setHostedButtonId('')}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs cursor-pointer"
                >
                  {t('Limpar', 'Clear')}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
