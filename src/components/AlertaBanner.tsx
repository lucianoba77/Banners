import React, { useState, useEffect, useCallback } from 'react';
import { PROVINCIAL_DELEGATIONS } from '../data/ospreraData';

const HERO_PHOTO_URL = '/assets/aistudio/Foto_fondo_recortada_719808e4.png';

const TOTAL_SLIDES = 3;

export const AlertaBanner: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [showPhonesModal, setShowPhonesModal] = useState(false);
  const [phoneQuery, setPhoneQuery] = useState('');

  const goToSlide = useCallback((index: number) => {
    setCurrent((index + TOTAL_SLIDES) % TOTAL_SLIDES);
  }, []);

  useEffect(() => {
    if (!showPhonesModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowPhonesModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showPhonesModal]);

  const getSlideClass = (idx: number) => {
    return idx === current ? 'flex' : 'hidden';
  };

  const filteredPhones = PROVINCIAL_DELEGATIONS.filter((item) => {
    const q = phoneQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.province.toLowerCase().includes(q) ||
      item.phones.some((p) => p.toLowerCase().includes(q))
    );
  });

  return (
    <>
      <section
        id="alertaBanner"
        aria-label="Alerta Estafas OSPRERA"
        className="w-full max-w-[1267px] bg-[#FFFFFF] border border-[#E5E7EB] overflow-hidden relative grid grid-cols-1 lg:grid-cols-[470px_797px] lg:h-[400px]"
      >
        {/* LEFT FIXED PANEL */}
        <div className="w-full lg:w-[470px] lg:h-[400px] flex flex-col relative overflow-hidden shrink-0">
          {/* Top Photo Area */}
          <div className="relative h-[230px] sm:h-[260px] lg:h-[274px] w-full overflow-hidden bg-[#1A1A1A] flex items-center justify-end pt-[20px] pr-[26px] pb-[16px] pl-[20px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,#333333_0%,#1A1A1A_70%)]"
            />

            {!imageError && (
              <img
                src={HERO_PHOTO_URL}
                alt="Persona sosteniendo un teléfono celular con señal de alerta"
                onError={() => setImageError(true)}
                className="absolute inset-0 w-full h-full object-cover object-left z-0"
              />
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 z-[1]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(26, 26, 26, 0) 0%, rgba(26, 26, 26, 0.14) 48%, rgba(26, 26, 26, 0.56) 100%)',
              }}
            />

            <div className="relative z-[2] flex items-center justify-end w-full">
              <div className="flex flex-col items-start mr-[14px] sm:mr-[22px] lg:mr-[28px]">
                <span className="font-bold text-[#FFFFFF] uppercase tracking-[-0.02em] leading-[0.82] text-[38px] sm:text-[46px] lg:text-[50px] drop-shadow-[0_3px_12px_rgba(0,0,0,0.45)]">
                  ALERTA
                </span>
                <span className="font-bold text-[#FFFFFF] uppercase tracking-[-0.02em] leading-[0.82] text-[36px] sm:text-[43px] lg:text-[47px] drop-shadow-[0_3px_12px_rgba(0,0,0,0.45)]">
                  ESTAFAS
                </span>
                <div className="w-full h-[8px] lg:h-[10px] bg-[#FFFFFF] mt-[6px]" />
              </div>
            </div>
          </div>

          {/* Left Panel Footer — Fondo #EEEEEE, texto y flechas >> en #333333 */}
          <div className="min-h-[112px] lg:h-[126px] bg-[#EEEEEE] px-[20px] py-[18px] lg:px-[24px] lg:py-[18px] flex items-center text-[#333333]">
            <div className="flex items-start gap-[14px] w-full">
              <svg
                className="w-[28px] h-[22px] shrink-0 mt-[1px]"
                viewBox="0 0 36 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 4L13 14L3 24"
                  stroke="#006837"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18 4L28 14L18 24"
                  stroke="#006837"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-[19px] sm:text-[21px] font-bold leading-[1.06] text-[#333333]">
                Información oficial sobre
                <br className="hidden sm:inline" /> ofrecimientos falsos de
                <br className="hidden sm:inline" /> planes, coberturas y trámites.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT ANIMATED PANEL */}
        <div className="w-full lg:w-[797px] lg:h-[400px] bg-[#FFFFFF] relative flex flex-col justify-between px-[24px] py-[22px] lg:pt-[28px] lg:pr-[42px] lg:pb-[20px] lg:pl-[44px]">
          <div
            className="relative flex-1 w-full overflow-hidden min-h-[290px] sm:min-h-[260px] lg:min-h-0"
            aria-live="polite"
          >
            {/* SLIDE 1 */}
            <article
              aria-hidden={current !== 0}
              className={`absolute inset-0 flex-col justify-center ${getSlideClass(0)}`}
            >
              <div className="flex flex-col items-start gap-[16px] w-full -mt-[16px]">
                <svg
                  className="w-[48px] h-[48px] sm:w-[56px] sm:h-[56px] text-[#006837] shrink-0"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4.5" />
                  <rect x="28.5" y="16" width="7" height="22" rx="3.5" fill="currentColor" />
                  <circle cx="32" cy="45.5" r="4" fill="currentColor" />
                </svg>
                <p className="text-[18px] sm:text-[20px] leading-[1.35] font-medium text-[#1F2937] w-full">
                  Ante una serie de denuncias recibidas de nuestros beneficiarios,{' '}
                  <span className="highlight-alert">
                    OSPRERA informa que no mantiene ningún tipo de vínculo con empresas ni con terceros
                  </span>{' '}
                  que ofrezcan planes, coberturas adicionales, reintegros ni ningún otro ofrecimiento{' '}
                  <span className="highlight-alert">
                    que implique brindar información personal sensible.
                  </span>
                </p>
              </div>
            </article>

            {/* SLIDE 2 */}
            <article
              aria-hidden={current !== 1}
              className={`absolute inset-0 flex-col justify-center ${getSlideClass(1)}`}
            >
              <div className="flex flex-col gap-[16px] sm:gap-[20px]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-[14px] sm:gap-[22px] pb-[16px] border-b border-[#E5E7EB]">
                  <svg
                    className="w-[46px] h-[46px] sm:w-[60px] sm:h-[60px] text-[#006837] shrink-0"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M20 28V20C20 13.3726 25.3726 8 32 8C38.6274 8 44 13.3726 44 20V28"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <rect
                      x="13"
                      y="28"
                      width="38"
                      height="28"
                      rx="6"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      d="M24 42L29.5 47.5L40.5 36.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className="text-[17px] sm:text-[19px] leading-[1.25] font-normal text-[#1F2937] max-w-[600px]">
                    Recordamos que la <strong className="font-bold text-[#333333]">Clave Fiscal</strong> y
                    los demás <strong className="font-bold text-[#333333]">datos bancarios</strong> son
                    personales y <strong className="font-bold text-[#333333]">no deben compartirse</strong>{' '}
                    bajo ninguna circunstancia.
                  </p>
                </div>
                <p className="text-[17px] sm:text-[19.5px] leading-[1.35] font-medium text-[#1F2937] max-w-[685px]">
                  <span className="highlight-alert">
                    Si recibís un llamado o mensaje en el que te soliciten esta información,
                  </span>{' '}
                  o sospechás que puede tratarse de una estafa, cortá la comunicación de inmediato y{' '}
                  <span className="highlight-alert">
                    contactate con OSPRERA para recibir el asesoramiento correspondiente.
                  </span>
                </p>
              </div>
            </article>

            {/* SLIDE 3 */}
            <article
              aria-hidden={current !== 2}
              className={`absolute inset-0 flex-col justify-center ${getSlideClass(2)}`}
            >
              <div className="flex flex-col gap-[14px] sm:gap-[16px]">
                <div className="flex items-start gap-[12px] pb-[12px] border-b border-[#E5E7EB]">
                  <svg
                    className="w-[24px] h-[20px] sm:w-[26px] sm:h-[22px] text-[#006837] shrink-0 mt-[2px]"
                    viewBox="0 0 36 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 4L13 14L3 24"
                      stroke="currentColor"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18 4L28 14L18 24"
                      stroke="currentColor"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h2 className="text-[19px] sm:text-[21px] font-bold text-[#333333] leading-[1.2]">
                    Para informarte y realizar gestiones,
                    <br className="hidden sm:inline" /> utilizá siempre nuestros canales oficiales:
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-[max-content_max-content] justify-start gap-y-[10px] gap-x-[36px] items-center">
                  {/* Left column: Phone, Web, Instagram, TikTok */}
                  <div className="flex flex-col gap-[9px]">
                    <a
                      href="tel:08007778725"
                      tabIndex={current === 2 ? 0 : -1}
                      className="flex items-center gap-[11px] text-[#333333] no-underline hover:text-[#006837] transition-colors"
                    >
                      <svg
                        className="w-[26px] h-[26px] text-[#333333] shrink-0"
                        viewBox="0 0 28 28"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <rect
                          x="8"
                          y="4"
                          width="12"
                          height="20"
                          rx="2.5"
                          transform="rotate(-20 14 14)"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path
                          d="M5 10C4.5 12 4.8 14.2 5.8 16"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M22.2 12C23.2 13.8 23.5 16 23 18"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] leading-[1.1] tabular-nums">
                        0800 777 8725
                      </span>
                    </a>

                    <a
                      href="https://www.osprera.org.ar"
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={current === 2 ? 0 : -1}
                      className="flex items-center gap-[11px] text-[#1F2937] no-underline hover:text-[#006837] transition-colors"
                    >
                      <svg
                        className="w-[22px] h-[22px] text-[#333333] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
                        <ellipse cx="12" cy="12" rx="4.2" ry="9.5" stroke="currentColor" strokeWidth="1.8" />
                        <path
                          d="M2.8 12H21.2M4.5 7.5H19.5M4.5 16.5H19.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                      </svg>
                      <span className="text-[17px] font-bold leading-[1.2]">www.osprera.org.ar</span>
                    </a>

                    <a
                      href="https://www.instagram.com/ospreraoficial/"
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={current === 2 ? 0 : -1}
                      className="flex items-center gap-[11px] text-[#1F2937] no-underline hover:text-[#006837] transition-colors"
                    >
                      <svg
                        className="w-[22px] h-[22px] text-[#333333] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.9" />
                        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.9" />
                        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
                      </svg>
                      <span className="text-[15.5px] leading-[1.2]">
                        <strong className="font-bold text-[#333333]">Instagram</strong> @ospreraoficial
                      </span>
                    </a>

                    <a
                      href="https://www.tiktok.com/@ospreraoficial"
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={current === 2 ? 0 : -1}
                      className="flex items-center gap-[11px] text-[#1F2937] no-underline hover:text-[#006837] transition-colors"
                    >
                      <svg
                        className="w-[22px] h-[22px] text-[#333333] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M14 4V14.5C14 16.9853 11.9853 19 9.5 19C7.01472 19 5 16.9853 5 14.5C5 12.0147 7.01472 10 9.5 10C10.02 10 10.52 10.09 10.98 10.25"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M14 4C14.7 6.8 16.9 8.7 19.5 9"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-[15.5px] leading-[1.2]">
                        <strong className="font-bold text-[#333333]">TikTok</strong> @ospreraoficial
                      </span>
                    </a>
                  </div>

                  {/* Right column: Facebook, Youtube, X, Button */}
                  <div className="flex flex-col gap-[9px]">
                    <a
                      href="https://www.facebook.com/ospreraoficial/"
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={current === 2 ? 0 : -1}
                      className="flex items-center gap-[11px] text-[#1F2937] no-underline hover:text-[#006837] transition-colors"
                    >
                      <svg
                        className="w-[22px] h-[22px] text-[#333333] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M14.5 8H17V4H14C11.2 4 9.5 5.8 9.5 8.5V11H7V15H9.5V21H13.5V15H16.5L17 11H13.5V9C13.5 8.4 13.9 8 14.5 8Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[15.5px] leading-[1.2]">
                        <strong className="font-bold text-[#333333]">Facebook</strong> @ospreraoficial
                      </span>
                    </a>

                    <a
                      href="https://www.youtube.com/@ospreraoficial"
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={current === 2 ? 0 : -1}
                      className="flex items-center gap-[11px] text-[#1F2937] no-underline hover:text-[#006837] transition-colors"
                    >
                      <svg
                        className="w-[22px] h-[22px] text-[#333333] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" strokeWidth="1.9" />
                        <path d="M10.2 9.2L15.4 12L10.2 14.8V9.2Z" fill="currentColor" />
                      </svg>
                      <span className="text-[15.5px] leading-[1.2]">
                        <strong className="font-bold text-[#333333]">Youtube</strong> @ospreraoficial
                      </span>
                    </a>

                    <a
                      href="https://x.com/ospreraoficial"
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={current === 2 ? 0 : -1}
                      className="flex items-center gap-[11px] text-[#1F2937] no-underline hover:text-[#006837] transition-colors"
                    >
                      <svg
                        className="w-[22px] h-[22px] text-[#333333] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M4.5 4L10.8 12.6L4.2 20H6.3L11.8 13.9L16.3 20H20L13.3 10.9L19.4 4H17.3L12.3 9.6L8.2 4H4.5Z"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[15.5px] leading-[1.2]">
                        <strong className="font-bold text-[#333333]">X</strong> @ospreraoficial
                      </span>
                    </a>

                    <div className="mt-[6px]">
                      <button
                        type="button"
                        tabIndex={current === 2 ? 0 : -1}
                        onClick={() => setShowPhonesModal(true)}
                        className="inline-flex items-center justify-center px-[18px] py-[7px] rounded-none border-[1.5px] border-[#333333] bg-[#FFFFFF] text-[#333333] text-[12.5px] font-bold tracking-[0.04em] uppercase leading-[1.2] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-180 hover:bg-[#333333] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#333333]"
                      >
                        TELÉFONOS PROVINCIALES
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Controls — Centrados sin animación automática */}
          <div className="flex items-center justify-center gap-[16px] pt-[12px] mt-[12px] lg:mt-0 border-t border-[#E5E7EB] shrink-0">
            <button
              type="button"
              onClick={() => goToSlide(current - 1)}
              aria-label="Anterior"
              className="w-[30px] h-[30px] rounded-full border border-[#E5E7EB] bg-[#FFFFFF] text-[#333333] inline-flex items-center justify-center cursor-pointer transition-colors duration-150 hover:border-[#006837] hover:text-[#006837] hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006837]"
            >
              <svg className="w-[14px] h-[14px]" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="flex items-center gap-[8px]" role="tablist" aria-label="Diapositivas de alerta">
              {[
                { id: 0, label: 'Información institucional' },
                { id: 1, label: 'Protección de datos y Clave Fiscal' },
                { id: 2, label: 'Canales oficiales OSPRERA' },
              ].map((dot) => {
                const isActive = current === dot.id;
                return (
                  <button
                    key={dot.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={dot.label}
                    onClick={() => goToSlide(dot.id)}
                    className={`h-[8px] rounded-full border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006837] ${
                      isActive
                        ? 'w-[28px] bg-[#006837]'
                        : 'w-[10px] bg-[#D1D5DB] hover:bg-[#747874]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goToSlide(current + 1)}
              aria-label="Siguiente"
              className="w-[30px] h-[30px] rounded-full border border-[#E5E7EB] bg-[#FFFFFF] text-[#333333] inline-flex items-center justify-center cursor-pointer transition-colors duration-150 hover:border-[#006837] hover:text-[#006837] hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006837]"
            >
              <svg className="w-[14px] h-[14px]" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Lightweight modal triggered exclusively when clicking TELÉFONOS PROVINCIALES */}
      {showPhonesModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-provincias-title"
          onClick={() => setShowPhonesModal(false)}
          className="fixed inset-0 z-50 bg-[#1A1A1A]/60 flex items-center justify-center p-[16px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[760px] max-h-[82vh] bg-[#FFFFFF] border border-[#E5E7EB] flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between gap-[16px] px-[24px] py-[16px] bg-[#006837] text-[#FFFFFF]">
              <div>
                <h2 id="modal-provincias-title" className="text-[18px] font-bold leading-[1.2]">
                  Teléfonos provinciales oficiales
                </h2>
                <p className="text-[13px] text-[#FFFCE0] mt-[4px] leading-[1.2]">
                  Atención gratuita nacional 24 hs: 0800 777 8725
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPhonesModal(false)}
                aria-label="Cerrar listado de teléfonos"
                className="w-[32px] h-[32px] rounded-full border border-[#FFFFFF]/40 text-[#FFFFFF] inline-flex items-center justify-center hover:bg-[#FFFFFF] hover:text-[#006837] transition-colors cursor-pointer"
              >
                <svg className="w-[16px] h-[16px]" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="px-[24px] py-[12px] bg-[#F8F9FA] border-b border-[#E5E7EB]">
              <input
                type="search"
                value={phoneQuery}
                onChange={(e) => setPhoneQuery(e.target.value)}
                placeholder="Filtrar por provincia o número..."
                aria-label="Filtrar por provincia o número"
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] px-[12px] py-[8px] text-[15px] text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#006837] focus:outline-none"
              />
            </div>

            <div className="overflow-y-auto p-[20px] grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
              {filteredPhones.map((item) => (
                <div
                  key={item.id}
                  className="border border-[#E5E7EB] bg-[#F8F9FA] p-[14px] flex flex-col gap-[6px]"
                >
                  <h3 className="text-[15px] font-bold text-[#333333] leading-[1.2]">
                    {item.province}
                  </h3>
                  <div className="flex flex-wrap gap-x-[10px] gap-y-[4px]">
                    {item.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                        className="text-[14px] font-semibold text-[#006837] hover:underline tabular-nums leading-[1.2]"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                  {item.altLines && (
                    <p className="text-[12.5px] text-[#6B7280] leading-[1.2] tabular-nums">
                      {item.altLines}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
