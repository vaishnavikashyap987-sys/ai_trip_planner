import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Languages, Volume2, HelpCircle, VolumeX, MessageSquare } from 'lucide-react';

const DICTIONARY_DATA = {
  goa: {
    langName: 'Konkani',
    flag: '🇮🇳',
    phrases: [
      { english: 'Hello / Welcome', local: 'Dev baro dis divnk', pronun: 'Dev bar-o dees deev-nk', langCode: 'kok' },
      { english: 'Thank you', local: 'Dev borem korum', pronun: 'Dev bor-em kor-um', langCode: 'kok' },
      { english: 'How much is this?', local: 'Hem kitlyak?', pronun: 'Hem kit-lyak?', langCode: 'kok' },
      { english: 'Very delicious', local: 'Kaka borem asa', pronun: 'Ka-ka bor-em asa', langCode: 'kok' }
    ]
  },
  paris: {
    langName: 'French',
    flag: '🇫🇷',
    phrases: [
      { english: 'Hello (Formal)', local: 'Bonjour', pronun: 'Bohn-zhoor', langCode: 'fr-FR' },
      { english: 'Thank you very much', local: 'Merci beaucoup', pronun: 'Mair-see boh-coo', langCode: 'fr-FR' },
      { english: 'How much is this?', local: 'C’est combien?', pronun: 'Say cohm-byan', langCode: 'fr-FR' },
      { english: 'Please', local: 'S’il vous plaît', pronun: 'Seel voo play', langCode: 'fr-FR' }
    ]
  },
  tokyo: {
    langName: 'Japanese',
    flag: '🇯🇵',
    phrases: [
      { english: 'Hello (Afternoon)', local: 'Konnichiwa', pronun: 'Kon-nee-chee-wah', langCode: 'ja-JP' },
      { english: 'Thank you', local: 'Arigatou gozaimasu', pronun: 'Ah-ree-gah-toh goh-zai-mas', langCode: 'ja-JP' },
      { english: 'How much is this?', local: 'Kore wa ikura desu ka?', pronun: 'Koh-reh wah ee-koo-rah des kah', langCode: 'ja-JP' },
      { english: 'Excuse me / Sorry', local: 'Sumimasen', pronun: 'Soo-mee-mah-sen', langCode: 'ja-JP' }
    ]
  },
  swiss: {
    langName: 'German (Swiss dialect)',
    flag: '🇨🇭',
    phrases: [
      { english: 'Hello (Friendly)', local: 'Grüezi', pronun: 'Grew-tsee', langCode: 'de-CH' },
      { english: 'Thank you very much', local: 'Merci vilmal', pronun: 'Mair-see feel-mahl', langCode: 'de-CH' },
      { english: 'How much is this?', local: 'Was choschtet das?', pronun: 'Vahs khosh-tet dahs?', langCode: 'de-CH' },
      { english: 'Goodbye', local: 'Uf Wiederluege', pronun: 'Oof vee-der-loo-eh-geh', langCode: 'de-CH' }
    ]
  },
  switzerland: {
    langName: 'German (Swiss dialect)',
    flag: '🇨🇭',
    phrases: [
      { english: 'Hello (Friendly)', local: 'Grüezi', pronun: 'Grew-tsee', langCode: 'de-CH' },
      { english: 'Thank you very much', local: 'Merci vilmal', pronun: 'Mair-see feel-mahl', langCode: 'de-CH' },
      { english: 'How much is this?', local: 'Was choschtet das?', pronun: 'Vahs khosh-tet dahs?', langCode: 'de-CH' },
      { english: 'Goodbye', local: 'Uf Wiederluege', pronun: 'Oof vee-der-loo-eh-geh', langCode: 'de-CH' }
    ]
  }
};

const DEFAULT_DICTIONARY = {
  langName: 'English (Traveler mode)',
  flag: '🌍',
  phrases: [
    { english: 'Where is the station?', local: 'Where is the station?', pronun: 'Where is the sta-tion', langCode: 'en-US' },
    { english: 'Thank you', local: 'Thank you', pronun: 'Thank you', langCode: 'en-US' },
    { english: 'Could you help me?', local: 'Could you help me?', pronun: 'Could you help me', langCode: 'en-US' }
  ]
};

export default function TravelDictionary() {
  const { currentItinerary } = useTrip();
  const [playingIdx, setPlayingIdx] = useState(null);

  if (!currentItinerary) return null;

  const destName = currentItinerary.destination.toLowerCase();
  let langInfo = DEFAULT_DICTIONARY;

  for (const [key, value] of Object.entries(DICTIONARY_DATA)) {
    if (destName.includes(key)) {
      langInfo = value;
      break;
    }
  }

  const handleSpeak = (phrase, idx) => {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-Speech is not supported in this browser.");
      return;
    }

    // Cancel ongoing speech synthesis reads
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(phrase.local);
    
    // Choose appropriate locale language code
    utterance.lang = phrase.langCode || 'en-US';
    utterance.rate = 0.85; // Speak slightly slower for clarity

    utterance.onstart = () => {
      setPlayingIdx(idx);
    };

    utterance.onend = () => {
      setPlayingIdx(null);
    };

    utterance.onerror = () => {
      setPlayingIdx(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-4.5 shadow-sm">
      {/* Header */}
      <div>
        <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <Languages className="h-5 w-5 text-indigo-500 shrink-0" />
          Translation & Local Talk
        </h3>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider mt-0.5">
          Speak like a local in {currentItinerary.destination} ({langInfo.flag} {langInfo.langName})
        </p>
      </div>

      {/* Phrases list */}
      <div className="space-y-3">
        {langInfo.phrases.map((phrase, idx) => (
          <div key={idx} className="bg-slate-50/50 dark:bg-slate-950/20 border border-slate-150/40 dark:border-slate-850 p-3 rounded-2xl flex items-center justify-between gap-3 group">
            <div className="min-w-0 flex-1 space-y-1">
              <span className="text-[9px] text-slate-400 block uppercase font-bold tracking-wide">{phrase.english}</span>
              <span className="text-xs font-black text-slate-900 dark:text-white block">{phrase.local}</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 italic block font-semibold">Pronunciation: {phrase.pronun}</span>
            </div>

            {/* Pronounce audio button */}
            <button
              onClick={() => handleSpeak(phrase, idx)}
              className={`h-8 w-8 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                playingIdx === idx
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-indigo-50 dark:bg-slate-900 text-indigo-650 dark:text-indigo-400 hover:bg-indigo-100/50'
              }`}
              title="Listen to pronunciation"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Alert tip */}
      <div className="flex items-start gap-2 bg-indigo-500/5 dark:bg-indigo-950/10 border border-indigo-500/10 dark:border-indigo-900/10 p-3 rounded-xl">
        <MessageSquare className="h-4.5 w-4.5 text-indigo-500 shrink-0 mt-0.5" />
        <p className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-450 font-bold">
          Click the sound icon to hear the correct local dialect pronunciation. Keep this helper open when chatting with vendors or booking rides!
        </p>
      </div>
    </div>
  );
}
