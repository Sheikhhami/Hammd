import { auth } from "../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { Booking } from "../types";

// Constant spreadsheet configuration
export const SPREADSHEET_ID = "16VtJrOgR1CntIRKfPbKMVv09uNoby2HJ_59MhyGWgq8";

/**
 * Initiates the Google Sign-In popup with Sheets read/write scope
 * to obtain an authorized OAuth Access Token.
 */
export async function getGoogleSheetsAccessToken(): Promise<string> {
  const provider = new GoogleAuthProvider();
  // Add required scope for full sheets read/write capability
  provider.addScope("https://www.googleapis.com/auth/spreadsheets");

  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const accessToken = credential?.accessToken;

    if (!accessToken) {
      throw new Error("Could not extract a valid Google Access Token from authorization credential.");
    }
    return accessToken;
  } catch (error: any) {
    console.error("Google Sheets OAuth flow aborted or failed:", error);
    throw error;
  }
}

/**
 * Appends a booking entry to the user's specific spreadsheet.
 * Columns: name, email, PLAN DETAILS, TOTAL BILL
 */
export async function appendBookingToGoogleSheet(
  accessToken: string,
  booking: Booking
): Promise<void> {
  const formattedPrice = `$${booking.totalPrice.toLocaleString()}`;
  const planDetails = `${booking.packageName} (Ref: ${booking.id})`;

  // We construct the row according to user instructions: name, email, PLAN DETAILS, TOTAL BILL
  const rowValues = [
    booking.travelerName,
    booking.travelerEmail,
    planDetails,
    formattedPrice
  ];

  // Attempt Sheet1!A:D first. If it fails, fallback to A:D to support generic first sheet name
  const rangesToTry = ["Sheet1!A:D", "A:D"];
  let success = false;
  let lastError: any = null;

  for (const range of rangesToTry) {
    try {
      const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED`;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          range: range,
          majorDimension: "ROWS",
          values: [rowValues]
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Sheets API responded with ${response.status}: ${errorText}`);
      }

      success = true;
      break; // Success! Break out of loop.
    } catch (err: any) {
      lastError = err;
      console.warn(`Append to range '${range}' failed, trying next fallback...`, err);
    }
  }

  if (!success) {
    throw lastError || new Error("Failed to append data to the configured spreadsheet.");
  }
}
