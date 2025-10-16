import { useState, useEffect, useRef, useCallback } from 'react';

// FIX: Add type definitions for the Web Speech API to fix TypeScript errors.
// These interfaces describe the shape of SpeechRecognition instances and constructors.

/** Interface for a SpeechRecognition instance. */
interface SpeechRecognition {
  continuous: boolean;
  lang: string;
  interimResults: boolean;
  onresult: (event: any) => void;
  onerror: (event: any) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

/** Interface for the SpeechRecognition constructor. */
interface SpeechRecognitionStatic {
  new (): SpeechRecognition;
}

// Augment the global Window interface to include SpeechRecognition APIs.
declare global {
  interface Window {
    SpeechRecognition: SpeechRecognitionStatic;
    webkitSpeechRecognition: SpeechRecognitionStatic;
  }
}


// FIX: Rename variable to avoid collision with the `SpeechRecognition` type interface.
// Polyfill for browsers that have webkitSpeechRecognition
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

export const useSpeech = (onTranscript: (transcript: string) => void) => {
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const recognitionRef = useRef<SpeechRecognition | null>(null);

    // FIX: Define `stopListening` before `useEffect` to ensure it's available and to fix potential stale closure issues.
    const stopListening = useCallback(() => {
        if (recognitionRef.current && isListening) {
             try {
                recognitionRef.current.stop();
            } catch(e) {
                console.error("Error stopping speech recognition:", e);
            } finally {
                setIsListening(false);
            }
        }
    }, [isListening]);

    useEffect(() => {
        if (!SpeechRecognitionAPI) {
            console.warn('Speech Recognition API not supported in this browser.');
            return;
        }

        const recognition = new SpeechRecognitionAPI();
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            onTranscript(transcript);
            stopListening();
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            stopListening();
        };
        
        recognition.onend = () => {
            setIsListening(false);
        }

        recognitionRef.current = recognition;

        return () => {
            recognition.stop();
        };
    // FIX: Add `stopListening` to the dependency array to prevent stale closures.
    }, [onTranscript, stopListening]);

    const startListening = useCallback(() => {
        if (recognitionRef.current && !isListening) {
            try {
                recognitionRef.current.start();
                setIsListening(true);
            } catch(e) {
                console.error("Error starting speech recognition:", e);
                setIsListening(false);
            }
        }
    }, [isListening]);

    const speak = useCallback((text: string, onEnd?: () => void) => {
        if (!window.speechSynthesis) {
            console.warn('Speech Synthesis API not supported in this browser.');
            return;
        }
        
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => {
            setIsSpeaking(false);
            if (onEnd) onEnd();
        };
        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event.error);
            setIsSpeaking(false);
        }
        window.speechSynthesis.speak(utterance);
    }, []);
    
    const stopSpeaking = useCallback(() => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
        }
    }, []);

    return { isListening, isSpeaking, startListening, stopListening, speak, stopSpeaking };
};