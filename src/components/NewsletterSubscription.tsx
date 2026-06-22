import React, { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {},
    operationType,
    path
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function NewsletterSubscription() {
  const [emailSub, setEmailSub] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = emailSub.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMessage("Please enter a valid email address coordinates.");
      return;
    }

    setIsLoading(true);
    const path = "subscribers";

    try {
      // Real database integration to save subscription
      await addDoc(collection(db, path), {
        email: trimmedEmail,
        subscribedAt: serverTimestamp(),
      });

      setIsSubscribed(true);
      setEmailSub("");
    } catch (error) {
      setErrorMessage("Unable to subscribe. Please try again later.");
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4" id="newsletter-subscription-component">
      <p className="text-xs opacity-60 leading-relaxed text-white/95">
        Subscribe to the mountain lovers network. Join 5000+ climbers receiving high-altitude checklists and real-time glacier state briefings.
      </p>

      {isSubscribed ? (
        <div className="flex items-center gap-2 text-xs font-bold text-peak-sunrise bg-white/5 p-3 rounded-sm border border-peak-sunrise/20 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>Welcome! Subscribed safely to Firestore.</span>
        </div>
      ) : (
        <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
          <div className="flex">
            <input
              type="email"
              value={emailSub}
              onChange={(e) => setEmailSub(e.target.value)}
              placeholder="name@gmail.com"
              required
              disabled={isLoading}
              className="bg-white/10 text-white placeholder-white/40 border-none px-4 py-2.5 text-xs outline-none focus:ring-1 focus:ring-peak-sunrise w-full rounded-l-sm font-sans"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-secondary-brand hover:opacity-95 text-white py-2.5 px-4 rounded-r-sm cursor-pointer transition-colors disabled:opacity-50 flex items-center justify-center min-w-[48px]"
              aria-label="Confirm Subscribe"
              id="newsletter-subscribe-cta"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          {errorMessage && (
            <p className="text-[11px] text-red-400 font-medium font-sans">
              {errorMessage}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
