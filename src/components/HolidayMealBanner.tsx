import React, { useEffect, useState } from 'react';
import {
  HOLIDAY_MEAL_ORDER_END_MS,
  formatHolidayCountdown,
} from '../utils/holidayMealTimes';
import './FlashSalePopup.scss';
import './HolidayMealBanner.scss';

interface HolidayMealBannerProps {
  isOpen: boolean;
  onClose: () => void;
}

const HolidayMealBanner: React.FC<HolidayMealBannerProps> = ({
  isOpen,
  onClose,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [msLeft, setMsLeft] = useState(
    () => HOLIDAY_MEAL_ORDER_END_MS - Date.now()
  );

  useEffect(() => {
    if (!isOpen) return;
    const tick = () => {
      const left = HOLIDAY_MEAL_ORDER_END_MS - Date.now();
      setMsLeft(left);
      if (left <= 0) {
        setIsModalOpen(false);
        onClose();
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen]);

  if (!isOpen || msLeft <= 0) return null;

  const countdown = formatHolidayCountdown(msLeft);

  return (
    <>
      <div className="flash-sale-banner visible holiday-meal-banner">
        <div className="banner-container">
          <div className="banner-slider">
            <div className="banner-content">
              <span className="banner-text holiday-banner-text">
                <span className="holiday-banner-headline">
                  <span className="text-desktop">
                    🎄 ORDER YOUR HOLIDAY MEAL · HOT &amp; READY TO SERVE
                  </span>
                  <span className="text-mobile">🎄 ORDER YOUR HOLIDAY MEAL</span>
                </span>
                <span className="holiday-banner-timer" role="timer">
                  <span className="holiday-banner-timer-label">
                    <span className="text-desktop">Order by Dec 24, 9 PM ·</span>
                    <span className="text-mobile">Order by Dec 24 ·</span>
                  </span>{' '}
                  <span className="holiday-banner-timer-time">{countdown}</span>
                </span>
              </span>
              <button
                type="button"
                className="view-btn"
                onClick={() => setIsModalOpen(true)}
              >
                VIEW
              </button>
            </div>
          </div>
          <button
            type="button"
            className="banner-close-btn"
            onClick={onClose}
            aria-label="Close banner"
          >
            ×
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="holiday-meal-backdrop"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="holiday-meal-popup"
            role="dialog"
            aria-modal="true"
            aria-label="Holiday meal and catering menu"
            onClick={e => e.stopPropagation()}
          >
            <div className="holiday-popup-header">
              <div style={{ width: 32 }} aria-hidden />
              <div className="holiday-popup-title">
                Order by Dec 24, 9 PM
                <span className="holiday-popup-countdown">{countdown} left</span>
              </div>
              <button
                type="button"
                className="holiday-popup-close"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close popup"
              >
                ×
              </button>
            </div>
            <div className="holiday-popup-images">
              <img
                className="holiday-popup-img--meal"
                src="/holiday-meal-2026.webp"
                alt="Order your holiday meal, hot and ready to serve: holiday turkey 14 to 16 lbs $99.99, holiday ham 7 to 9 lbs $69.99, leg of lamb 10 to 12 lbs $129.99, half tray holiday sides $19.99 (green beans, mashed potatoes, stuffing or rice)"
                width="1545"
                height="2000"
                loading="eager"
              />
              <img
                className="holiday-popup-img--catering"
                src="/holiday-catering-2026.webp"
                alt="Let us cater your next event. Full tray: barbacoa 15 lbs $169.99, carnitas 15 lbs $134.99, refried beans 16 lbs $89.99, Mexican rice 13 lbs $49.99. Half tray: barbacoa 6.5 lbs $77.99, carnitas 5 lbs $44.99, refried beans 7 lbs $39.99, Mexican rice 5 lbs $19.99"
                width="832"
                height="1248"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HolidayMealBanner;
