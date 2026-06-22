export const appsScriptCode = `/**
 * NARAN TRAVELLERS (EST. 1997 • LEGACY TOUR)
 * Google Apps Script Web App - PDF Voucher Generator, Sheet Logger & Email Engine
 *
 * Instructions for Use:
 * 1. Open Google Sheets and create a tab.
 * 2. Click Extensions > Apps Script.
 * 3. Delete any default code and paste this script.
 * 4. Update the sheetUrl below with your Spreadsheet URL.
 * 5. Click Deploy > New Deployment. Select "Web App".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 6. Copy the Web App URL and paste it into your local ENV or UI.
 */

var SHEET_URL = "https://docs.google.com/spreadsheets/d/16VtJrOgR1CntIRKfPbKMVv09uNoby2HJ_59MhyGWgq8/edit?usp=sharing";

function doPost(e) {
  // Solve CORS Preflight gracefully
  try {
    var data = JSON.parse(e.postData.contents);
    
    // 1. Data Logging to Google Sheet
    var sheet;
    try {
      var ss = SpreadsheetApp.openByUrl(SHEET_URL);
      sheet = ss.getSheets()[0];
    } catch(err) {
      Logger.log("Spreadsheet access failed: " + err.toString());
    }

    if (sheet) {
      sheet.appendRow([
        new Date().toLocaleString(),
        data.id || "NT-XXXXXX",
        data.travelerName || "N/A",
        data.travelerEmail || "N/A",
        data.travelerPhone || "N/A",
        data.packageName || "N/A",
        data.departureDate || "N/A",
        data.totalPrice ? "$" + data.totalPrice : "$0"
      ]);
    }

    // 2. Compile High-Fidelity HTML for PDF
    var htmlContent = getVoucherHtmlTemplate(data);
    var htmlOutput = HtmlService.createHtmlOutput(htmlContent)
                                 .setSandboxMode(HtmlService.SandboxMode.IFRAME)
                                 .setHeight(842)
                                 .setWidth(595); // A4 proportions

    var pdfBlob = htmlOutput.getAs("application/pdf")
                            .setName("Naran_Travellers_Voucher_" + (data.id || "booking") + ".pdf");

    // 3. Automated Premium Email Dispatch
    var emailSubject = "Your Naran Travellers Booking Confirmation & Voucher - " + (data.id || "NT-XXXXXX");
    var emailHtmlBody = getEmailHtmlBody(data);
    var emailPlainTextBody = "Dear " + (data.travelerName || "Guest") + ",\\n\\nYour journey with Naran Travellers has been booked successfully.\\n\\nPlease find the attached official high-fidelity PDF Voucher with checkout and safety declarations.\\n\\nSincerely,\\nNaran Travellers Legacy Team";

    if (data.travelerEmail) {
      GmailApp.sendEmail(data.travelerEmail, emailSubject, emailPlainTextBody, {
        htmlBody: emailHtmlBody,
        attachments: [pdfBlob],
        name: "Naran Travellers Team"
      });
    }

    return ContentService.createTextOutput(JSON.stringify({ 
      status: "success", 
      message: "Successfully logged itinerary, generated PDF, and sent email to " + data.travelerEmail,
      voucherId: data.id 
    })).setMimeType(ContentService.MimeType.JSON)
       .setHeader("Access-Control-Allow-Origin", "*");

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "error", 
      message: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON)
       .setHeader("Access-Control-Allow-Origin", "*");
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "active",
    message: "Naran Travellers Apps Script Engine is active."
  })).setMimeType(ContentService.MimeType.JSON)
     .setHeader("Access-Control-Allow-Origin", "*");
}

function getVoucherHtmlTemplate(data) {
  var addOnRows = "";
  if (data.addons && data.addons.length > 0) {
    for (var i = 0; i < data.addons.length; i++) {
      addOnRows += '<tr>' +
        '<td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-size: 13px; color: #475569;">' + data.addons[i].name + '</td>' +
        '<td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-size: 13px; color: #1e293b; font-weight: bold; text-align: right;">$' + data.addons[i].price + '</td>' +
      '</tr>';
    }
  } else {
    addOnRows = '<tr>' +
      '<td colspan="2" style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; font-style: italic;">No special premium services selected</td>' +
    '</tr>';
  }

  var baseFare = (data.numberOfTravelers || 1) * (data.packagePrice || 0);

  return \`<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <title>Naran Travellers Excursion Voucher</title>
  </head>
  <body style="font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 25px; color: #0f172a; line-height: 1.5;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
      
      <!-- Primary Brand Header -->
      <div style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #ffffff; padding: 35px 30px; text-align: left; border-bottom: 4px solid #eb5a3c;">
        <div style="font-size: 10px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; color: #eb5a3c; margin-bottom: 5px;">Official Safe Journey Voucher</div>
        <h1 style="font-size: 24px; font-weight: 800; margin: 0 0 8px 0; letter-spacing: -0.5px; line-height: 1.1;">NARAN TRAVELLERS</h1>
        <div style="font-size: 11px; font-weight: 500; letter-spacing: 1px; color: #94a3b8; border-top: 1px solid #334155; padding-top: 6px; display: inline-block;">EST. 1997 • LEGACY MOUNTAIN EXCURSIONS</div>
      </div>

      <!-- Main Body Padding -->
      <div style="padding: 30px;">
        
        <!-- Booking ID Reference Block -->
        <div style="background-color: #f1f5f9; padding: 12px 18px; border-radius: 6px; margin-bottom: 25px; display: table; width: 100%; box-sizing: border-box;">
          <div style="display: table-cell; font-size: 12px; font-weight: bold; color: #475569; text-transform: uppercase; letter-spacing: 0.5px;">Voucher Record: <span style="color: #0f172a;">\${data.id || "NT-000000"}</span></div>
          <div style="display: table-cell; text-align: right; vertical-align: middle;">
            <span style="background-color: #10b981; color: #ffffff; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 9999px; text-transform: uppercase;">Confirmed</span>
          </div>
        </div>

        <!-- Details Grid Partition -->
        <div style="margin-bottom: 28px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="width: 50%; padding-right: 15px; vertical-align: top;">
                <h3 style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #64748b; margin: 0 0 8px 0; letter-spacing: 0.5px;">Lead Excursionist</h3>
                <div style="font-size: 14px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">\${data.travelerName || "Guest User"}</div>
                <div style="font-size: 12px; color: #475569; margin-bottom: 3px;">\${data.travelerEmail || "-"}</div>
                <div style="font-size: 12px; color: #475569;">\${data.travelerPhone || "-"}</div>
              </td>
              <td style="width: 50%; padding-left: 15px; vertical-align: top; border-left: 1px solid #e2e8f0;">
                <h3 style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #64748b; margin: 0 0 8px 0; letter-spacing: 0.5px;">Tour Plan Details</h3>
                <div style="font-size: 14px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">\${data.packageName || "High-Altitude Tour"}</div>
                <div style="font-size: 12px; color: #475569; margin-bottom: 3px;"><strong>Departure:</strong> \${data.departureDate || "-"}</div>
                <div style="font-size: 12px; color: #475569;"><strong>Guest Size count:</strong> \${data.numberOfTravelers || 1} Person(s)</div>
              </td>
            </tr>
          </table>
        </div>

        <!-- Traveler Dietary/Custom Directives -->
        \${data.notes ? 
        \`<div style="background-color: #fffbeb; border-left: 4px solid #f59e0b; padding: 15px; border-radius: 0 4px 4px 0; margin-bottom: 28px;">
          <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #b45309; margin-bottom: 5px; letter-spacing: 0.5px;">Excursionist Specific Needs & Notes:</div>
          <div style="font-size: 12px; color: #78350f; font-style: italic; line-height: 1.4;">"\${data.notes}"</div>
        </div>\` : ''}

        <!-- Itemized Invoicing Ledger -->
        <h3 style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #64748b; margin: 0 0 10px 0; letter-spacing: 0.5px;">Itemized Invoice Ledger</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
          <thead>
            <tr style="background-color: #0f172a; color: #ffffff;">
              <th style="text-align: left; padding: 10px 14px; font-size: 12px; font-weight: bold; border-radius: 4px 0 0 4px;">Description</th>
              <th style="text-align: right; padding: 10px 14px; font-size: 12px; font-weight: bold; border-radius: 0 4px 4px 0; width: 100px;">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 12px 14px; border-bottom: 1px solid #e2e8f0; font-size: 13px; color: #1e293b;">
                <strong>\${data.packageName || "Tour Base Plan"}</strong><br>
                <span style="font-size: 11px; color: #64748b;">(Fare: $\${data.packagePrice || 0} &times; \${data.numberOfTravelers || 1} Guides)</span>
              </td>
              <td style="padding: 12px 14px; border-bottom: 1px solid #e2e8f0; font-size: 13px; color: #1e293b; font-weight: bold; text-align: right;">$\${baseFare}</td>
            </tr>
            \${addOnRows}
            <tr style="background-color: #f8fafc;">
              <td style="padding: 14px; font-size: 13px; color: #0f172a; font-weight: bold; text-align: right; border-top: 2px double #e2e8f0;">Grand Total Ledger</td>
              <td style="padding: 14px; font-size: 16px; color: #eb5a3c; font-weight: 800; text-align: right; border-top: 2px double #e2e8f0; font-family: monospace;">$\${data.totalPrice || 0}</td>
            </tr>
          </tbody>
        </table>

        <!-- Alpine Travel Guidelines -->
        <div style="border-top: 1px dashed #cbd5e1; padding-top: 20px; text-align: center;">
          <div style="font-size: 10px; color: #64748b; line-height: 1.5; margin-bottom: 10px;">
            <strong>ALPINE TRAVEL REGULATIONS & ACCREDITATION</strong><br>
            Naran excursions demand severe wilderness alertness. Keep this digital file accessible offline as cellular service drops to zero once crossing the Kaghan river. Wear appropriate thermal layering at Shogran & Siri Paye high slopes.
          </div>
          <div style="font-size: 11px; font-weight: bold; color: #0f172a;">Thank you for securing your alpine legacy journey with us!</div>
          <div style="font-size: 9px; color: #94a3b8; margin-top: 5px;">Naran Travellers • Established Tourism Board Registered Operator #2931-B</div>
        </div>

      </div>
    </div>
  </body>
  </html>\`;
}

function getEmailHtmlBody(data) {
  return \`<!DOCTYPE html>
  <html>
  <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; padding: 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 30px; box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
      <div style="color: #eb5a3c; font-size: 11px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase;">Mountain Tour Operator</div>
      <h2 style="color: #0f172a; margin-top: 5px; margin-bottom: 20px; font-size: 20px; font-weight: 800; border-bottom: 2px solid #f1f5f9; padding-bottom: 12px;">Journey Confirmed: \${data.id || "NT-000000"}</h2>
      <p>Dear <strong>\${data.travelerName || "Valued Excursionist"}</strong>,</p>
      <p>We are delighted to confirm your upcoming mountain adventure, <strong>\${data.packageName || "Naran Excursion"}</strong>, departing on <strong>\${data.departureDate || "N/A"}</strong>.</p>
      <p>Your official booking confirmation and high-fidelity PDF invoice voucher has been generated and appended to this email. Please review it on your target device and keep a downloaded copy offline before entering mountain gorges.</p>
      
      <div style="background-color: #f1f5f9; padding: 18px; border-radius: 6px; margin: 25px 0;">
        <h4 style="margin: 0 0 10px 0; color: #0f172a; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Summary details of your dossier</h4>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr><td style="padding: 4px 0; color: #64748b;">Tour Package:</td><td style="padding: 4px 0; font-weight: bold; color: #0f172a; text-align: right;">\${data.packageName}</td></tr>
          <tr><td style="padding: 4px 0; color: #64748b;">Departure Date:</td><td style="padding: 4px 0; font-weight: bold; color: #0f172a; text-align: right;">\${data.departureDate}</td></tr>
          <tr><td style="padding: 4px 0; color: #64748b;">Grand Total Ledger:</td><td style="padding: 4px 0; font-weight: bold; color: #ea580c; text-align: right;">$\${data.totalPrice}</td></tr>
        </table>
      </div>

      <p>We are excited to lead your trek. Safe journey!</p>
      <p style="margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 13px; color: #64748b; font-style: italic;">
        With safe high-altitude wishes,<br>
        <strong style="color: #0f172a; font-style: normal;">Naran Travellers Team</strong><br>
        <span style="font-size: 11px;">Legacy Tour & Mountain Escapes Since 1997</span>
      </p>
    </div>
  </body>
  </html>\`;
}
`;
