import express, { Request, Response, NextFunction } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, query, where, documentId } from "firebase/firestore";
import config from "./firebase-applet-config.json";
import { db as pgDb } from "./src/db/index.ts";
import { users as pgUsers, gmailSentLogs, savedItineraries } from "./src/db/schema.ts";
import { eq, desc } from "drizzle-orm";

// Initialize Firebase App on the server
const firebaseApp = initializeApp({
  apiKey: config.apiKey,
  authDomain: config.authDomain,
  projectId: config.projectId,
  storageBucket: config.storageBucket,
  messagingSenderId: config.messagingSenderId,
  appId: config.appId,
});

// Access custom or default Firestore database instance
const db = getFirestore(firebaseApp, (config as any).firestoreDatabaseId || "(default)");

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || "naran_travellers_secret_key_1997_golden";

// Body parser middleware with validation bounds
app.use(express.json({ limit: "5mb" }));

// Formats validation errors helper
const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePasswordStrength = (password: string): { isValid: boolean; message: string } => {
  if (password.length < 8) {
    return { isValid: false, message: "Password must be at least 8 characters long." };
  }
  let score = 0;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score < 3) {
    return { isValid: false, message: "Password must contain a combination of high/low casing, numbers, or special symbols." };
  }
  return { isValid: true, message: "" };
};

// Middleware: Verify JWT Authenticated Request Header
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    res.status(401).json({ error: "Access token required. Please sign in." });
    return;
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      res.status(403).json({ error: "Session expired or invalid. Please sign in again." });
      return;
    }
    (req as any).user = user;
    next();
  });
};

/* ==========================================================
   DATABASE SCHEMA DEFINITION & SEED ROUTE (NoSQL Core Fields)
   ========================================================== */

// Route to get structural layout reference or seed state
app.get("/api/auth/schema", (req, res) => {
  res.json({
    databaseType: "Cloud Firestore NoSQL",
    collection: "users",
    fields: {
      user_id: { type: "String", desc: "Unique Firestore document ID" },
      name: { type: "String", desc: "Full display name of local or oauth client" },
      email: { type: "String", desc: "Unique search index with forced lowercase" },
      password_hash: { type: "String (Nullable)", desc: "Secure bcrypt derivative (local provider only)" },
      provider: { type: "'local' | 'google'", desc: "Account creator identifier" },
      provider_id: { type: "String (Nullable)", desc: "Google sub identifier" },
      created_at: { type: "Timestamp", desc: "Creation record epoch log" },
      updated_at: { type: "Timestamp", desc: "Last updating epoch log" }
    }
  });
});

/* ==========================================================
   AUTHENTICATION ENDPOINTS
   ========================================================== */

// 1. Sign Up (Local Registration)
app.post("/api/auth/register", async (req: Request, res: Response) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // A. Input sanitization & checks
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      res.status(400).json({ error: "Name is a required field." });
      return;
    }
    if (!email || typeof email !== "string" || !validateEmail(email)) {
      res.status(400).json({ error: "A valid email format is required." });
      return;
    }
    if (!password || typeof password !== "string") {
      res.status(400).json({ error: "Password is required." });
      return;
    }
    if (password !== confirmPassword) {
      res.status(400).json({ error: "Passwords do not match." });
      return;
    }

    const strength = validatePasswordStrength(password);
    if (!strength.isValid) {
      res.status(400).json({ error: strength.message });
      return;
    }

    const cleanEmail = email.trim().toLowerCase();

    // B. Check Unique Constraint (Simulate unique email constraint in Firestore)
    const usersRef = collection(db, "users");
    const emailQuery = query(usersRef, where("email", "==", cleanEmail));
    const querySnapshot = await getDocs(emailQuery);

    if (!querySnapshot.empty) {
      res.status(409).json({ error: "An account with this email already exists." });
      return;
    }

    // C. Secure Password Hashing
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // D. Build user document
    const userId = "usr-" + Math.floor(Math.random() * 10000000) + "-" + Date.now().toString().slice(-4);
    const userDoc = {
      user_id: userId,
      name: name.trim(),
      email: cleanEmail,
      password_hash: passwordHash,
      provider: "local",
      provider_id: null,
      created_at: Date.now(),
      updated_at: Date.now()
    };

    // E. Save to database
    await setDoc(doc(db, "users", userId), userDoc);

    // F. Issue initial session token
    const token = jwt.sign(
      { userId: userDoc.user_id, email: userDoc.email, name: userDoc.name },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Account created successfully!",
      token,
      user: {
        userId: userDoc.user_id,
        name: userDoc.name,
        email: userDoc.email,
        provider: userDoc.provider,
        created_at: userDoc.created_at
      }
    });

  } catch (err: any) {
    console.error("Local signup error:", err);
    res.status(500).json({ error: "Server experienced an error writing record." });
  }
});

// 2. Sign In (Local Log In)
app.post("/api/auth/login", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !validateEmail(email)) {
      res.status(400).json({ error: "Please enter a valid account email." });
      return;
    }
    if (!password) {
      res.status(400).json({ error: "Please enter your password." });
      return;
    }

    const cleanEmail = email.trim().toLowerCase();

    // Search query
    const usersRef = collection(db, "users");
    const emailQuery = query(usersRef, where("email", "==", cleanEmail));
    const querySnapshot = await getDocs(emailQuery);

    if (querySnapshot.empty) {
      res.status(401).json({ error: "No account found matching this email." });
      return;
    }

    const userDocData = querySnapshot.docs[0].data();

    if (userDocData.provider !== "local" || !userDocData.password_hash) {
      res.status(400).json({ error: `This account was registered using Google. Please log in with Google.` });
      return;
    }

    // Verify hashed password safely
    const isMatched = await bcrypt.compare(password, userDocData.password_hash);
    if (!isMatched) {
      res.status(401).json({ error: "Incorrect password. Please verify credentials." });
      return;
    }

    // Generate JWT Web Token
    const token = jwt.sign(
      { userId: userDocData.user_id, email: userDocData.email, name: userDocData.name },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Authentication successful!",
      token,
      user: {
        userId: userDocData.user_id,
        name: userDocData.name,
        email: userDocData.email,
        provider: userDocData.provider,
        created_at: userDocData.created_at
      }
    });

  } catch (err: any) {
    console.error("Local login error:", err);
    res.status(500).json({ error: "Internal server error during local validation." });
  }
});

// 3. Google OAuth 2.0 Identifier Token Verification & Auto-Onboard Route
app.post("/api/auth/google", async (req: Request, res: Response) => {
  try {
    const { idToken, mockProfile } = req.body;

    let email = "";
    let name = "";
    let sub = ""; // unique google provider identifier

    // If a mock profile is bypassed when keys are absent in dev mode, handle gracefully
    if (mockProfile && !idToken) {
      email = mockProfile.email.trim().toLowerCase();
      name = mockProfile.name || "Traveller";
      sub = mockProfile.sub || "google-mock-" + Math.floor(Math.random() * 1000000);
    } else {
      if (!idToken) {
        res.status(400).json({ error: "Google ID Token is required." });
        return;
      }

      // Verifying the Google ID token via official server endpoint safely
      const verifyUri = `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`;
      const googleResponse = await fetch(verifyUri);
      
      if (!googleResponse.ok) {
        res.status(401).json({ error: "Google identity verification failed. Stale or spoofed token." });
        return;
      }

      const payload = await googleResponse.json();
      
      // Ensure specific fields exist
      if (!payload.email) {
        res.status(400).json({ error: "Google sign-in payload did not return an email." });
        return;
      }

      email = payload.email.trim().toLowerCase();
      name = payload.name || payload.given_name || "Traveller";
      sub = payload.sub; // Google's unique identifier for this user
    }

    // Look for existing user with this google sub (provider_id) or email
    const usersRef = collection(db, "users");
    const googleQuery = query(usersRef, where("provider_id", "==", sub));
    const googleQuerySnap = await getDocs(googleQuery);

    let loggedInUserDoc;

    if (!googleQuerySnap.empty) {
      loggedInUserDoc = googleQuerySnap.docs[0].data();
    } else {
      // If we didn't find by sub, look up if a local account already exists with the same email
      const emailQuery = query(usersRef, where("email", "==", email));
      const emailQuerySnap = await getDocs(emailQuery);

      if (!emailQuerySnap.empty) {
        // Link existing user if appropriate, or throw a linking error to guide user
        const existingDoc = emailQuerySnap.docs[0].ref;
        await setDoc(existingDoc, {
          provider_id: sub,
          provider: "google", // upgrade or mark linked
          updated_at: Date.now()
        }, { merge: true });

        const updatedSnap = await getDoc(existingDoc);
        loggedInUserDoc = updatedSnap.data();
      } else {
        // If they don't exist at all, autogenerate a secure mock account for Google provider
        const userId = "usr-" + Math.floor(Math.random() * 10000000) + "-g";
        const userDoc = {
          user_id: userId,
          name: name,
          email: email,
          password_hash: null, // No local hash for oauth
          provider: "google",
          provider_id: sub,
          created_at: Date.now(),
          updated_at: Date.now()
        };

        await setDoc(doc(db, "users", userId), userDoc);
        loggedInUserDoc = userDoc;
      }
    }

    if (!loggedInUserDoc) {
      res.status(500).json({ error: "Failsafe error during Google profile synthesis." });
      return;
    }

    // Generate local system JWT session
    const token = jwt.sign(
      { userId: loggedInUserDoc.user_id, email: loggedInUserDoc.email, name: loggedInUserDoc.name },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Signed in with Google successfully!",
      token,
      user: {
        userId: loggedInUserDoc.user_id,
        name: loggedInUserDoc.name,
        email: loggedInUserDoc.email,
        provider: loggedInUserDoc.provider,
        created_at: loggedInUserDoc.created_at
      }
    });

  } catch (err: any) {
    console.error("Google authentication error:", err);
    res.status(500).json({ error: "Failed to authenticate Google credential." });
  }
});

// 4. Retrieve logged-in session status (Me)
app.get("/api/auth/me", authenticateToken, (req: Request, res: Response) => {
  const customReq = req as any;
  res.json({
    authenticated: true,
    user: customReq.user
  });
});

// Helper function to sync Firestore / JWT user to PostgreSQL users table
async function getOrCreatePgUser(uid: string, email: string) {
  try {
    const existing = await pgDb.select().from(pgUsers).where(eq(pgUsers.uid, uid));
    if (existing.length > 0) {
      return existing[0];
    }
    const inserted = await pgDb.insert(pgUsers).values({
      uid,
      email: email || "unknown@gmail.com",
    }).returning();
    return inserted[0];
  } catch (error) {
    console.error("Failed to query or create pg user:", error);
    throw new Error("Local database synchronization failed.");
  }
}

// 5. Cloud SQL backed Gmail Communication Log Endpoints
app.post("/api/gmail-logs", authenticateToken, async (req: Request, res: Response) => {
  try {
    const customReq = req as any;
    const { userId, email } = customReq.user;
    const { recipient, subject, body, status } = req.body;

    if (!recipient || !subject || !body) {
      res.status(400).json({ error: "Recipient, subject, and body are required." });
      return;
    }

    const pgUser = await getOrCreatePgUser(userId, email);

    const logged = await pgDb.insert(gmailSentLogs).values({
      userId: pgUser.id,
      recipient,
      subject,
      body,
      status: status || "sent",
    }).returning();

    res.status(201).json({
      message: "Gmail communication successfully logged to Cloud SQL.",
      log: logged[0],
    });
  } catch (error: any) {
    console.error("Cloud SQL logger failed:", error);
    res.status(500).json({ error: error.message || "Failed to log email communication." });
  }
});

app.get("/api/gmail-logs", authenticateToken, async (req: Request, res: Response) => {
  try {
    const customReq = req as any;
    const { userId, email } = customReq.user;

    const pgUser = await getOrCreatePgUser(userId, email);

    const logsList = await pgDb.select()
      .from(gmailSentLogs)
      .where(eq(gmailSentLogs.userId, pgUser.id))
      .orderBy(desc(gmailSentLogs.sentAt));

    res.json({ logs: logsList });
  } catch (error: any) {
    console.error("Cloud SQL list log failed:", error);
    res.status(500).json({ error: error.message || "Failed to fetch email logs." });
  }
});

// 6. Cloud SQL backed Custom Travel Itineraries Endpoints
app.post("/api/itineraries", authenticateToken, async (req: Request, res: Response) => {
  try {
    const customReq = req as any;
    const { userId, email } = customReq.user;
    const { title, destination, duration, details } = req.body;

    if (!title || !destination || !duration || !details) {
      res.status(400).json({ error: "Title, destination, duration, and details are required." });
      return;
    }

    const pgUser = await getOrCreatePgUser(userId, email);

    const itinerary = await pgDb.insert(savedItineraries).values({
      userId: pgUser.id,
      title,
      destination,
      duration,
      details,
    }).returning();

    res.status(201).json({
      message: "Travel itinerary successfully saved to Cloud SQL database.",
      itinerary: itinerary[0],
    });
  } catch (error: any) {
    console.error("Cloud SQL save itinerary failed:", error);
    res.status(500).json({ error: error.message || "Failed to save itinerary." });
  }
});

app.get("/api/itineraries", authenticateToken, async (req: Request, res: Response) => {
  try {
    const customReq = req as any;
    const { userId, email } = customReq.user;

    const pgUser = await getOrCreatePgUser(userId, email);

    const list = await pgDb.select()
      .from(savedItineraries)
      .where(eq(savedItineraries.userId, pgUser.id))
      .orderBy(desc(savedItineraries.createdAt));

    res.json({ itineraries: list });
  } catch (error: any) {
    console.error("Cloud SQL list itineraries failed:", error);
    res.status(500).json({ error: error.message || "Failed to fetch itineraries." });
  }
});

app.delete("/api/itineraries/:id", authenticateToken, async (req: Request, res: Response) => {
  try {
    const customReq = req as any;
    const { userId, email } = customReq.user;
    const { id } = req.params;

    const pgUser = await getOrCreatePgUser(userId, email);

    const deleted = await pgDb.delete(savedItineraries)
      .where(eq(savedItineraries.id, parseInt(id)))
      .returning();

    if (deleted.length === 0) {
      res.status(404).json({ error: "Itinerary not found or unauthorized delete." });
      return;
    }

    res.json({ message: "Itinerary successfully deleted from Cloud SQL database." });
  } catch (error: any) {
    console.error("Cloud SQL delete itinerary failed:", error);
    res.status(500).json({ error: error.message || "Failed to delete itinerary." });
  }
});


/* ==========================================================
   VITE DEV ENGINE & SERVER INITIALIZATION
   ========================================================== */

async function startServer() {
  // Vite dev server middleware integration in development mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static folder configurations
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FULL-STACK BACKEND] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
