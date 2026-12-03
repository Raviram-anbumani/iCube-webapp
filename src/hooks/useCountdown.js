import { useEffect, useState } from 'react';

const pad = (value) => String(Math.max(0, value)).padStart(2, '0');

/**
 * Computes remaining time to eventStartIso in Asia/Kolkata (+05:30)
 * and transitions between 'upcoming', 'live', and 'completed'.
 */
export function useCountdown(eventStartIso, eventEndIso) {
  const compute = () => {
    if (!eventStartIso) {
      return {
        status: 'unconfigured',
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00',
      };
    }

    // Current instant compared against explicit Asia/Kolkata (+05:30) ISO timestamps
    const nowMs = Date.now();
    const startMs = new Date(eventStartIso).getTime();
    const endMs = eventEndIso ? new Date(eventEndIso).getTime() : startMs;

    if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
      return {
        status: 'unconfigured',
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00',
      };
    }

    if (nowMs > endMs) {
      return {
        status: 'completed',
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00',
      };
    }

    const diff = startMs - nowMs;
    if (diff <= 0) {
      return {
        status: 'live',
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00',
      };
    }

    const safeDiff = Math.max(0, diff);
    const days = Math.floor(safeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((safeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((safeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((safeDiff % (1000 * 60)) / 1000);

    return {
      status: 'upcoming',
      days: pad(days),
      hours: pad(hours),
      minutes: pad(minutes),
      seconds: pad(seconds),
    };
  };

  const [state, setState] = useState(compute);

  useEffect(() => {
    setState(compute());

    const timer = setInterval(() => {
      setState(compute());
    }, 1000);

    return () => clearInterval(timer);
  }, [eventStartIso, eventEndIso]);

  return state;
}
