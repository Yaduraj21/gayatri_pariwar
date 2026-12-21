import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { invitationAudio } from '../lib/audio';

const STORAGE_KEY = 'gp-audio-enabled';
const AudioCtx = createContext(null);

function readPref() {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === null ? true : v === '1';
  } catch {
    return true;
  }
}

function savePref(on) {
  try {
    window.localStorage.setItem(STORAGE_KEY, on ? '1' : '0');
  } catch {
    /* ignore */
  }
}

function softRain(count = 6) {
  window.dispatchEvent(
    new CustomEvent('gp:petals', { detail: { mode: 'rain', count, soft: true } }),
  );
}

export function AudioProvider({ children }) {
  const [enabled, setEnabled] = useState(readPref);
  const [playing, setPlaying] = useState(false);
  const enabledRef = useRef(enabled);
  const playingRef = useRef(false);
  enabledRef.current = enabled;

  const setPlayingSafe = useCallback((v) => {
    playingRef.current = v;
    setPlaying(v);
  }, []);

  /** प्रवेश-द्वार खुलने पर — पहले स्पर्श पर ही ध्वनि प्रारंभ (कभी स्वतः नहीं) */
  const startExperience = useCallback(
    ({ bell = true } = {}) => {
      if (!enabledRef.current) return;
      setPlayingSafe(true);
      invitationAudio.startMusic();
      if (bell) invitationAudio.playBell(0.17);
    },
    [setPlayingSafe],
  );

  /**
   * प्रवेश-द्वार (खुलने से पहले) का ध्वनि-विकल्प — ध्वनि-वरीयता चालू/बंद करता है।
   * चालू करते ही (उपयोगकर्ता के स्पर्श पर) मंद संगीत एवं मंगल घंटी आरंभ होती है।
   */
  const toggleSound = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    savePref(next);
    if (next) {
      setPlayingSafe(true);
      invitationAudio.startMusic();
      invitationAudio.playBell(0.07);
      softRain(6);
    } else {
      invitationAudio.stopMusic();
      setPlayingSafe(false);
    }
  }, [setPlayingSafe]);

  /**
   * तैरते संगीत-बटन हेतु — वास्तविक स्थिति (चालू/बंद) के अनुसार टॉगल।
   * (दृश्य छोड़कर आने पर भी पहला स्पर्श सीधे संगीत आरंभ करता है।)
   */
  const toggle = useCallback(() => {
    const currentlyOn = enabledRef.current && playingRef.current;
    if (currentlyOn) {
      enabledRef.current = false;
      setEnabled(false);
      savePref(false);
      invitationAudio.stopMusic();
      setPlayingSafe(false);
    } else {
      enabledRef.current = true;
      setEnabled(true);
      savePref(true);
      setPlayingSafe(true);
      invitationAudio.startMusic();
      invitationAudio.playBell(0.07);
      softRain(6);
    }
  }, [setPlayingSafe]);

  /** दृश्य छोड़ने पर — ध्वनि बंद रखें; तैरता बटन एक स्पर्श में चालू कर देगा */
  const skipIntro = useCallback(() => {
    enabledRef.current = false;
    setEnabled(false);
    savePref(false);
    invitationAudio.stopMusic();
    setPlayingSafe(false);
  }, [setPlayingSafe]);

  const playDiyaChime = useCallback(() => {
    if (enabledRef.current) invitationAudio.playDiyaChime();
  }, []);

  // टैब के छिपने/खुलने पर ध्वनि का प्रबंधन
  useEffect(() => {
    const onVis = () => invitationAudio.handleVisibility(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      invitationAudio.stopMusic();
    };
  }, []);

  const value = useMemo(
    () => ({ enabled, playing, toggle, toggleSound, skipIntro, startExperience, playDiyaChime }),
    [enabled, playing, toggle, toggleSound, skipIntro, startExperience, playDiyaChime],
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider');
  return ctx;
}
