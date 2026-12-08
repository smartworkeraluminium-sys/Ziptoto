/* ZipToto v1 — Local Door-to-Door Ride-Booking Web App
 * Features: 3-Language (EN/BN/HI) with English digits 0-9, Leaflet + OSRM + Nominatim,
 * Exact Door-to-Door + Empty Pickup Charge + Night Surcharge Engine,
 * Rapido-style 30-Day Free Trial + 0% Commission Pass / Wallet + UTR Approval,
 * Printable Toto QR Sticker (PNG), OTP + SOS 112 + WhatsApp GPS, Firebase + LocalStorage Sync.
 */
(function () {
  "use strict";

  // ===================== 1. 3-LANGUAGE DICTIONARY (ALL DIGITS 0-9) =====================
  const I18N = {
    en: {
      brandSubtitle: "Local Door-to-Door Rides",
      tabPassenger: "Passenger",
      tabDriver: "Driver",
      tabAdmin: "Admin",
      activeRideTitle: "Your Active Ride",
      rideOtpLabel: "Start OTP",
      pickupLabel: "Pickup Location",
      dropLabel: "Drop Location",
      verifiedDriver: "Admin Verified",
      callDriver: "Call Driver",
      waitingDriverMsg: "Waiting for a nearby verified driver to accept your ride...",
      safetyTitle: "Passenger Safety & SOS",
      sosCall112: "SOS Call 112",
      sosWhatsapp: "WhatsApp Live GPS",
      cancelRide: "Cancel Ride",
      bookAnotherRide: "Book Another Ride",
      tapSetPickup: "Tap: Pickup",
      tapSetDrop: "Tap: Drop",
      detectGps: "Use GPS",
      distanceLabel: "Distance",
      etaLabel: "Est. Time",
      routeSourceLabel: "Route",
      whereToTitle: "Pickup & Drop Location",
      pickupPlaceholder: "Search village, para, station or tap map...",
      dropPlaceholder: "Search bazaar, hospital, station or tap map...",
      searchBtn: "Search",
      landmarkLabel: "Nearby Landmark / Para / House Details",
      landmarkPlaceholder: "e.g. Near Kali Mandir, Chatterjee Para, Green Gate",
      passengerNameLabel: "Your Name",
      passengerNamePlaceholder: "Enter your name",
      passengerPhoneLabel: "Mobile Number",
      phonePlaceholder: "10-digit number",
      chooseVehicleTitle: "Choose Vehicle",
      vTotoReserve: "Toto Reserve",
      vTotoReserveSub: "Full E-Rickshaw • 1-5 Pax",
      vTotoShared: "Toto Shared",
      vTotoSharedSub: "Per Seat • Qty 1-4",
      vBike: "Bike",
      vBikeSub: "Fast Solo Ride • 1 Pax",
      vAuto: "Auto",
      vAutoSub: "3-Wheeler • 1-3 Pax",
      vCar: "Car",
      vCarSub: "Family / Outstation • 1-4 Pax",
      vtToto: "Toto / E-Rickshaw",
      seatQtyLabel: "Number of Seats (1-4)",
      emptyPickupLabel: "Driver Empty Pickup Distance",
      emptyPickupAutoHint: "Calculated from nearest online driver (Free up to {km} km, then +₹{rate}/km)",
      fareBreakdownTitle: "Transparent Fare Breakdown",
      nightActiveBadge: "Night Charge Active",
      rideFareLabel: "Ride Fare",
      homePickupChargeLabel: "Home Pickup Charge",
      nightChargeLabel: "Night Charge (9 PM - 5 AM)",
      totalFareLabel: "Total Fare",
      paymentMethodLabel: "Pay Driver Directly",
      payCash: "Cash",
      payUpi: "UPI",
      confirmBookingBtn: "Book Ride Now",
      recentRidesTitle: "Recent Rides",
      driverProfileTitle: "Driver (Captain) Account",
      newDriverBtn: "+ New Driver",
      selectDriverLabel: "Switch Active Driver Profile",
      registerDriverTitle: "Register New Driver (30-Day Free Trial)",
      driverNameLabel: "Driver Full Name",
      driverNamePlaceholder: "e.g. Subhajit Das",
      driverPhoneLabel: "Mobile Number",
      vehicleTypeLabel: "Vehicle Type",
      vehicleNoLabel: "Vehicle Number",
      submitDriverRegBtn: "Register & Start 30-Day Free Trial",
      passZeroCommission: "0% Commission • Keep 100% of Every Fare",
      driverEarningsLabel: "Total Earnings",
      driverRidesCountLabel: "Completed",
      driverWalletLabel: "Wallet",
      updateDriverGps: "Update My GPS",
      downloadQrStickerBtn: "Download Toto QR Sticker (PNG)",
      driverCurrentRideTitle: "Current Active Ride",
      callPassenger: "Call Passenger",
      openMapsPickup: "Open Pickup in Google Maps",
      openMapsDrop: "Open Drop in Google Maps",
      enterOtpLabel: "Enter Passenger's 4-Digit Start OTP",
      startRideBtn: "Verify & Start Ride",
      completeRideBtn: "Complete Ride & Collect Fare",
      incomingRequestsTitle: "Incoming Ride Requests",
      rechargePassTitle: "Recharge Daily / Weekly Pass or Wallet",
      rechargeSubtitle: "Pay Admin UPI ID and submit your 12-digit UTR / Transaction ID for 1-tap approval.",
      adminUpiLabel: "Admin UPI ID",
      copyBtn: "Copy",
      openUpiAppBtn: "Pay via UPI",
      selectPlanLabel: "Select Plan",
      utrLabel: "UTR / Transaction ID",
      utrPlaceholder: "e.g. 434219876543",
      submitUtrBtn: "Submit UTR for Approval",
      adminLockTitle: "Admin Panel Locked",
      adminLockHint: "Enter Admin PIN to manage fares, drivers, UTR recharges, and Firebase sync (Default: 1234).",
      unlockBtn: "Unlock",
      adminDashboardTitle: "ZipToto Admin Control",
      adminDashboardSub: "Manage fares, drivers, UTR approvals & cloud sync",
      lockBtn: "Lock",
      kpiTotalRides: "Total Rides",
      kpiActiveRides: "Active",
      kpiDrivers: "Drivers",
      kpiPendingUtr: "Pending UTR",
      adminTabRides: "Rides",
      adminTabDrivers: "Drivers",
      adminTabRecharges: "UTR Approvals",
      adminTabFares: "Fares & Pass",
      adminTabFirebase: "Firebase Sync",
      allRidesTitle: "All Rides",
      manageDriversTitle: "Manage Drivers",
      manageRechargesTitle: "UPI Pass & Wallet UTR Recharges",
      fareSettingsTitle: "Door-to-Door Fare & Pickup Charge Engine",
      otherVehiclesHeading: "Bike, Auto & Car Fares",
      pickupAndNightHeading: "Empty Pickup Charge & Night Surcharge",
      pickupFreeKmLabel: "Free Pickup Radius (km)",
      pickupRateLabel: "Extra Pickup Charge (₹/km)",
      nightToggleLabel: "Night Charge (9 PM - 5 AM)",
      enabledOpt: "Enabled",
      disabledOpt: "Disabled",
      nightAmountLabel: "Night Surcharge (₹)",
      driverPassSettingsHeading: "Driver Pass, Wallet & Admin UPI",
      billingModeLabel: "Driver Billing Mode",
      modePass: "0% Commission Pass (Daily/Weekly)",
      modeWallet: "Pay-Per-Ride Driver Wallet",
      walletFeeLabel: "Wallet Fee / Ride (₹)",
      dailyPassPriceLabel: "Daily Pass (₹)",
      weeklyPassPriceLabel: "Weekly Pass (₹)",
      adminPinLabel: "Admin PIN",
      saveSettingsBtn: "Save Fare & Pass Settings",
      firebaseSetupTitle: "Firebase Real-Time Cloud Sync",
      firebaseSetupHint: "Paste your Firebase Web Config JSON below to sync ziptoto_rides, ziptoto_drivers, and ziptoto_recharges across phones in real time. Leave blank for offline localStorage demo mode.",
      connectFirebaseBtn: "Save & Connect Firebase",
      disconnectFirebaseBtn: "Use Offline Mode",
      resetDemoBtn: "Reset Demo Data",
      qrModalTitle: "Printable Toto QR Sticker",
      saveStickerPngBtn: "Download PNG Sticker",
      // Dynamic strings
      onlineCount: "{n} Online",
      goOnline: "Go Online",
      goOffline: "Online (Tap to Pause)",
      statusPending: "Searching Driver",
      statusAccepted: "Driver On The Way",
      statusInProgress: "Ride In Progress",
      statusCompleted: "Completed",
      statusCancelled: "Cancelled",
      statusApproved: "Approved",
      statusPendingApproval: "Pending Approval",
      statusRejected: "Rejected",
      trialDaysLeft: "Free Trial: {d} days left",
      passDaysLeft: "0% Commission Pass Active ({d} days left)",
      passExpired: "Trial/Pass Expired — Recharge to Accept Rides",
      walletModeActive: "Wallet Mode: ₹{bal} (₹{fee}/ride)",
      trialBadgeText: "₹0 Trial",
      passBadgeText: "0% Pass",
      expiredBadgeText: "Recharge Needed",
      acceptRideBtn: "Accept Ride",
      approveBtn: "Approve",
      rejectBtn: "Reject",
      noRidesYet: "No rides found yet.",
      noRequestsOnline: "No incoming ride requests right now.",
      goOnlineToSee: "Go Online to view and accept incoming ride requests.",
      noRechargesYet: "No UTR recharge requests yet.",
      equationTemplate: "Ride Fare: ₹{ride} + Home Pickup Charge: ₹{pickup}{night} = Total: ₹{total}",
      nightPartTemplate: " + Night: ₹{night}",
      qrStickerHeadline: "Scan to Book a Toto from Home — ZipToto",
      qrStickerSub: "No App Download • Door-to-Door Pickup • Fair Price",
      qrStickerFooter: "Scan with Phone Camera / Google Lens / Paytm / GPay",
      toastRideBooked: "Ride booked! Share OTP {otp} with your driver at pickup.",
      toastRideAccepted: "Ride accepted! Navigate to pickup and verify OTP.",
      toastOtpWrong: "Incorrect OTP. Ask the passenger for the 4-digit Start OTP.",
      toastRideStarted: "OTP verified! Ride started.",
      toastRideCompleted: "Ride completed! Collect ₹{fare} ({pay}).",
      toastRideCancelled: "Ride cancelled.",
      toastSettingsSaved: "Fare & pass settings saved!",
      toastDriverRegistered: "Driver registered with 30-Day Free Trial! Approve in Admin Panel.",
      toastUtrSubmitted: "UTR submitted! Admin will approve your Pass/Wallet shortly.",
      toastUtrApproved: "UTR approved and driver pass/wallet activated!",
      toastDriverApproved: "Driver approved!",
      toastCopied: "Admin UPI ID copied!",
      toastPinWrong: "Invalid Admin PIN.",
      toastNeedApproval: "Your driver account is pending Admin approval.",
      toastNeedPass: "Your 30-day free trial ended. Recharge Daily/Weekly Pass to accept rides.",
      toastNeedWallet: "Low wallet balance. Recharge wallet via UPI to accept rides.",
      toastGpsDetected: "GPS location updated.",
      toastGpsFailed: "Could not detect GPS. Tap on the map instead.",
      toastFillFields: "Please set Pickup, Drop, your Name, and 10-digit Phone.",
      toastFirebaseConnected: "Firebase Cloud Sync connected!",
      toastFirebaseError: "Invalid Firebase JSON config.",
      toastOfflineMode: "Switched to Offline LocalStorage Demo mode.",
      toastDemoReset: "Demo data reset to defaults.",
      syncLocal: "Local Demo",
      syncCloud: "Firebase Live"
    },
    bn: {
      brandSubtitle: "বাড়ি থেকে গন্তব্যে লোকাল রাইড",
      tabPassenger: "যাত্রী",
      tabDriver: "ড্রাইভার",
      tabAdmin: "অ্যাডমিন",
      activeRideTitle: "আপনার বর্তমান রাইড",
      rideOtpLabel: "রাইড OTP",
      pickupLabel: "পিকআপ লোকেশন",
      dropLabel: "ড্রপ লোকেশন",
      verifiedDriver: "অ্যাডমিন ভেরিফাইড",
      callDriver: "ড্রাইভারকে কল করুন",
      waitingDriverMsg: "কাছাকাছি ভেরিফাইড ড্রাইভার আপনার রাইড অ্যাক্সেপ্ট করার অপেক্ষায়...",
      safetyTitle: "যাত্রী সুরক্ষা ও SOS",
      sosCall112: "SOS কল 112",
      sosWhatsapp: "WhatsApp লাইভ GPS",
      cancelRide: "রাইড বাতিল করুন",
      bookAnotherRide: "নতুন রাইড বুক করুন",
      tapSetPickup: "ট্যাপ: পিকআপ",
      tapSetDrop: "ট্যাপ: ড্রপ",
      detectGps: "GPS ব্যবহার করুন",
      distanceLabel: "দূরত্ব",
      etaLabel: "সময়",
      routeSourceLabel: "রুট",
      whereToTitle: "পিকআপ ও ড্রপ লোকেশন",
      pickupPlaceholder: "গ্রাম, পাড়া, স্টেশন খুঁজুন বা ম্যাপে ট্যাপ করুন...",
      dropPlaceholder: "বাজার, হাসপাতাল, স্টেশন খুঁজুন বা ম্যাপে ট্যাপ করুন...",
      searchBtn: "খুঁজুন",
      landmarkLabel: "কাছের ল্যান্ডমার্ক / পাড়া / বাড়ির বিবরণ",
      landmarkPlaceholder: "যেমন: কালী মন্দিরের কাছে, চ্যাটার্জী পাড়া, সবুজ গেট",
      passengerNameLabel: "আপনার নাম",
      passengerNamePlaceholder: "আপনার নাম লিখুন",
      passengerPhoneLabel: "মোবাইল নম্বর",
      phonePlaceholder: "10 সংখ্যার নম্বর",
      chooseVehicleTitle: "গাড়ি বেছে নিন",
      vTotoReserve: "টোটো রিজার্ভ",
      vTotoReserveSub: "সম্পূর্ণ টোটো • 1-5 জন",
      vTotoShared: "টোটো শেয়ার সিট",
      vTotoSharedSub: "সিট প্রতি • 1-4 সিট",
      vBike: "বাইক",
      vBikeSub: "দ্রুত রাইড • 1 জন",
      vAuto: "অটো",
      vAutoSub: "3-চাকা • 1-3 জন",
      vCar: "গাড়ি (কার)",
      vCarSub: "পরিবার / বাইরে যাওয়া • 1-4 জন",
      vtToto: "টোটো / ই-রিকশা",
      seatQtyLabel: "সিটের সংখ্যা (1-4)",
      emptyPickupLabel: "ড্রাইভারের খালি পিকআপ দূরত্ব",
      emptyPickupAutoHint: "কাছের অনলাইন ড্রাইভার থেকে হিসাব (প্রথম {km} km ফ্রি, এরপর +₹{rate}/km)",
      fareBreakdownTitle: "স্বচ্ছ ভাড়ার হিসাব",
      nightActiveBadge: "নাইট চার্জ চালু",
      rideFareLabel: "রাইড ভাড়া",
      homePickupChargeLabel: "বাড়ি থেকে পিকআপ চার্জ",
      nightChargeLabel: "নাইট চার্জ (রাত 9টা - ভোর 5টা)",
      totalFareLabel: "মোট ভাড়া",
      paymentMethodLabel: "ড্রাইভারকে সরাসরি পেমেন্ট",
      payCash: "ক্যাশ",
      payUpi: "UPI",
      confirmBookingBtn: "এখনই রাইড বুক করুন",
      recentRidesTitle: "সাম্প্রতিক রাইড",
      driverProfileTitle: "ড্রাইভার (ক্যাপ্টেন) অ্যাকাউন্ট",
      newDriverBtn: "+ নতুন ড্রাইভার",
      selectDriverLabel: "ড্রাইভার প্রোফাইল পরিবর্তন করুন",
      registerDriverTitle: "নতুন ড্রাইভার রেজিস্ট্রেশন (30 দিন ফ্রি ট্রায়াল)",
      driverNameLabel: "ড্রাইভারের পুরো নাম",
      driverNamePlaceholder: "যেমন: শুভজিৎ দাস",
      driverPhoneLabel: "মোবাইল নম্বর",
      vehicleTypeLabel: "গাড়ির ধরন",
      vehicleNoLabel: "গাড়ির নম্বর",
      submitDriverRegBtn: "রেজিস্টার করুন ও 30 দিন ফ্রি ট্রায়াল শুরু করুন",
      passZeroCommission: "0% কমিশন • প্রতিটি ভাড়ার 100% আপনার",
      driverEarningsLabel: "মোট আয়",
      driverRidesCountLabel: "সম্পন্ন রাইড",
      driverWalletLabel: "ওয়ালেট",
      updateDriverGps: "আমার GPS আপডেট",
      downloadQrStickerBtn: "টোটো QR স্টিকার ডাউনলোড (PNG)",
      driverCurrentRideTitle: "বর্তমান অ্যাক্টিভ রাইড",
      callPassenger: "যাত্রীকে কল করুন",
      openMapsPickup: "পিকআপ Google Maps-এ খুলুন",
      openMapsDrop: "ড্রপ Google Maps-এ খুলুন",
      enterOtpLabel: "যাত্রীর 4-সংখ্যার OTP লিখুন",
      startRideBtn: "OTP যাচাই ও রাইড শুরু",
      completeRideBtn: "রাইড সম্পূর্ণ করুন ও ভাড়া নিন",
      incomingRequestsTitle: "নতুন রাইড রিকোয়েস্ট",
      rechargePassTitle: "ডেইলি / সাপ্তাহিক পাস বা ওয়ালেট রিচার্জ",
      rechargeSubtitle: "অ্যাডমিন UPI-তে পেমেন্ট করে আপনার 12-সংখ্যার UTR নম্বর জমা দিন।",
      adminUpiLabel: "অ্যাডমিন UPI ID",
      copyBtn: "কপি",
      openUpiAppBtn: "UPI দিয়ে পে করুন",
      selectPlanLabel: "প্ল্যান বেছে নিন",
      utrLabel: "UTR / ট্রানজ্যাকশন ID",
      utrPlaceholder: "যেমন: 434219876543",
      submitUtrBtn: "অ্যাপ্রুভালের জন্য UTR জমা দিন",
      adminLockTitle: "অ্যাডমিন প্যানেল লক করা আছে",
      adminLockHint: "ভাড়া, ড্রাইভার, UTR এবং Firebase পরিচালনা করতে PIN দিন (ডিফল্ট: 1234)।",
      unlockBtn: "আনলক করুন",
      adminDashboardTitle: "ZipToto অ্যাডমিন কন্ট্রোল",
      adminDashboardSub: "ভাড়া, ড্রাইভার, UTR অ্যাপ্রুভাল ও ক্লাউড সিঙ্ক",
      lockBtn: "লক",
      kpiTotalRides: "মোট রাইড",
      kpiActiveRides: "চলমান",
      kpiDrivers: "ড্রাইভার",
      kpiPendingUtr: "পেন্ডিং UTR",
      adminTabRides: "রাইডস",
      adminTabDrivers: "ড্রাইভার",
      adminTabRecharges: "UTR অ্যাপ্রুভাল",
      adminTabFares: "ভাড়া ও পাস",
      adminTabFirebase: "Firebase সিঙ্ক",
      allRidesTitle: "সকল রাইড",
      manageDriversTitle: "ড্রাইভার পরিচালনা",
      manageRechargesTitle: "UPI পাস ও ওয়ালেট UTR রিচার্জ",
      fareSettingsTitle: "ডোর-টু-ডোর ভাড়া ও পিকআপ চার্জ সেটিংস",
      otherVehiclesHeading: "বাইক, অটো ও গাড়ির ভাড়া",
      pickupAndNightHeading: "খালি পিকআপ চার্জ ও নাইট চার্জ",
      pickupFreeKmLabel: "ফ্রি পিকআপ দূরত্ব (km)",
      pickupRateLabel: "অতিরিক্ত পিকআপ চার্জ (₹/km)",
      nightToggleLabel: "নাইট চার্জ (রাত 9টা - ভোর 5টা)",
      enabledOpt: "চালু",
      disabledOpt: "বন্ধ",
      nightAmountLabel: "নাইট চার্জ (₹)",
      driverPassSettingsHeading: "ড্রাইভার পাস, ওয়ালেট ও অ্যাডমিন UPI",
      billingModeLabel: "ড্রাইভার বিলিং মোড",
      modePass: "0% কমিশন পাস (ডেইলি/সাপ্তাহিক)",
      modeWallet: "রাইড প্রতি ওয়ালেট চার্জ",
      walletFeeLabel: "ওয়ালেট ফি / রাইড (₹)",
      dailyPassPriceLabel: "ডেইলি পাস (₹)",
      weeklyPassPriceLabel: "সাপ্তাহিক পাস (₹)",
      adminPinLabel: "অ্যাডমিন PIN",
      saveSettingsBtn: "ভাড়া ও পাস সেটিংস সেভ করুন",
      firebaseSetupTitle: "Firebase রিয়েল-টাইম ক্লাউড সিঙ্ক",
      firebaseSetupHint: "সব ফোনে ziptoto_rides, ziptoto_drivers এবং ziptoto_recharges লাইভ সিঙ্ক করতে Firebase Web Config JSON পেস্ট করুন।",
      connectFirebaseBtn: "সেভ ও Firebase কানেক্ট",
      disconnectFirebaseBtn: "অফলাইন মোড চালু করুন",
      resetDemoBtn: "ডেমো ডেটা রিসেট",
      qrModalTitle: "প্রিন্টেবল টোটো QR স্টিকার",
      saveStickerPngBtn: "PNG স্টিকার ডাউনলোড করুন",
      onlineCount: "{n} জন অনলাইন",
      goOnline: "অনলাইন হোন",
      goOffline: "অনলাইন (বিরতি দিতে ট্যাপ)",
      statusPending: "ড্রাইভার খোঁজা হচ্ছে",
      statusAccepted: "ড্রাইভার আসছেন",
      statusInProgress: "রাইড চলছে",
      statusCompleted: "সম্পন্ন",
      statusCancelled: "বাতিল",
      statusApproved: "অ্যাপ্রুভড",
      statusPendingApproval: "অ্যাপ্রুভাল বাকি",
      statusRejected: "বাতিলকৃত",
      trialDaysLeft: "ফ্রি ট্রায়াল: {d} দিন বাকি",
      passDaysLeft: "0% কমিশন পাস চালু ({d} দিন বাকি)",
      passExpired: "ট্রায়াল/পাস শেষ — রাইড নিতে রিচার্জ করুন",
      walletModeActive: "ওয়ালেট মোড: ₹{bal} (₹{fee}/রাইড)",
      trialBadgeText: "₹0 ট্রায়াল",
      passBadgeText: "0% পাস",
      expiredBadgeText: "রিচার্জ প্রয়োজন",
      acceptRideBtn: "রাইড অ্যাক্সেপ্ট করুন",
      approveBtn: "অ্যাপ্রুভ",
      rejectBtn: "রিজেক্ট",
      noRidesYet: "এখনো কোনো রাইড নেই।",
      noRequestsOnline: "এই মুহূর্তে কোনো নতুন রাইড রিকোয়েস্ট নেই।",
      goOnlineToSee: "নতুন রাইড রিকোয়েস্ট দেখতে অনলাইন হোন।",
      noRechargesYet: "এখনো কোনো UTR রিচার্জ নেই।",
      equationTemplate: "রাইড ভাড়া: ₹{ride} + বাড়ি পিকআপ চার্জ: ₹{pickup}{night} = মোট: ₹{total}",
      nightPartTemplate: " + নাইট: ₹{night}",
      qrStickerHeadline: "বাড়ি থেকে টোটো ডাকতে স্ক্যান করুন — ZipToto",
      qrStickerSub: "অ্যাপ ডাউনলোড ছাড়াই • বাড়ি থেকে পিকআপ • সঠিক ভাড়া",
      qrStickerFooter: "ফোন ক্যামেরা / Google Lens / Paytm / GPay দিয়ে স্ক্যান করুন",
      toastRideBooked: "রাইড বুক হয়েছে! পিকআপে ড্রাইভারকে OTP {otp} বলুন।",
      toastRideAccepted: "রাইড অ্যাক্সেপ্ট হয়েছে! পিকআপে গিয়ে OTP যাচাই করুন।",
      toastOtpWrong: "ভুল OTP! যাত্রীর কাছ থেকে 4-সংখ্যার OTP জেনে নিন।",
      toastRideStarted: "OTP যাচাই সফল! রাইড শুরু হয়েছে।",
      toastRideCompleted: "রাইড সম্পন্ন! ₹{fare} ({pay}) সংগ্রহ করুন।",
      toastRideCancelled: "রাইড বাতিল করা হয়েছে।",
      toastSettingsSaved: "ভাড়া ও পাস সেটিংস সেভ হয়েছে!",
      toastDriverRegistered: "30 দিনের ফ্রি ট্রায়ালসহ রেজিস্ট্রেশন সম্পন্ন! অ্যাডমিন প্যানেল থেকে অ্যাপ্রুভ করুন।",
      toastUtrSubmitted: "UTR জমা হয়েছে! অ্যাডমিন শীঘ্রই অ্যাপ্রুভ করবেন।",
      toastUtrApproved: "UTR অ্যাপ্রুভ হয়েছে এবং পাস/ওয়ালেট চালু হয়েছে!",
      toastDriverApproved: "ড্রাইভার অ্যাপ্রুভ হয়েছে!",
      toastCopied: "অ্যাডমিন UPI ID কপি হয়েছে!",
      toastPinWrong: "ভুল অ্যাডমিন PIN।",
      toastNeedApproval: "আপনার ড্রাইভার অ্যাকাউন্ট অ্যাডমিন অ্যাপ্রুভালের অপেক্ষায় আছে।",
      toastNeedPass: "আপনার 30 দিনের ফ্রি ট্রায়াল শেষ। রাইড নিতে ডেইলি/সাপ্তাহিক পাস রিচার্জ করুন।",
      toastNeedWallet: "ওয়ালেট ব্যালেন্স কম। রাইড নিতে UPI দিয়ে রিচার্জ করুন।",
      toastGpsDetected: "GPS লোকেশন আপডেট হয়েছে।",
      toastGpsFailed: "GPS পাওয়া যায়নি। ম্যাপে ট্যাপ করে লোকেশন দিন।",
      toastFillFields: "অনুগ্রহ করে পিকআপ, ড্রপ, আপনার নাম এবং 10 সংখ্যার ফোন নম্বর দিন।",
      toastFirebaseConnected: "Firebase ক্লাউড সিঙ্ক যুক্ত হয়েছে!",
      toastFirebaseError: "সঠিক Firebase JSON কনফিগ দিন।",
      toastOfflineMode: "অফলাইন LocalStorage ডেমো মোডে পরিবর্তন হয়েছে।",
      toastDemoReset: "ডেমো ডেটা রিসেট করা হয়েছে।",
      syncLocal: "লোকাল ডেমো",
      syncCloud: "Firebase লাইভ"
    },
    hi: {
      brandSubtitle: "घर से गंतव्य तक लोकल राइड",
      tabPassenger: "यात्री",
      tabDriver: "ड्राइवर",
      tabAdmin: "एडमिन",
      activeRideTitle: "आपकी एक्टिव राइड",
      rideOtpLabel: "स्टार्ट OTP",
      pickupLabel: "पिकअप लोकेशन",
      dropLabel: "ड्रॉप लोकेशन",
      verifiedDriver: "एडमिन वेरिफाइड",
      callDriver: "ड्राइवर को कॉल करें",
      waitingDriverMsg: "नज़दीकी वेरिफाइड ड्राइवर के राइड स्वीकार करने का इंतज़ार...",
      safetyTitle: "यात्री सुरक्षा और SOS",
      sosCall112: "SOS कॉल 112",
      sosWhatsapp: "WhatsApp लाइव GPS",
      cancelRide: "राइड रद्द करें",
      bookAnotherRide: "नई राइड बुक करें",
      tapSetPickup: "टैप: पिकअप",
      tapSetDrop: "टैप: ड्रॉप",
      detectGps: "GPS उपयोग करें",
      distanceLabel: "दूरी",
      etaLabel: "समय",
      routeSourceLabel: "रूट",
      whereToTitle: "पिकअप और ड्रॉप लोकेशन",
      pickupPlaceholder: "गांव, मोहल्ला, स्टेशन खोजें या मैप पर टैप करें...",
      dropPlaceholder: "बाज़ार, अस्पताल, स्टेशन खोजें या मैप पर टैप करें...",
      searchBtn: "खोजें",
      landmarkLabel: "नज़दीकी लैंडमार्क / मोहल्ला / घर का विवरण",
      landmarkPlaceholder: "जैसे: काली मंदिर के पास, चटर्जी पाड़ा, हरा गेट",
      passengerNameLabel: "आपका नाम",
      passengerNamePlaceholder: "अपना नाम लिखें",
      passengerPhoneLabel: "मोबाइल नंबर",
      phonePlaceholder: "10 अंकों का नंबर",
      chooseVehicleTitle: "वाहन चुनें",
      vTotoReserve: "टोटो रिज़र्व",
      vTotoReserveSub: "पूरा ई-रिक्शा • 1-5 यात्री",
      vTotoShared: "टोटो शेयर सीट",
      vTotoSharedSub: "प्रति सीट • 1-4 सीट",
      vBike: "बाइक",
      vBikeSub: "तेज़ राइड • 1 यात्री",
      vAuto: "ऑटो",
      vAutoSub: "3-व्हीलर • 1-3 यात्री",
      vCar: "कार",
      vCarSub: "परिवार / बाहर जाने हेतु • 1-4 यात्री",
      vtToto: "टोटो / ई-रिक्शा",
      seatQtyLabel: "सीटों की संख्या (1-4)",
      emptyPickupLabel: "ड्राइवर की खाली पिकअप दूरी",
      emptyPickupAutoHint: "नज़दीकी ऑनलाइन ड्राइवर से गणना ({km} km तक फ्री, फिर +₹{rate}/km)",
      fareBreakdownTitle: "पारदर्शी किराया विवरण",
      nightActiveBadge: "नाइट चार्ज लागू",
      rideFareLabel: "राइड किराया",
      homePickupChargeLabel: "होम पिकअप चार्ज",
      nightChargeLabel: "नाइट चार्ज (रात 9 - सुबह 5)",
      totalFareLabel: "कुल किराया",
      paymentMethodLabel: "ड्राइवर को सीधा भुगतान",
      payCash: "कैश",
      payUpi: "UPI",
      confirmBookingBtn: "अभी राइड बुक करें",
      recentRidesTitle: "हाल की राइड्स",
      driverProfileTitle: "ड्राइवर (कैप्टन) अकाउंट",
      newDriverBtn: "+ नया ड्राइवर",
      selectDriverLabel: "एक्टिव ड्राइवर प्रोफ़ाइल चुनें",
      registerDriverTitle: "नया ड्राइवर रजिस्टर करें (30 दिन फ्री ट्रायल)",
      driverNameLabel: "ड्राइवर का पूरा नाम",
      driverNamePlaceholder: "जैसे: शुभजीत दास",
      driverPhoneLabel: "मोबाइल नंबर",
      vehicleTypeLabel: "वाहन का प्रकार",
      vehicleNoLabel: "वाहन नंबर",
      submitDriverRegBtn: "रजिस्टर करें और 30 दिन फ्री ट्रायल शुरू करें",
      passZeroCommission: "0% कमीशन • हर किराये का 100% आपका",
      driverEarningsLabel: "कुल कमाई",
      driverRidesCountLabel: "पूर्ण राइड्स",
      driverWalletLabel: "वॉलेट",
      updateDriverGps: "मेरा GPS अपडेट करें",
      downloadQrStickerBtn: "टोटो QR स्टिकर डाउनलोड (PNG)",
      driverCurrentRideTitle: "वर्तमान एक्टिव राइड",
      callPassenger: "यात्री को कॉल करें",
      openMapsPickup: "पिकअप Google Maps में खोलें",
      openMapsDrop: "ड्रॉप Google Maps में खोलें",
      enterOtpLabel: "यात्री का 4-अंक का स्टार्ट OTP दर्ज करें",
      startRideBtn: "OTP सत्यापित करें और राइड शुरू करें",
      completeRideBtn: "राइड पूरी करें और किराया लें",
      incomingRequestsTitle: "नई राइड रिक्वेस्ट",
      rechargePassTitle: "डेली / वीकली पास या वॉलेट रिचार्ज",
      rechargeSubtitle: "एडमिन UPI ID पर भुगतान करें और 12-अंक का UTR नंबर सबमिट करें।",
      adminUpiLabel: "एडमिन UPI ID",
      copyBtn: "कॉपी",
      openUpiAppBtn: "UPI से पे करें",
      selectPlanLabel: "प्लान चुनें",
      utrLabel: "UTR / ट्रांजैक्शन ID",
      utrPlaceholder: "जैसे: 434219876543",
      submitUtrBtn: "अप्रूवल के लिए UTR सबमिट करें",
      adminLockTitle: "एडमिन पैनल लॉक है",
      adminLockHint: "किराया, ड्राइवर, UTR और Firebase मैनेज करने के लिए PIN दर्ज करें (डिफ़ॉल्ट: 1234)।",
      unlockBtn: "अनलॉक करें",
      adminDashboardTitle: "ZipToto एडमिन कंट्रोल",
      adminDashboardSub: "किराया, ड्राइवर, UTR अप्रूवल और क्लाउड सिंक",
      lockBtn: "लॉक",
      kpiTotalRides: "कुल राइड्स",
      kpiActiveRides: "एक्टिव",
      kpiDrivers: "ड्राइवर",
      kpiPendingUtr: "पेंडिंग UTR",
      adminTabRides: "राइड्स",
      adminTabDrivers: "ड्राइवर",
      adminTabRecharges: "UTR अप्रूवल",
      adminTabFares: "किराया और पास",
      adminTabFirebase: "Firebase सिंक",
      allRidesTitle: "सभी राइड्स",
      manageDriversTitle: "ड्राइवर प्रबंधन",
      manageRechargesTitle: "UPI पास और वॉलेट UTR रिचार्ज",
      fareSettingsTitle: "डोर-टू-डोर किराया और पिकअप चार्ज इंजन",
      otherVehiclesHeading: "बाइक, ऑटो और कार किराया",
      pickupAndNightHeading: "खाली पिकअप चार्ज और नाइट चार्ज",
      pickupFreeKmLabel: "फ्री पिकअप दूरी (km)",
      pickupRateLabel: "अतिरिक्त पिकअप चार्ज (₹/km)",
      nightToggleLabel: "नाइट चार्ज (रात 9 - सुबह 5)",
      enabledOpt: "चालू",
      disabledOpt: "बंद",
      nightAmountLabel: "नाइट चार्ज (₹)",
      driverPassSettingsHeading: "ड्राइवर पास, वॉलेट और एडमिन UPI",
      billingModeLabel: "ड्राइवर बिलिंग मोड",
      modePass: "0% कमीशन पास (डेली/वीकली)",
      modeWallet: "प्रति राइड ड्राइवर वॉलेट",
      walletFeeLabel: "वॉलेट शुल्क / राइड (₹)",
      dailyPassPriceLabel: "डेली पास (₹)",
      weeklyPassPriceLabel: "वीकली पास (₹)",
      adminPinLabel: "एडमिन PIN",
      saveSettingsBtn: "किराया और पास सेटिंग्स सेव करें",
      firebaseSetupTitle: "Firebase रीयल-टाइम क्लाउड सिंक",
      firebaseSetupHint: "सभी फ़ोन पर ziptoto_rides, ziptoto_drivers और ziptoto_recharges लाइव सिंक करने के लिए Firebase Web Config JSON पेस्ट करें।",
      connectFirebaseBtn: "सेव और Firebase कनेक्ट",
      disconnectFirebaseBtn: "ऑफ़लाइन मोड उपयोग करें",
      resetDemoBtn: "डेमो डेटा रीसेट",
      qrModalTitle: "प्रिंटेबल टोटो QR स्टिकर",
      saveStickerPngBtn: "PNG स्टिकर डाउनलोड करें",
      onlineCount: "{n} ऑनलाइन",
      goOnline: "ऑनलाइन हों",
      goOffline: "ऑनलाइन (रोकने हेतु टैप)",
      statusPending: "ड्राइवर खोज रहे हैं",
      statusAccepted: "ड्राइवर आ रहे हैं",
      statusInProgress: "राइड चल रही है",
      statusCompleted: "पूर्ण",
      statusCancelled: "रद्द",
      statusApproved: "अप्रूव्ड",
      statusPendingApproval: "अप्रूवल बाकी",
      statusRejected: "अस्वीकृत",
      trialDaysLeft: "फ्री ट्रायल: {d} दिन शेष",
      passDaysLeft: "0% कमीशन पास एक्टिव ({d} दिन शेष)",
      passExpired: "ट्रायल/पास समाप्त — राइड लेने हेतु रिचार्ज करें",
      walletModeActive: "वॉलेट मोड: ₹{bal} (₹{fee}/राइड)",
      trialBadgeText: "₹0 ट्रायल",
      passBadgeText: "0% पास",
      expiredBadgeText: "रिचार्ज आवश्यक",
      acceptRideBtn: "राइड स्वीकार करें",
      approveBtn: "अप्रूव",
      rejectBtn: "रिजेक्ट",
      noRidesYet: "अभी तक कोई राइड नहीं मिली।",
      noRequestsOnline: "अभी कोई नई राइड रिक्वेस्ट नहीं है।",
      goOnlineToSee: "नई राइड रिक्वेस्ट देखने के लिए ऑनलाइन हों।",
      noRechargesYet: "अभी तक कोई UTR रिचार्ज नहीं है।",
      equationTemplate: "राइड किराया: ₹{ride} + होम पिकअप चार्ज: ₹{pickup}{night} = कुल: ₹{total}",
      nightPartTemplate: " + नाइट: ₹{night}",
      qrStickerHeadline: "घर से टोटो बुक करने के लिए स्कैन करें — ZipToto",
      qrStickerSub: "बिना ऐप डाउनलोड • घर से पिकअप • पारदर्शी किराया",
      qrStickerFooter: "फ़ोन कैमरा / Google Lens / Paytm / GPay से स्कैन करें",
      toastRideBooked: "राइड बुक हो गई! पिकअप पर ड्राइवर को OTP {otp} बताएं।",
      toastRideAccepted: "राइड स्वीकार हुई! पिकअप पर जाएं और OTP सत्यापित करें।",
      toastOtpWrong: "गलत OTP! यात्री से 4-अंक का स्टार्ट OTP पूछें।",
      toastRideStarted: "OTP सत्यापित! राइड शुरू हो गई।",
      toastRideCompleted: "राइड पूरी हुई! ₹{fare} ({pay}) प्राप्त करें।",
      toastRideCancelled: "राइड रद्द कर दी गई।",
      toastSettingsSaved: "किराया और पास सेटिंग्स सेव हो गईं!",
      toastDriverRegistered: "30-दिन फ्री ट्रायल के साथ रजिस्ट्रेशन पूरा! एडमिन पैनल में अप्रूव करें।",
      toastUtrSubmitted: "UTR सबमिट हुआ! एडमिन जल्द ही आपका पास/वॉलेट अप्रूव करेंगे।",
      toastUtrApproved: "UTR अप्रूव हुआ और पास/वॉलेट एक्टिवेट हो गया!",
      toastDriverApproved: "ड्राइवर अप्रूव हो गया!",
      toastCopied: "एडमिन UPI ID कॉपी हो गई!",
      toastPinWrong: "गलत एडमिन PIN।",
      toastNeedApproval: "आपका ड्राइवर अकाउंट एडमिन अप्रूवल के लिए लंबित है।",
      toastNeedPass: "आपका 30-दिन फ्री ट्रायल समाप्त हो गया। डेली/वीकली पास रिचार्ज करें।",
      toastNeedWallet: "वॉलेट बैलेंस कम है। राइड लेने के लिए UPI से रिचार्ज करें।",
      toastGpsDetected: "GPS लोकेशन अपडेट हो गई।",
      toastGpsFailed: "GPS नहीं मिला। मैप पर टैप करके लोकेशन चुनें।",
      toastFillFields: "कृपया पिकअप, ड्रॉप, अपना नाम और 10 अंकों का फोन नंबर दर्ज करें।",
      toastFirebaseConnected: "Firebase क्लाउड सिंक जुड़ गया!",
      toastFirebaseError: "अमान्य Firebase JSON कॉन्फ़िग।",
      toastOfflineMode: "ऑफ़लाइन LocalStorage डेमो मोड चालू हुआ।",
      toastDemoReset: "डेमो डेटा रीसेट हो गया।",
      syncLocal: "लोकल डेमो",
      syncCloud: "Firebase लाइव"
    }
  };

  // ===================== 2. DEFAULT CONFIG & SEED DATA =====================
  const STORAGE_KEYS = {
    LANG: "ziptoto_lang_v1",
    CONFIG: "ziptoto_config_v1",
    DRIVERS: "ziptoto_drivers_v1",
    RIDES: "ziptoto_rides_v1",
    RECHARGES: "ziptoto_recharges_v1",
    PASSENGER: "ziptoto_passenger_v1",
    ACTIVE_DRIVER: "ziptoto_active_driver_v1",
    FIREBASE_CFG: "ziptoto_firebase_cfg_v1"
  };

  const DEFAULT_CENTER = { lat: 23.2324, lng: 87.8615 }; // Bardhaman / West Bengal town center

  function getDefaultConfig() {
    return {
      fares: {
        toto_reserve: { base: 30, baseKm: 2, mid: 45, midKm: 4, perKm: 10 },
        toto_shared: { base: 15, baseKm: 3, mid: 20, midKm: 5, perKm: 4 },
        bike: { base: 15, baseKm: 3, perKm: 4 },
        auto: { base: 40, baseKm: 3, perKm: 10 },
        car: { base: 80, baseKm: 4, perKm: 14 }
      },
      pickupFreeKm: 1,
      pickupPerKm: 5,
      nightChargeEnabled: true,
      nightChargeAmount: 10,
      billingMode: "pass", // "pass" | "wallet"
      walletPerRideFee: 3,
      dailyPassPrice: 10,
      weeklyPassPrice: 60,
      adminUpiId: "ziptoto@upi",
      adminPin: "1234"
    };
  }

  function daysFromNowMs(days) {
    return Date.now() + days * 24 * 60 * 60 * 1000;
  }

  function getSeedDrivers() {
    return [
      {
        id: "drv_1",
        name: "Ramesh Mondal",
        phone: "9830011223",
        vehicleType: "toto",
        vehicleNo: "WB-42-TT-2041",
        approved: true,
        online: true,
        lat: 23.2368,
        lng: 87.8645,
        trialEndAt: daysFromNowMs(28),
        passExpiryAt: 0,
        walletBalance: 50,
        earnings: 420,
        completedRides: 9,
        createdAt: Date.now() - 2 * 86400000
      },
      {
        id: "drv_2",
        name: "Suman Ghosh",
        phone: "9830099887",
        vehicleType: "auto",
        vehicleNo: "WB-42-AU-8812",
        approved: true,
        online: false,
        lat: 23.2260,
        lng: 87.8520,
        trialEndAt: Date.now() - 86400000, // Trial expired to demo Pass/UTR flow
        passExpiryAt: 0,
        walletBalance: 0,
        earnings: 1280,
        completedRides: 24,
        createdAt: Date.now() - 32 * 86400000
      }
    ];
  }

  // ===================== 3. APPLICATION STATE =====================
  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || "en",
    role: "passenger",
    adminUnlocked: false,
    adminTab: "rides",
    config: loadJSON(STORAGE_KEYS.CONFIG, getDefaultConfig()),
    drivers: loadJSON(STORAGE_KEYS.DRIVERS, null) || getSeedDrivers(),
    rides: loadJSON(STORAGE_KEYS.RIDES, []),
    recharges: loadJSON(STORAGE_KEYS.RECHARGES, []),
    activeDriverId: localStorage.getItem(STORAGE_KEYS.ACTIVE_DRIVER) || "drv_1",
    passenger: loadJSON(STORAGE_KEYS.PASSENGER, { name: "", phone: "" }),
    booking: {
      pickup: { lat: 23.2324, lng: 87.8615, label: "Curzon Gate, Station Road" },
      drop: { lat: 23.2495, lng: 87.8780, label: "Town Hospital & Main Bazaar" },
      distanceKm: 2.8,
      etaMin: 11,
      routeSource: "Haversine",
      vehicle: "toto_reserve",
      seats: 1,
      paymentMethod: "cash",
      emptyPickupKm: 0.6,
      manualPickupKm: false
    },
    mapMode: "pickup", // "pickup" | "drop"
    map: null,
    pickupMarker: null,
    dropMarker: null,
    routeLayer: null,
    firebase: {
      connected: false,
      db: null,
      unsubs: []
    },
    qrContext: {
      driverName: "",
      vehicleNo: ""
    }
  };

  // Ensure initial drivers persisted
  if (!localStorage.getItem(STORAGE_KEYS.DRIVERS)) {
    saveJSON(STORAGE_KEYS.DRIVERS, state.drivers);
  }
  if (!localStorage.getItem(STORAGE_KEYS.CONFIG)) {
    saveJSON(STORAGE_KEYS.CONFIG, state.config);
  }

  // ===================== 4. UTILITY HELPERS =====================
  function $(id) {
    return document.getElementById(id);
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.en;
    let str = dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return str;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.add("hidden");
    }, 3200);
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function isNightTimeNow() {
    const hour = new Date().getHours();
    return hour >= 21 || hour < 5;
  }

  function generateOtp() {
    return String(Math.floor(1000 + Math.random() * 9000));
  }

  function generateId(prefix) {
    return prefix + "_" + Date.now() + "_" + Math.floor(100 + Math.random() * 900);
  }

  function getVehicleLabel(vKey) {
    const map = {
      toto_reserve: "vTotoReserve",
      toto_shared: "vTotoShared",
      bike: "vBike",
      auto: "vAuto",
      car: "vCar",
      toto: "vtToto"
    };
    return t(map[vKey] || "vTotoReserve");
  }

  function getStatusLabel(status) {
    const map = {
      pending: "statusPending",
      accepted: "statusAccepted",
      in_progress: "statusInProgress",
      completed: "statusCompleted",
      cancelled: "statusCancelled",
      approved: "statusApproved",
      rejected: "statusRejected"
    };
    return t(map[status] || "statusPending");
  }

  // ===================== 5. EXACT FARE & EMPTY PICKUP ENGINE =====================
  function computeVehicleRideFare(vehicleKey, distanceKm, seats) {
    const f = state.config.fares;
    const d = Math.max(0, Number(distanceKm) || 0);
    const qty = Math.min(4, Math.max(1, Number(seats) || 1));

    if (vehicleKey === "toto_reserve") {
      const c = f.toto_reserve;
      if (d <= c.baseKm) return Math.round(c.base);
      if (d <= c.midKm) return Math.round(c.mid);
      return Math.round(c.mid + (d - c.midKm) * c.perKm);
    }

    if (vehicleKey === "toto_shared") {
      const c = f.toto_shared;
      let perSeat = c.base;
      if (d > c.baseKm && d <= c.midKm) {
        perSeat = c.mid;
      } else if (d > c.midKm) {
        perSeat = c.mid + (d - c.midKm) * c.perKm;
      }
      return Math.round(perSeat) * qty;
    }

    const c = f[vehicleKey] || f.bike;
    if (d <= c.baseKm) return Math.round(c.base);
    return Math.round(c.base + (d - c.baseKm) * c.perKm);
  }

  function computeEmptyPickupCharge(emptyPickupKm) {
    const d = Math.max(0, Number(emptyPickupKm) || 0);
    const freeKm = Math.max(0, Number(state.config.pickupFreeKm) || 0);
    const rate = Math.max(0, Number(state.config.pickupPerKm) || 0);
    if (d <= freeKm) return 0;
    return Math.round((d - freeKm) * rate);
  }

  function computeFullFareBreakdown(vehicleKey, distanceKm, seats, emptyPickupKm) {
    const rideFare = computeVehicleRideFare(vehicleKey, distanceKm, seats);
    const pickupCharge = computeEmptyPickupCharge(emptyPickupKm);
    const nightActive = Boolean(state.config.nightChargeEnabled && isNightTimeNow());
    const nightCharge = nightActive ? Math.round(Number(state.config.nightChargeAmount) || 0) : 0;
    const totalFare = rideFare + pickupCharge + nightCharge;
    return {
      rideFare,
      pickupCharge,
      nightActive,
      nightCharge,
      totalFare
    };
  }

  function estimateNearestOnlineDriverKm() {
    const p = state.booking.pickup;
    const onlineDrivers = state.drivers.filter(function (d) {
      return d.approved && d.online && typeof d.lat === "number" && typeof d.lng === "number";
    });
    if (!onlineDrivers.length) return 1.5;
    let minKm = Infinity;
    onlineDrivers.forEach(function (d) {
      const km = haversineKm(d.lat, d.lng, p.lat, p.lng) * 1.2;
      if (km < minKm) minKm = km;
    });
    return Math.min(8, Math.max(0, Math.round(minKm * 10) / 10));
  }

  // ===================== 6. DRIVER TRIAL / PASS / WALLET LOGIC =====================
  function getDriverAccessState(driver) {
    const now = Date.now();
    const trialDays = Math.ceil(((driver.trialEndAt || 0) - now) / 86400000);
    if (trialDays > 0) {
      return {
        canAccept: true,
        kind: "trial",
        daysLeft: trialDays,
        headline: t("trialDaysLeft", { d: trialDays }),
        badge: t("trialBadgeText")
      };
    }

    if (state.config.billingMode === "wallet") {
      const fee = Number(state.config.walletPerRideFee) || 0;
      const bal = Number(driver.walletBalance) || 0;
      return {
        canAccept: bal >= fee,
        kind: "wallet",
        daysLeft: 0,
        headline: t("walletModeActive", { bal: bal, fee: fee }),
        badge: bal >= fee ? "₹" + bal : t("expiredBadgeText")
      };
    }

    const passDays = Math.ceil(((driver.passExpiryAt || 0) - now) / 86400000);
    if (passDays > 0) {
      return {
        canAccept: true,
        kind: "pass",
        daysLeft: passDays,
        headline: t("passDaysLeft", { d: passDays }),
        badge: t("passBadgeText")
      };
    }

    return {
      canAccept: false,
      kind: "expired",
      daysLeft: 0,
      headline: t("passExpired"),
      badge: t("expiredBadgeText")
    };
  }

  // ===================== 7. PERSISTENCE & FIREBASE REAL-TIME SYNC =====================
  function persistAllLocal() {
    saveJSON(STORAGE_KEYS.CONFIG, state.config);
    saveJSON(STORAGE_KEYS.DRIVERS, state.drivers);
    saveJSON(STORAGE_KEYS.RIDES, state.rides);
    saveJSON(STORAGE_KEYS.RECHARGES, state.recharges);
    saveJSON(STORAGE_KEYS.PASSENGER, state.passenger);
    localStorage.setItem(STORAGE_KEYS.ACTIVE_DRIVER, state.activeDriverId);
  }

  function syncDocToCloud(collectionName, docId, data) {
    if (!state.firebase.connected || !state.firebase.db) return;
    try {
      state.firebase.db.collection(collectionName).doc(String(docId)).set(data, { merge: true });
    } catch (_) {
      // Fallback remains safely in localStorage
    }
  }

  function deleteDocFromCloud(collectionName, docId) {
    if (!state.firebase.connected || !state.firebase.db) return;
    try {
      state.firebase.db.collection(collectionName).doc(String(docId)).delete();
    } catch (_) {}
  }

  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      const existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === "true") {
          resolve();
          return;
        }
        existing.addEventListener("load", resolve);
        existing.addEventListener("error", reject);
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = function () {
        s.dataset.loaded = "true";
        resolve();
      };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function detachFirebaseListeners() {
    state.firebase.unsubs.forEach(function (fn) {
      try {
        fn();
      } catch (_) {}
    });
    state.firebase.unsubs = [];
    state.firebase.connected = false;
    state.firebase.db = null;
    updateSyncStatusUI();
  }

  async function initFirebaseFromConfig(cfgObj, silent) {
    detachFirebaseListeners();
    if (!cfgObj || !cfgObj.apiKey || !cfgObj.projectId) {
      updateSyncStatusUI();
      return false;
    }
    try {
      await loadScriptOnce("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
      await loadScriptOnce("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js");
      if (!window.firebase) throw new Error("Firebase SDK unavailable");

      let app;
      if (window.firebase.apps && window.firebase.apps.length) {
        app = window.firebase.apps[0];
      } else {
        app = window.firebase.initializeApp(cfgObj);
      }

      const db = app.firestore();
      state.firebase.db = db;
      state.firebase.connected = true;
      updateSyncStatusUI();

      // Subscribe to ziptoto_rides, ziptoto_drivers, ziptoto_recharges, ziptoto_config
      const uRides = db.collection("ziptoto_rides").onSnapshot(function (snap) {
        const list = [];
        snap.forEach(function (doc) {
          list.push(doc.data());
        });
        list.sort(function (a, b) {
          return (b.createdAt || 0) - (a.createdAt || 0);
        });
        state.rides = list;
        saveJSON(STORAGE_KEYS.RIDES, state.rides);
        renderAll();
      });

      const uDrivers = db.collection("ziptoto_drivers").onSnapshot(function (snap) {
        if (snap.empty) {
          state.drivers.forEach(function (d) {
            syncDocToCloud("ziptoto_drivers", d.id, d);
          });
          return;
        }
        const list = [];
        snap.forEach(function (doc) {
          list.push(doc.data());
        });
        state.drivers = list;
        saveJSON(STORAGE_KEYS.DRIVERS, state.drivers);
        renderAll();
      });

      const uRecharges = db.collection("ziptoto_recharges").onSnapshot(function (snap) {
        const list = [];
        snap.forEach(function (doc) {
          list.push(doc.data());
        });
        list.sort(function (a, b) {
          return (b.createdAt || 0) - (a.createdAt || 0);
        });
        state.recharges = list;
        saveJSON(STORAGE_KEYS.RECHARGES, state.recharges);
        renderAll();
      });

      const uConfig = db.collection("ziptoto_config").doc("main").onSnapshot(function (doc) {
        if (doc.exists) {
          state.config = Object.assign(getDefaultConfig(), doc.data());
          saveJSON(STORAGE_KEYS.CONFIG, state.config);
          renderAll();
        } else {
          syncDocToCloud("ziptoto_config", "main", state.config);
        }
      });

      state.firebase.unsubs = [uRides, uDrivers, uRecharges, uConfig];
      if (!silent) showToast(t("toastFirebaseConnected"));
      return true;
    } catch (_) {
      state.firebase.connected = false;
      updateSyncStatusUI();
      if (!silent) showToast(t("toastFirebaseError"));
      return false;
    }
  }

  function updateSyncStatusUI() {
    const badge = $("syncStatusBadge");
    const msg = $("firebaseStatusMsg");
    if (badge) {
      badge.textContent = state.firebase.connected ? t("syncCloud") : t("syncLocal");
      badge.classList.toggle("online", state.firebase.connected);
      badge.classList.toggle("offline", !state.firebase.connected);
    }
    if (msg) {
      msg.textContent = state.firebase.connected
        ? "Mode: Firebase Firestore Live Sync (ziptoto_rides, ziptoto_drivers, ziptoto_recharges)"
        : "Mode: LocalStorage Offline Demo (Cross-Tab Sync Enabled)";
    }
  }

  // Cross-tab sync in offline mode
  window.addEventListener("storage", function (e) {
    if (state.firebase.connected) return;
    if (e.key === STORAGE_KEYS.RIDES) {
      state.rides = loadJSON(STORAGE_KEYS.RIDES, []);
      renderAll();
    } else if (e.key === STORAGE_KEYS.DRIVERS) {
      state.drivers = loadJSON(STORAGE_KEYS.DRIVERS, getSeedDrivers());
      renderAll();
    } else if (e.key === STORAGE_KEYS.RECHARGES) {
      state.recharges = loadJSON(STORAGE_KEYS.RECHARGES, []);
      renderAll();
    } else if (e.key === STORAGE_KEYS.CONFIG) {
      state.config = loadJSON(STORAGE_KEYS.CONFIG, getDefaultConfig());
      renderAll();
    }
  });

  // ===================== 8. LEAFLET MAP + NOMINATIM + OSRM ROUTING =====================
  function initMap() {
    if (typeof window.L === "undefined") {
      updateRouteMetricsUI();
      return;
    }
    const mapEl = $("rideMap");
    if (!mapEl) return;

    state.map = window.L.map("rideMap", {
      center: [DEFAULT_CENTER.lat, DEFAULT_CENTER.lng],
      zoom: 14,
      zoomControl: true
    });

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap"
    }).addTo(state.map);

    const pickupIcon = window.L.divIcon({
      className: "zt-pin",
      html: '<div style="width:16px;height:16px;border-radius:50%;background:#059669;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    const dropIcon = window.L.divIcon({
      className: "zt-pin",
      html: '<div style="width:16px;height:16px;border-radius:4px;background:#18181B;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    state.pickupMarker = window.L.marker(
      [state.booking.pickup.lat, state.booking.pickup.lng],
      { icon: pickupIcon, draggable: true }
    ).addTo(state.map);

    state.dropMarker = window.L.marker(
      [state.booking.drop.lat, state.booking.drop.lng],
      { icon: dropIcon, draggable: true }
    ).addTo(state.map);

    state.pickupMarker.on("dragend", function (ev) {
      const pos = ev.target.getLatLng();
      setLocationPoint("pickup", pos.lat, pos.lng, null);
      reverseGeocode(pos.lat, pos.lng, "pickup");
    });

    state.dropMarker.on("dragend", function (ev) {
      const pos = ev.target.getLatLng();
      setLocationPoint("drop", pos.lat, pos.lng, null);
      reverseGeocode(pos.lat, pos.lng, "drop");
    });

    state.map.on("click", function (ev) {
      const mode = state.mapMode;
      setLocationPoint(mode, ev.latlng.lat, ev.latlng.lng, null);
      reverseGeocode(ev.latlng.lat, ev.latlng.lng, mode);
    });

    calculateRoadRoute();
  }

  function setLocationPoint(type, lat, lng, label) {
    const cleanLat = Number(lat.toFixed(5));
    const cleanLng = Number(lng.toFixed(5));
    state.booking[type].lat = cleanLat;
    state.booking[type].lng = cleanLng;
    state.booking[type].label = label || cleanLat + ", " + cleanLng;

    if (type === "pickup") {
      $("pickupInput").value = state.booking.pickup.label;
      if (state.pickupMarker) state.pickupMarker.setLatLng([cleanLat, cleanLng]);
      if (!state.booking.manualPickupKm) {
        state.booking.emptyPickupKm = estimateNearestOnlineDriverKm();
        $("emptyPickupSlider").value = state.booking.emptyPickupKm;
      }
    } else {
      $("dropInput").value = state.booking.drop.label;
      if (state.dropMarker) state.dropMarker.setLatLng([cleanLat, cleanLng]);
    }
    calculateRoadRoute();
  }

  async function reverseGeocode(lat, lng, type) {
    try {
      const url =
        "https://nominatim.openstreetmap.org/reverse?format=json&lat=" +
        encodeURIComponent(lat) +
        "&lon=" +
        encodeURIComponent(lng);
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.display_name) {
        const shortName = data.display_name.split(",").slice(0, 3).join(", ");
        state.booking[type].label = shortName;
        if (type === "pickup") $("pickupInput").value = shortName;
        else $("dropInput").value = shortName;
      }
    } catch (_) {
      // Keep coordinate label cleanly offline
    }
  }

  async function searchNominatim(query, type) {
    const listEl = type === "pickup" ? $("pickupSuggestions") : $("dropSuggestions");
    const q = (query || "").trim();
    if (q.length < 2) {
      listEl.classList.add("hidden");
      return;
    }
    try {
      const url =
        "https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&limit=5&q=" +
        encodeURIComponent(q);
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("Nominatim error");
      const items = await res.json();
      if (!items.length) {
        listEl.innerHTML = '<div class="suggestion-item">No places found. Try tapping on the map.</div>';
        listEl.classList.remove("hidden");
        return;
      }
      listEl.innerHTML = "";
      items.forEach(function (item) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "suggestion-item";
        btn.textContent = item.display_name;
        btn.addEventListener("click", function () {
          const shortName = item.display_name.split(",").slice(0, 3).join(", ");
          setLocationPoint(type, parseFloat(item.lat), parseFloat(item.lon), shortName);
          if (state.map) state.map.setView([parseFloat(item.lat), parseFloat(item.lon)], 15);
          listEl.classList.add("hidden");
        });
        listEl.appendChild(btn);
      });
      listEl.classList.remove("hidden");
    } catch (_) {
      listEl.classList.add("hidden");
    }
  }

  async function calculateRoadRoute() {
    const p = state.booking.pickup;
    const d = state.booking.drop;

    // Immediate Haversine baseline
    const straightKm = haversineKm(p.lat, p.lng, d.lat, d.lng);
    let distKm = Math.max(0.5, Math.round(straightKm * 1.25 * 10) / 10);
    let etaMin = Math.max(3, Math.round((distKm / 18) * 60));
    let routeCoords = [
      [p.lat, p.lng],
      [d.lat, d.lng]
    ];
    let source = "Haversine";

    try {
      const url =
        "https://router.project-osrm.org/route/v1/driving/" +
        p.lng +
        "," +
        p.lat +
        ";" +
        d.lng +
        "," +
        d.lat +
        "?overview=full&geometries=geojson";
      const controller = new AbortController();
      const timeoutId = setTimeout(function () {
        controller.abort();
      }, 4500);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        if (data.routes && data.routes.length) {
          const r = data.routes[0];
          distKm = Math.max(0.2, Math.round((r.distance / 1000) * 10) / 10);
          etaMin = Math.max(2, Math.round(r.duration / 60));
          routeCoords = r.geometry.coordinates.map(function (c) {
            return [c[1], c[0]];
          });
          source = "OSRM";
        }
      }
    } catch (_) {
      // Smooth automatic Haversine fallback
    }

    state.booking.distanceKm = distKm;
    state.booking.etaMin = etaMin;
    state.booking.routeSource = source;

    if (state.map && typeof window.L !== "undefined") {
      if (state.routeLayer) state.map.removeLayer(state.routeLayer);
      state.routeLayer = window.L.polyline(routeCoords, {
        color: "#059669",
        weight: 4,
        opacity: 0.9
      }).addTo(state.map);
      try {
        state.map.fitBounds(state.routeLayer.getBounds(), { padding: [28, 28] });
      } catch (_) {}
    }

    updateRouteMetricsUI();
    renderFareEngine();
  }

  function updateRouteMetricsUI() {
    $("routeDistanceText").textContent = state.booking.distanceKm.toFixed(1) + " km";
    $("routeEtaText").textContent = state.booking.etaMin + " min";
    $("routeSourceText").textContent = state.booking.routeSource;
  }

  function detectUserGps(onSuccess) {
    if (!navigator.geolocation) {
      showToast(t("toastGpsFailed"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        onSuccess(pos.coords.latitude, pos.coords.longitude);
        showToast(t("toastGpsDetected"));
      },
      function () {
        showToast(t("toastGpsFailed"));
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  // ===================== 9. RENDERING FUNCTIONS =====================
  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    updateRechargePlanLabels();
  }

  function updateRechargePlanLabels() {
    const sel = $("rechargePlanSelect");
    if (!sel) return;
    const dp = state.config.dailyPassPrice;
    const wp = state.config.weeklyPassPrice;
    sel.options[0].textContent = "Daily Pass (₹" + dp + " / 1 Day)";
    sel.options[1].textContent = "Weekly Pass (₹" + wp + " / 7 Days)";
    sel.options[2].textContent = "Wallet Top-up (₹50)";
    sel.options[3].textContent = "Wallet Top-up (₹100)";
  }

  function renderFareEngine() {
    const d = state.booking.distanceKm;
    const seats = state.booking.seats;
    const emptyKm = state.booking.emptyPickupKm;

    // Update vehicle cards preview prices (ride fare only so comparison is crystal clear)
    $("priceTotoReserve").textContent = "₹" + computeVehicleRideFare("toto_reserve", d, 1);
    $("priceTotoShared").textContent = "₹" + computeVehicleRideFare("toto_shared", d, seats);
    $("priceBike").textContent = "₹" + computeVehicleRideFare("bike", d, 1);
    $("priceAuto").textContent = "₹" + computeVehicleRideFare("auto", d, 1);
    $("priceCar").textContent = "₹" + computeVehicleRideFare("car", d, 1);

    // Seat stepper visibility
    $("seatQtyRow").classList.toggle("hidden", state.booking.vehicle !== "toto_shared");
    $("seatQtyValue").textContent = String(seats);

    // Empty pickup display
    $("emptyPickupKmLabel").textContent = Number(emptyKm).toFixed(1) + " km";
    $("emptyPickupHint").textContent = t("emptyPickupAutoHint", {
      km: state.config.pickupFreeKm,
      rate: state.config.pickupPerKm
    });

    // Breakdown
    const fb = computeFullFareBreakdown(state.booking.vehicle, d, seats, emptyKm);
    $("fbRideFare").textContent = "₹" + fb.rideFare;
    $("fbPickupCharge").textContent = "₹" + fb.pickupCharge;
    $("fbNightRow").classList.toggle("hidden", !fb.nightActive);
    $("nightChargeBadge").classList.toggle("hidden", !fb.nightActive);
    $("fbNightCharge").textContent = "₹" + fb.nightCharge;
    $("fbTotalFare").textContent = "₹" + fb.totalFare;

    const nightPart = fb.nightActive ? t("nightPartTemplate", { night: fb.nightCharge }) : "";
    $("fbEquationText").textContent = t("equationTemplate", {
      ride: fb.rideFare,
      pickup: fb.pickupCharge,
      night: nightPart,
      total: fb.totalFare
    });

    // Online drivers count
    const onlineCount = state.drivers.filter(function (drv) {
      return drv.approved && drv.online;
    }).length;
    $("onlineDriversCountBadge").textContent = t("onlineCount", { n: onlineCount });
  }

  function renderPassengerView() {
    renderFareEngine();

    // Find latest active ride for passenger (pending, accepted, in_progress)
    const activeRide = state.rides.find(function (r) {
      return r.status === "pending" || r.status === "accepted" || r.status === "in_progress";
    });

    const activeCard = $("passengerActiveRideCard");
    if (activeRide) {
      activeCard.classList.remove("hidden");
      const badge = $("pRideStatusBadge");
      badge.className = "status-pill " + activeRide.status;
      badge.textContent = getStatusLabel(activeRide.status);

      $("pRideOtpValue").textContent = activeRide.otp;
      $("pRidePickupText").textContent = activeRide.pickup.label;
      $("pRideLandmarkText").textContent = activeRide.landmark ? "Landmark: " + activeRide.landmark : "";
      $("pRideDropText").textContent = activeRide.drop.label;
      $("pRideVehicleLabel").textContent =
        getVehicleLabel(activeRide.vehicle) +
        (activeRide.vehicle === "toto_shared" ? " (" + activeRide.seats + " seats)" : "") +
        " • " +
        activeRide.distanceKm +
        " km • " +
        activeRide.paymentMethod.toUpperCase();
      $("pRideFareText").textContent = "₹" + activeRide.fare.totalFare;

      if (activeRide.driverId) {
        const drv = state.drivers.find(function (x) {
          return x.id === activeRide.driverId;
        });
        if (drv) {
          $("pAssignedDriverBox").classList.remove("hidden");
          $("pWaitingDriverNotice").classList.add("hidden");
          $("pDriverAvatar").textContent = (drv.name || "D").charAt(0).toUpperCase();
          $("pDriverName").textContent = drv.name;
          $("pDriverVehicle").textContent = getVehicleLabel(drv.vehicleType) + " • " + drv.vehicleNo;
          $("pCallDriverBtn").href = "tel:" + drv.phone;
        }
      } else {
        $("pAssignedDriverBox").classList.add("hidden");
        $("pWaitingDriverNotice").classList.remove("hidden");
      }

      $("pCancelRideBtn").classList.toggle("hidden", activeRide.status === "in_progress");
      $("pNewRideBtn").classList.add("hidden");
    } else {
      activeCard.classList.add("hidden");
    }

    // Recent rides history
    const histEl = $("passengerHistoryList");
    const recent = state.rides.slice(0, 6);
    if (!recent.length) {
      histEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noRidesYet")) + "</div>";
    } else {
      histEl.innerHTML = recent
        .map(function (r) {
          return (
            '<div class="list-item">' +
            '<div class="list-item-top">' +
            '<div><div class="list-item-title">' +
            escapeHtml(getVehicleLabel(r.vehicle)) +
            " • ₹" +
            r.fare.totalFare +
            " (" +
            r.distanceKm +
            " km)</div>" +
            '<div class="list-item-sub">' +
            escapeHtml(r.pickup.label) +
            " → " +
            escapeHtml(r.drop.label) +
            "</div>" +
            (r.landmark ? '<div class="route-landmark">' + escapeHtml(r.landmark) + "</div>" : "") +
            "</div>" +
            '<span class="status-pill ' +
            r.status +
            '">' +
            escapeHtml(getStatusLabel(r.status)) +
            "</span>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function getActiveDriver() {
    let drv = state.drivers.find(function (d) {
      return d.id === state.activeDriverId;
    });
    if (!drv && state.drivers.length) {
      drv = state.drivers[0];
      state.activeDriverId = drv.id;
    }
    return drv || null;
  }

  function renderDriverView() {
    // Populate driver selector
    const sel = $("driverSelect");
    sel.innerHTML = state.drivers
      .map(function (d) {
        return (
          '<option value="' +
          escapeHtml(d.id) +
          '"' +
          (d.id === state.activeDriverId ? " selected" : "") +
          ">" +
          escapeHtml(d.name) +
          " (" +
          escapeHtml(d.vehicleNo) +
          ")</option>"
        );
      })
      .join("");

    const drv = getActiveDriver();
    if (!drv) return;

    $("dProfileName").textContent = drv.name;
    $("dProfileMeta").textContent =
      getVehicleLabel(drv.vehicleType) + " • " + drv.vehicleNo + " • " + drv.phone;

    const appBadge = $("dApprovalBadge");
    appBadge.className = "status-pill " + (drv.approved ? "approved" : "pending");
    appBadge.textContent = drv.approved ? t("statusApproved") : t("statusPendingApproval");

    const toggleBtn = $("driverOnlineToggleBtn");
    toggleBtn.textContent = drv.online ? t("goOffline") : t("goOnline");
    toggleBtn.className = "btn btn-sm " + (drv.online ? "btn-emerald" : "btn-charcoal");

    const access = getDriverAccessState(drv);
    $("dPassStatusText").textContent = access.headline;
    $("dPassBadge").textContent = access.badge;
    $("dPassBadge").style.backgroundColor = access.canAccept ? "#059669" : "#DC2626";

    $("dEarningsVal").textContent = "₹" + (drv.earnings || 0);
    $("dCompletedCountVal").textContent = String(drv.completedRides || 0);
    $("dWalletVal").textContent = "₹" + (drv.walletBalance || 0);

    // Admin UPI info
    $("driverAdminUpiText").textContent = state.config.adminUpiId;
    updateUpiPayLink();

    // Driver Active Accepted Ride
    const activeRide = state.rides.find(function (r) {
      return r.driverId === drv.id && (r.status === "accepted" || r.status === "in_progress");
    });

    const activeCard = $("driverActiveRideCard");
    if (activeRide) {
      activeCard.classList.remove("hidden");
      const badge = $("dRideStatusBadge");
      badge.className = "status-pill " + activeRide.status;
      badge.textContent = getStatusLabel(activeRide.status);

      $("dRidePickup").textContent = activeRide.pickup.label;
      $("dRideLandmark").textContent = activeRide.landmark ? "Landmark: " + activeRide.landmark : "";
      $("dRideDrop").textContent = activeRide.drop.label;
      $("dRidePassengerName").textContent = activeRide.passengerName + " • " + activeRide.passengerPhone;
      $("dRideFareMeta").textContent =
        getVehicleLabel(activeRide.vehicle) +
        " • " +
        activeRide.distanceKm +
        " km • Total ₹" +
        activeRide.fare.totalFare +
        " (Ride ₹" +
        activeRide.fare.rideFare +
        " + Pickup ₹" +
        activeRide.fare.pickupCharge +
        ") • " +
        activeRide.paymentMethod.toUpperCase();
      $("dCallPassengerBtn").href = "tel:" + activeRide.passengerPhone;
      $("dNavPickupBtn").href =
        "https://www.google.com/maps/dir/?api=1&destination=" +
        activeRide.pickup.lat +
        "," +
        activeRide.pickup.lng;
      $("dNavDropBtn").href =
        "https://www.google.com/maps/dir/?api=1&destination=" +
        activeRide.drop.lat +
        "," +
        activeRide.drop.lng;

      $("dOtpVerifyBox").classList.toggle("hidden", activeRide.status !== "accepted");
      $("dCompleteRideBox").classList.toggle("hidden", activeRide.status !== "in_progress");
    } else {
      activeCard.classList.add("hidden");
    }

    // Incoming Pending Requests
    const pendingRides = state.rides.filter(function (r) {
      return r.status === "pending";
    });
    $("incomingCountBadge").textContent = String(pendingRides.length);

    const reqList = $("driverRequestsList");
    if (!drv.online) {
      reqList.innerHTML = '<div class="empty-state">' + escapeHtml(t("goOnlineToSee")) + "</div>";
    } else if (!pendingRides.length) {
      reqList.innerHTML = '<div class="empty-state">' + escapeHtml(t("noRequestsOnline")) + "</div>";
    } else {
      reqList.innerHTML = pendingRides
        .map(function (r) {
          const emptyDist =
            typeof drv.lat === "number"
              ? Math.round(haversineKm(drv.lat, drv.lng, r.pickup.lat, r.pickup.lng) * 1.2 * 10) / 10
              : r.emptyPickupKm;
          return (
            '<div class="list-item">' +
            '<div class="list-item-top">' +
            '<div><div class="list-item-title">' +
            escapeHtml(getVehicleLabel(r.vehicle)) +
            " • ₹" +
            r.fare.totalFare +
            " (" +
            r.distanceKm +
            " km)</div>" +
            '<div class="list-item-sub"><strong>Pickup:</strong> ' +
            escapeHtml(r.pickup.label) +
            " (~" +
            emptyDist +
            " km away)</div>" +
            (r.landmark ? '<div class="route-landmark">Landmark: ' + escapeHtml(r.landmark) + "</div>" : "") +
            '<div class="list-item-sub"><strong>Drop:</strong> ' +
            escapeHtml(r.drop.label) +
            "</div>" +
            '<div class="list-item-sub">Ride ₹' +
            r.fare.rideFare +
            " + Pickup ₹" +
            r.fare.pickupCharge +
            (r.fare.nightCharge ? " + Night ₹" + r.fare.nightCharge : "") +
            " • " +
            r.paymentMethod.toUpperCase() +
            "</div></div>" +
            "</div>" +
            '<div class="list-item-actions">' +
            '<button type="button" class="btn btn-emerald btn-sm" data-action="accept-ride" data-id="' +
            escapeHtml(r.id) +
            '">' +
            escapeHtml(t("acceptRideBtn")) +
            "</button>" +
            '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' +
            r.pickup.lat +
            "," +
            r.pickup.lng +
            '">Google Maps</a>' +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    // Driver Recharge History
    const drvRecharges = state.recharges.filter(function (rc) {
      return rc.driverId === drv.id;
    });
    const rcEl = $("driverRechargeHistory");
    if (!drvRecharges.length) {
      rcEl.innerHTML = "";
    } else {
      rcEl.innerHTML = drvRecharges
        .slice(0, 5)
        .map(function (rc) {
          return (
            '<div class="list-item">' +
            '<div class="list-item-top">' +
            '<div><div class="list-item-title">' +
            escapeHtml(rc.planLabel) +
            " • ₹" +
            rc.amount +
            "</div>" +
            '<div class="list-item-sub">UTR: ' +
            escapeHtml(rc.utr) +
            "</div></div>" +
            '<span class="status-pill ' +
            rc.status +
            '">' +
            escapeHtml(getStatusLabel(rc.status)) +
            "</span>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function updateUpiPayLink() {
    const plan = $("rechargePlanSelect").value;
    const amt = getPlanDetails(plan).amount;
    const upi = encodeURIComponent(state.config.adminUpiId || "ziptoto@upi");
    $("payUpiAppBtn").href =
      "upi://pay?pa=" + upi + "&pn=ZipToto&am=" + amt + "&cu=INR&tn=ZipToto%20Pass";
  }

  function getPlanDetails(planKey) {
    if (planKey === "daily_pass") {
      return { amount: Number(state.config.dailyPassPrice) || 10, days: 1, wallet: 0, label: "Daily Pass (1 Day)" };
    }
    if (planKey === "weekly_pass") {
      return { amount: Number(state.config.weeklyPassPrice) || 60, days: 7, wallet: 0, label: "Weekly Pass (7 Days)" };
    }
    if (planKey === "wallet_50") {
      return { amount: 50, days: 0, wallet: 50, label: "Wallet Top-up (₹50)" };
    }
    return { amount: 100, days: 0, wallet: 100, label: "Wallet Top-up (₹100)" };
  }

  function renderAdminView() {
    $("adminLockCard").classList.toggle("hidden", state.adminUnlocked);
    $("adminContent").classList.toggle("hidden", !state.adminUnlocked);
    if (!state.adminUnlocked) return;

    // KPIs
    const activeCount = state.rides.filter(function (r) {
      return r.status === "pending" || r.status === "accepted" || r.status === "in_progress";
    }).length;
    const pendingUtr = state.recharges.filter(function (rc) {
      return rc.status === "pending";
    }).length;

    $("adminKpiRides").textContent = String(state.rides.length);
    $("adminKpiActive").textContent = String(activeCount);
    $("adminKpiDrivers").textContent = String(state.drivers.length);
    $("adminKpiUtr").textContent = String(pendingUtr);

    // Sub-tabs visibility
    document.querySelectorAll(".sub-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.adminTab === state.adminTab);
    });
    const panes = {
      rides: "adminPaneRides",
      drivers: "adminPaneDrivers",
      recharges: "adminPaneRecharges",
      fares: "adminPaneFares",
      firebase: "adminPaneFirebase"
    };
    Object.keys(panes).forEach(function (k) {
      $(panes[k]).classList.toggle("hidden", state.adminTab !== k);
    });

    // 1. Admin Rides List
    const ridesEl = $("adminRidesList");
    if (!state.rides.length) {
      ridesEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noRidesYet")) + "</div>";
    } else {
      ridesEl.innerHTML = state.rides
        .map(function (r) {
          return (
            '<div class="list-item">' +
            '<div class="list-item-top">' +
            '<div><div class="list-item-title">' +
            escapeHtml(r.passengerName) +
            " (" +
            escapeHtml(r.passengerPhone) +
            ") • ₹" +
            r.fare.totalFare +
            "</div>" +
            '<div class="list-item-sub">' +
            escapeHtml(getVehicleLabel(r.vehicle)) +
            " • " +
            r.distanceKm +
            " km • OTP: <strong>" +
            escapeHtml(r.otp) +
            "</strong> • " +
            r.paymentMethod.toUpperCase() +
            "</div>" +
            '<div class="list-item-sub">' +
            escapeHtml(r.pickup.label) +
            " → " +
            escapeHtml(r.drop.label) +
            "</div>" +
            (r.landmark ? '<div class="route-landmark">Landmark: ' + escapeHtml(r.landmark) + "</div>" : "") +
            "</div>" +
            '<span class="status-pill ' +
            r.status +
            '">' +
            escapeHtml(getStatusLabel(r.status)) +
            "</span>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    // 2. Admin Drivers List
    const drvEl = $("adminDriversList");
    drvEl.innerHTML = state.drivers
      .map(function (d) {
        const access = getDriverAccessState(d);
        return (
          '<div class="list-item">' +
          '<div class="list-item-top">' +
          '<div><div class="list-item-title">' +
          escapeHtml(d.name) +
          " (" +
          escapeHtml(d.vehicleNo) +
          ")</div>" +
          '<div class="list-item-sub">' +
          escapeHtml(getVehicleLabel(d.vehicleType)) +
          " • " +
          escapeHtml(d.phone) +
          " • " +
          escapeHtml(access.headline) +
          "</div>" +
          '<div class="list-item-sub">Earnings: ₹' +
          (d.earnings || 0) +
          " • Rides: " +
          (d.completedRides || 0) +
          " • Wallet: ₹" +
          (d.walletBalance || 0) +
          "</div></div>" +
          '<span class="status-pill ' +
          (d.approved ? "approved" : "pending") +
          '">' +
          escapeHtml(d.approved ? t("statusApproved") : t("statusPendingApproval")) +
          "</span>" +
          "</div>" +
          '<div class="list-item-actions">' +
          (!d.approved
            ? '<button type="button" class="btn btn-emerald btn-xs" data-action="approve-driver" data-id="' +
              escapeHtml(d.id) +
              '">' +
              escapeHtml(t("approveBtn")) +
              "</button>"
            : '<button type="button" class="btn btn-outline btn-xs" data-action="suspend-driver" data-id="' +
              escapeHtml(d.id) +
              '">Suspend</button>') +
          '<button type="button" class="btn btn-outline btn-xs" data-action="grant-day-pass" data-id="' +
          escapeHtml(d.id) +
          '">+1 Day Pass</button>' +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    // 3. Admin Recharges List
    const rcEl = $("adminRechargesList");
    if (!state.recharges.length) {
      rcEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noRechargesYet")) + "</div>";
    } else {
      rcEl.innerHTML = state.recharges
        .map(function (rc) {
          return (
            '<div class="list-item">' +
            '<div class="list-item-top">' +
            '<div><div class="list-item-title">' +
            escapeHtml(rc.driverName) +
            " • " +
            escapeHtml(rc.planLabel) +
            " (₹" +
            rc.amount +
            ")</div>" +
            '<div class="list-item-sub">UTR: <strong>' +
            escapeHtml(rc.utr) +
            "</strong></div></div>" +
            '<span class="status-pill ' +
            rc.status +
            '">' +
            escapeHtml(getStatusLabel(rc.status)) +
            "</span>" +
            "</div>" +
            (rc.status === "pending"
              ? '<div class="list-item-actions">' +
                '<button type="button" class="btn btn-emerald btn-xs" data-action="approve-utr" data-id="' +
                escapeHtml(rc.id) +
                '">' +
                escapeHtml(t("approveBtn")) +
                "</button>" +
                '<button type="button" class="btn btn-outline-danger btn-xs" data-action="reject-utr" data-id="' +
                escapeHtml(rc.id) +
                '">' +
                escapeHtml(t("rejectBtn")) +
                "</button>" +
                "</div>"
              : "") +
            "</div>"
          );
        })
        .join("");
    }

    // 4. Populate Fare Form Inputs
    populateAdminFareForm();
  }

  function populateAdminFareForm() {
    const f = state.config.fares;
    $("cfgTotoResBase").value = f.toto_reserve.base;
    $("cfgTotoResMid").value = f.toto_reserve.mid;
    $("cfgTotoResPerKm").value = f.toto_reserve.perKm;
    $("cfgTotoShBase").value = f.toto_shared.base;
    $("cfgTotoShMid").value = f.toto_shared.mid;
    $("cfgTotoShPerKm").value = f.toto_shared.perKm;
    $("cfgBikeBase").value = f.bike.base;
    $("cfgBikePerKm").value = f.bike.perKm;
    $("cfgAutoBase").value = f.auto.base;
    $("cfgAutoPerKm").value = f.auto.perKm;
    $("cfgCarBase").value = f.car.base;
    $("cfgCarPerKm").value = f.car.perKm;
    $("cfgPickupFreeKm").value = state.config.pickupFreeKm;
    $("cfgPickupPerKm").value = state.config.pickupPerKm;
    $("cfgNightEnabled").value = String(Boolean(state.config.nightChargeEnabled));
    $("cfgNightAmount").value = state.config.nightChargeAmount;
    $("cfgBillingMode").value = state.config.billingMode;
    $("cfgWalletPerRide").value = state.config.walletPerRideFee;
    $("cfgDailyPass").value = state.config.dailyPassPrice;
    $("cfgWeeklyPass").value = state.config.weeklyPassPrice;
    $("cfgAdminUpi").value = state.config.adminUpiId;
    $("cfgAdminPin").value = state.config.adminPin;
  }

  function renderAll() {
    applyTranslations();
    renderPassengerView();
    renderDriverView();
    renderAdminView();
    updateSyncStatusUI();
  }

  // ===================== 10. PRINTABLE TOTO QR STICKER GENERATOR =====================
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let curY = y;
    for (let i = 0; i < words.length; i++) {
      const testLine = line + (line ? " " : "") + words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, curY);
        line = words[i];
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, x, curY);
    return curY;
  }

  function openQrStickerModal(driverName, vehicleNo) {
    state.qrContext.driverName = driverName || "";
    state.qrContext.vehicleNo = vehicleNo || "";

    const canvas = $("qrStickerCanvas");
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const appUrl = window.location.href;

    // White matte sticker sheet with crisp outer border
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "#18181B";
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    // Top Deep Emerald header band
    ctx.fillStyle = "#059669";
    ctx.fillRect(25, 25, W - 50, 155);

    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.font = '700 66px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
    ctx.fillText("ZipToto", W / 2, 108);

    ctx.font = '600 25px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
    ctx.fillStyle = "#ECFDF5";
    ctx.fillText(t("brandSubtitle"), W / 2, 152);

    // Bold active-language headline
    ctx.fillStyle = "#111827";
    ctx.font = '700 38px "Noto Sans Bengali", "Noto Sans Devanagari", Inter, sans-serif';
    wrapCanvasText(ctx, t("qrStickerHeadline"), W / 2, 245, W - 110, 50);

    // QR Code Box
    const qrBoxSize = 480;
    const qrX = (W - qrBoxSize) / 2;
    const qrY = 345;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(qrX - 18, qrY - 18, qrBoxSize + 36, qrBoxSize + 36);
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 4;
    ctx.strokeRect(qrX - 18, qrY - 18, qrBoxSize + 36, qrBoxSize + 36);

    if (typeof window.qrcode === "function") {
      try {
        const qr = window.qrcode(0, "M");
        qr.addData(appUrl);
        qr.make();
        const count = qr.getModuleCount();
        const cell = qrBoxSize / count;
        ctx.fillStyle = "#18181B";
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              ctx.fillRect(
                Math.floor(qrX + c * cell),
                Math.floor(qrY + r * cell),
                Math.ceil(cell),
                Math.ceil(cell)
              );
            }
          }
        }
      } catch (_) {
        drawQrFallback(ctx, qrX, qrY, qrBoxSize, appUrl);
      }
    } else {
      drawQrFallback(ctx, qrX, qrY, qrBoxSize, appUrl);
    }

    // Driver / Vehicle Plate Strip
    ctx.fillStyle = "#18181B";
    ctx.fillRect(70, 875, W - 140, 96);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '700 32px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
    const plateText = driverName && vehicleNo ? driverName + "  •  " + vehicleNo : "Verified Local Toto & Ride Service";
    ctx.fillText(plateText, W / 2, 935);

    // Feature Subtitle
    ctx.fillStyle = "#059669";
    ctx.font = '700 26px "Noto Sans Bengali", "Noto Sans Devanagari", Inter, sans-serif';
    ctx.fillText(t("qrStickerSub"), W / 2, 1035);

    // Footer instruction
    ctx.fillStyle = "#4B5563";
    ctx.font = '500 22px "Noto Sans Bengali", "Noto Sans Devanagari", Inter, sans-serif';
    ctx.fillText(t("qrStickerFooter"), W / 2, 1095);

    $("qrModal").classList.remove("hidden");
  }

  function drawQrFallback(ctx, x, y, size, url) {
    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = "#111827";
    ctx.font = "600 24px Inter, sans-serif";
    ctx.fillText("QR Ready Online", x + size / 2, y + size / 2 - 14);
    ctx.font = "400 18px Inter, sans-serif";
    ctx.fillText(url.slice(0, 42), x + size / 2, y + size / 2 + 22);
  }

  // ===================== 11. CORE ACTIONS & EVENT HANDLERS =====================
  function switchRole(role) {
    state.role = role;
    document.querySelectorAll(".role-tab").forEach(function (tab) {
      const active = tab.dataset.role === role;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    $("viewPassenger").classList.toggle("hidden", role !== "passenger");
    $("viewDriver").classList.toggle("hidden", role !== "driver");
    $("viewAdmin").classList.toggle("hidden", role !== "admin");

    if (role === "passenger" && state.map) {
      setTimeout(function () {
        state.map.invalidateSize();
      }, 100);
    }
    renderAll();
  }

  function handleBookRide() {
    const pName = ($("passengerNameInput").value || "").trim();
    const pPhone = ($("passengerPhoneInput").value || "").trim();
    const landmark = ($("landmarkInput").value || "").trim();
    const pickupText = ($("pickupInput").value || "").trim();
    const dropText = ($("dropInput").value || "").trim();

    if (!pName || pPhone.length < 10 || !pickupText || !dropText) {
      showToast(t("toastFillFields"));
      return;
    }

    state.passenger.name = pName;
    state.passenger.phone = pPhone;
    state.booking.pickup.label = pickupText;
    state.booking.drop.label = dropText;

    const fare = computeFullFareBreakdown(
      state.booking.vehicle,
      state.booking.distanceKm,
      state.booking.seats,
      state.booking.emptyPickupKm
    );

    const ride = {
      id: generateId("ride"),
      passengerName: pName,
      passengerPhone: pPhone,
      pickup: Object.assign({}, state.booking.pickup),
      drop: Object.assign({}, state.booking.drop),
      landmark: landmark,
      distanceKm: state.booking.distanceKm,
      etaMin: state.booking.etaMin,
      emptyPickupKm: state.booking.emptyPickupKm,
      vehicle: state.booking.vehicle,
      seats: state.booking.vehicle === "toto_shared" ? state.booking.seats : 1,
      paymentMethod: state.booking.paymentMethod,
      fare: fare,
      otp: generateOtp(),
      status: "pending",
      driverId: null,
      createdAt: Date.now()
    };

    state.rides.unshift(ride);
    persistAllLocal();
    syncDocToCloud("ziptoto_rides", ride.id, ride);
    renderAll();
    showToast(t("toastRideBooked", { otp: ride.otp }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDriverAcceptRide(rideId) {
    const drv = getActiveDriver();
    if (!drv) return;
    if (!drv.approved) {
      showToast(t("toastNeedApproval"));
      return;
    }
    const access = getDriverAccessState(drv);
    if (!access.canAccept) {
      showToast(state.config.billingMode === "wallet" ? t("toastNeedWallet") : t("toastNeedPass"));
      return;
    }

    const ride = state.rides.find(function (r) {
      return r.id === rideId && r.status === "pending";
    });
    if (!ride) return;

    ride.status = "accepted";
    ride.driverId = drv.id;
    ride.acceptedAt = Date.now();

    // Update empty pickup charge based on actual driver GPS if available
    if (typeof drv.lat === "number" && typeof drv.lng === "number") {
      const actualEmptyKm =
        Math.round(haversineKm(drv.lat, drv.lng, ride.pickup.lat, ride.pickup.lng) * 1.2 * 10) / 10;
      ride.emptyPickupKm = actualEmptyKm;
      ride.fare = computeFullFareBreakdown(ride.vehicle, ride.distanceKm, ride.seats, actualEmptyKm);
    }

    persistAllLocal();
    syncDocToCloud("ziptoto_rides", ride.id, ride);
    renderAll();
    showToast(t("toastRideAccepted"));
  }

  function handleVerifyOtp() {
    const drv = getActiveDriver();
    if (!drv) return;
    const ride = state.rides.find(function (r) {
      return r.driverId === drv.id && r.status === "accepted";
    });
    if (!ride) return;

    const entered = ($("dOtpInput").value || "").trim();
    if (entered !== ride.otp) {
      showToast(t("toastOtpWrong"));
      return;
    }

    ride.status = "in_progress";
    ride.startedAt = Date.now();
    $("dOtpInput").value = "";
    persistAllLocal();
    syncDocToCloud("ziptoto_rides", ride.id, ride);
    renderAll();
    showToast(t("toastRideStarted"));
  }

  function handleCompleteRide() {
    const drv = getActiveDriver();
    if (!drv) return;
    const ride = state.rides.find(function (r) {
      return r.driverId === drv.id && r.status === "in_progress";
    });
    if (!ride) return;

    ride.status = "completed";
    ride.completedAt = Date.now();

    drv.earnings = (drv.earnings || 0) + ride.fare.totalFare;
    drv.completedRides = (drv.completedRides || 0) + 1;

    // If Wallet mode and trial expired, deduct per-ride fee
    const trialActive = (drv.trialEndAt || 0) > Date.now();
    if (!trialActive && state.config.billingMode === "wallet") {
      const fee = Number(state.config.walletPerRideFee) || 0;
      drv.walletBalance = Math.max(0, (drv.walletBalance || 0) - fee);
    }

    persistAllLocal();
    syncDocToCloud("ziptoto_rides", ride.id, ride);
    syncDocToCloud("ziptoto_drivers", drv.id, drv);
    renderAll();
    showToast(t("toastRideCompleted", { fare: ride.fare.totalFare, pay: ride.paymentMethod.toUpperCase() }));
  }

  function handleWhatsappSos() {
    const activeRide = state.rides.find(function (r) {
      return r.status === "pending" || r.status === "accepted" || r.status === "in_progress";
    });
    const drv = activeRide && activeRide.driverId
      ? state.drivers.find(function (d) { return d.id === activeRide.driverId; })
      : null;

    function openWa(lat, lng) {
      const mapsLink = "https://www.google.com/maps?q=" + lat + "," + lng;
      const lines = [
        "EMERGENCY SOS (ZipToto Ride)",
        "Live GPS: " + mapsLink,
        activeRide ? "Pickup: " + activeRide.pickup.label : "",
        activeRide ? "Drop: " + activeRide.drop.label : "",
        drv ? "Driver: " + drv.name + " (" + drv.vehicleNo + ", Ph: " + drv.phone + ")" : ""
      ].filter(Boolean);
      window.open("https://wa.me/?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          openWa(pos.coords.latitude.toFixed(5), pos.coords.longitude.toFixed(5));
        },
        function () {
          const fallback = activeRide ? activeRide.pickup : state.booking.pickup;
          openWa(fallback.lat, fallback.lng);
        },
        { timeout: 4000 }
      );
    } else {
      const fallback = activeRide ? activeRide.pickup : state.booking.pickup;
      openWa(fallback.lat, fallback.lng);
    }
  }

  function bindEvents() {
    // Language Switch
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.lang = btn.dataset.lang;
        localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
        renderAll();
      });
    });

    // Role Tabs
    document.querySelectorAll(".role-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        switchRole(tab.dataset.role);
      });
    });

    // Map Mode & GPS
    $("mapModePickupBtn").addEventListener("click", function () {
      state.mapMode = "pickup";
      $("mapModePickupBtn").classList.add("active");
      $("mapModeDropBtn").classList.remove("active");
    });

    $("mapModeDropBtn").addEventListener("click", function () {
      state.mapMode = "drop";
      $("mapModeDropBtn").classList.add("active");
      $("mapModePickupBtn").classList.remove("active");
    });

    $("detectGpsBtn").addEventListener("click", function () {
      detectUserGps(function (lat, lng) {
        setLocationPoint("pickup", lat, lng, null);
        if (state.map) state.map.setView([lat, lng], 16);
        reverseGeocode(lat, lng, "pickup");
      });
    });

    // Nominatim Search
    $("searchPickupBtn").addEventListener("click", function () {
      searchNominatim($("pickupInput").value, "pickup");
    });
    $("searchDropBtn").addEventListener("click", function () {
      searchNominatim($("dropInput").value, "drop");
    });
    $("pickupInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        searchNominatim($("pickupInput").value, "pickup");
      }
    });
    $("dropInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        searchNominatim($("dropInput").value, "drop");
      }
    });

    // Hide suggestions on outside click
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".autocomplete-wrap")) {
        $("pickupSuggestions").classList.add("hidden");
        $("dropSuggestions").classList.add("hidden");
      }
    });

    // Vehicle Selection
    document.querySelectorAll(".vehicle-card").forEach(function (card) {
      card.addEventListener("click", function () {
        state.booking.vehicle = card.dataset.vehicle;
        document.querySelectorAll(".vehicle-card").forEach(function (c) {
          c.classList.toggle("active", c === card);
        });
        renderFareEngine();
      });
    });

    // Shared Seat Qty Stepper
    $("seatMinusBtn").addEventListener("click", function () {
      state.booking.seats = Math.max(1, state.booking.seats - 1);
      renderFareEngine();
    });
    $("seatPlusBtn").addEventListener("click", function () {
      state.booking.seats = Math.min(4, state.booking.seats + 1);
      renderFareEngine();
    });

    // Empty Pickup Distance Slider
    $("emptyPickupSlider").addEventListener("input", function (e) {
      state.booking.manualPickupKm = true;
      state.booking.emptyPickupKm = parseFloat(e.target.value) || 0;
      renderFareEngine();
    });

    // Payment Mode
    $("payCashBtn").addEventListener("click", function () {
      state.booking.paymentMethod = "cash";
      $("payCashBtn").classList.add("active");
      $("payUpiBtn").classList.remove("active");
    });
    $("payUpiBtn").addEventListener("click", function () {
      state.booking.paymentMethod = "upi";
      $("payUpiBtn").classList.add("active");
      $("payCashBtn").classList.remove("active");
    });

    // Book Ride & Passenger Active Ride Controls
    $("bookRideBtn").addEventListener("click", handleBookRide);

    $("pCancelRideBtn").addEventListener("click", function () {
      const activeRide = state.rides.find(function (r) {
        return r.status === "pending" || r.status === "accepted";
      });
      if (!activeRide) return;
      activeRide.status = "cancelled";
      persistAllLocal();
      syncDocToCloud("ziptoto_rides", activeRide.id, activeRide);
      renderAll();
      showToast(t("toastRideCancelled"));
    });

    $("pNewRideBtn").addEventListener("click", function () {
      $("passengerActiveRideCard").classList.add("hidden");
    });

    $("sosWhatsappBtn").addEventListener("click", handleWhatsappSos);

    // Driver Controls
    $("driverSelect").addEventListener("change", function (e) {
      state.activeDriverId = e.target.value;
      persistAllLocal();
      renderDriverView();
    });

    $("toggleDriverRegBtn").addEventListener("click", function () {
      $("driverRegForm").classList.toggle("hidden");
    });

    $("driverRegForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const newDrv = {
        id: generateId("drv"),
        name: $("regDriverName").value.trim(),
        phone: $("regDriverPhone").value.trim(),
        vehicleType: $("regDriverVehicleType").value,
        vehicleNo: $("regDriverVehicleNo").value.trim().toUpperCase(),
        approved: false,
        online: false,
        lat: DEFAULT_CENTER.lat,
        lng: DEFAULT_CENTER.lng,
        trialEndAt: daysFromNowMs(30),
        passExpiryAt: 0,
        walletBalance: 0,
        earnings: 0,
        completedRides: 0,
        createdAt: Date.now()
      };
      state.drivers.unshift(newDrv);
      state.activeDriverId = newDrv.id;
      $("driverRegForm").reset();
      $("driverRegForm").classList.add("hidden");
      persistAllLocal();
      syncDocToCloud("ziptoto_drivers", newDrv.id, newDrv);
      renderAll();
      showToast(t("toastDriverRegistered"));
    });

    $("driverOnlineToggleBtn").addEventListener("click", function () {
      const drv = getActiveDriver();
      if (!drv) return;
      if (!drv.approved) {
        showToast(t("toastNeedApproval"));
        return;
      }
      drv.online = !drv.online;
      persistAllLocal();
      syncDocToCloud("ziptoto_drivers", drv.id, drv);
      renderAll();
    });

    $("driverUpdateGpsBtn").addEventListener("click", function () {
      const drv = getActiveDriver();
      if (!drv) return;
      detectUserGps(function (lat, lng) {
        drv.lat = Number(lat.toFixed(5));
        drv.lng = Number(lng.toFixed(5));
        persistAllLocal();
        syncDocToCloud("ziptoto_drivers", drv.id, drv);
        renderAll();
      });
    });

    $("driverQrStickerBtn").addEventListener("click", function () {
      const drv = getActiveDriver();
      openQrStickerModal(drv ? drv.name : "", drv ? drv.vehicleNo : "");
    });

    $("driverRequestsList").addEventListener("click", function (e) {
      const btn = e.target.closest('[data-action="accept-ride"]');
      if (btn) handleDriverAcceptRide(btn.dataset.id);
    });

    $("dVerifyOtpBtn").addEventListener("click", handleVerifyOtp);
    $("dCompleteRideBtn").addEventListener("click", handleCompleteRide);

    $("copyUpiBtn").addEventListener("click", function () {
      const upi = state.config.adminUpiId || "ziptoto@upi";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(upi).then(function () {
          showToast(t("toastCopied"));
        });
      } else {
        showToast(upi);
      }
    });

    $("rechargePlanSelect").addEventListener("change", updateUpiPayLink);

    $("driverRechargeForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const drv = getActiveDriver();
      if (!drv) return;
      const planKey = $("rechargePlanSelect").value;
      const utr = ($("rechargeUtrInput").value || "").trim();
      if (!utr) return;
      const plan = getPlanDetails(planKey);
      const rec = {
        id: generateId("utr"),
        driverId: drv.id,
        driverName: drv.name,
        planKey: planKey,
        planLabel: plan.label,
        amount: plan.amount,
        days: plan.days,
        walletCredit: plan.wallet,
        utr: utr,
        status: "pending",
        createdAt: Date.now()
      };
      state.recharges.unshift(rec);
      $("rechargeUtrInput").value = "";
      persistAllLocal();
      syncDocToCloud("ziptoto_recharges", rec.id, rec);
      renderAll();
      showToast(t("toastUtrSubmitted"));
    });

    // Admin Controls
    $("adminPinForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const entered = ($("adminPinInput").value || "").trim();
      if (entered === String(state.config.adminPin || "1234")) {
        state.adminUnlocked = true;
        $("adminPinInput").value = "";
        renderAdminView();
      } else {
        showToast(t("toastPinWrong"));
      }
    });

    $("adminLockBtn").addEventListener("click", function () {
      state.adminUnlocked = false;
      renderAdminView();
    });

    $("adminQrStickerBtn").addEventListener("click", function () {
      openQrStickerModal("", "");
    });

    document.querySelectorAll(".sub-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.adminTab = btn.dataset.adminTab;
        renderAdminView();
      });
    });

    $("adminDriversList").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const drv = state.drivers.find(function (d) {
        return d.id === btn.dataset.id;
      });
      if (!drv) return;
      if (btn.dataset.action === "approve-driver") {
        drv.approved = true;
        showToast(t("toastDriverApproved"));
      } else if (btn.dataset.action === "suspend-driver") {
        drv.approved = false;
        drv.online = false;
      } else if (btn.dataset.action === "grant-day-pass") {
        const baseTime = Math.max(Date.now(), drv.passExpiryAt || 0);
        drv.passExpiryAt = baseTime + 86400000;
        showToast(t("toastUtrApproved"));
      }
      persistAllLocal();
      syncDocToCloud("ziptoto_drivers", drv.id, drv);
      renderAll();
    });

    $("adminRechargesList").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const rec = state.recharges.find(function (r) {
        return r.id === btn.dataset.id;
      });
      if (!rec || rec.status !== "pending") return;

      if (btn.dataset.action === "approve-utr") {
        rec.status = "approved";
        const drv = state.drivers.find(function (d) {
          return d.id === rec.driverId;
        });
        if (drv) {
          if (rec.days > 0) {
            const baseTime = Math.max(Date.now(), drv.passExpiryAt || 0);
            drv.passExpiryAt = baseTime + rec.days * 86400000;
          }
          if (rec.walletCredit > 0) {
            drv.walletBalance = (drv.walletBalance || 0) + rec.walletCredit;
          }
          syncDocToCloud("ziptoto_drivers", drv.id, drv);
        }
        showToast(t("toastUtrApproved"));
      } else if (btn.dataset.action === "reject-utr") {
        rec.status = "rejected";
      }
      persistAllLocal();
      syncDocToCloud("ziptoto_recharges", rec.id, rec);
      renderAll();
    });

    $("adminFareForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const f = state.config.fares;
      f.toto_reserve.base = Number($("cfgTotoResBase").value) || 0;
      f.toto_reserve.mid = Number($("cfgTotoResMid").value) || 0;
      f.toto_reserve.perKm = Number($("cfgTotoResPerKm").value) || 0;
      f.toto_shared.base = Number($("cfgTotoShBase").value) || 0;
      f.toto_shared.mid = Number($("cfgTotoShMid").value) || 0;
      f.toto_shared.perKm = Number($("cfgTotoShPerKm").value) || 0;
      f.bike.base = Number($("cfgBikeBase").value) || 0;
      f.bike.perKm = Number($("cfgBikePerKm").value) || 0;
      f.auto.base = Number($("cfgAutoBase").value) || 0;
      f.auto.perKm = Number($("cfgAutoPerKm").value) || 0;
      f.car.base = Number($("cfgCarBase").value) || 0;
      f.car.perKm = Number($("cfgCarPerKm").value) || 0;

      state.config.pickupFreeKm = Number($("cfgPickupFreeKm").value) || 0;
      state.config.pickupPerKm = Number($("cfgPickupPerKm").value) || 0;
      state.config.nightChargeEnabled = $("cfgNightEnabled").value === "true";
      state.config.nightChargeAmount = Number($("cfgNightAmount").value) || 0;
      state.config.billingMode = $("cfgBillingMode").value;
      state.config.walletPerRideFee = Number($("cfgWalletPerRide").value) || 0;
      state.config.dailyPassPrice = Number($("cfgDailyPass").value) || 0;
      state.config.weeklyPassPrice = Number($("cfgWeeklyPass").value) || 0;
      state.config.adminUpiId = ($("cfgAdminUpi").value || "ziptoto@upi").trim();
      state.config.adminPin = ($("cfgAdminPin").value || "1234").trim();

      persistAllLocal();
      syncDocToCloud("ziptoto_config", "main", state.config);
      renderAll();
      showToast(t("toastSettingsSaved"));
    });

    // Firebase Setup Buttons
    $("saveFirebaseBtn").addEventListener("click", function () {
      const raw = ($("firebaseConfigInput").value || "").trim();
      if (!raw) {
        showToast(t("toastFirebaseError"));
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        localStorage.setItem(STORAGE_KEYS.FIREBASE_CFG, JSON.stringify(parsed));
        initFirebaseFromConfig(parsed, false);
      } catch (_) {
        showToast(t("toastFirebaseError"));
      }
    });

    $("disconnectFirebaseBtn").addEventListener("click", function () {
      localStorage.removeItem(STORAGE_KEYS.FIREBASE_CFG);
      $("firebaseConfigInput").value = "";
      detachFirebaseListeners();
      showToast(t("toastOfflineMode"));
    });

    $("resetDemoDataBtn").addEventListener("click", function () {
      state.config = getDefaultConfig();
      state.drivers = getSeedDrivers();
      state.rides = [];
      state.recharges = [];
      state.activeDriverId = "drv_1";
      persistAllLocal();
      renderAll();
      showToast(t("toastDemoReset"));
    });

    // QR Modal Controls
    $("closeQrModalBtn").addEventListener("click", function () {
      $("qrModal").classList.add("hidden");
    });
    $("qrModal").addEventListener("click", function (e) {
      if (e.target === $("qrModal")) $("qrModal").classList.add("hidden");
    });
    $("downloadQrPngBtn").addEventListener("click", function () {
      const canvas = $("qrStickerCanvas");
      const link = document.createElement("a");
      link.download = "ZipToto_QR_Sticker.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  }

  // ===================== 12. BOOTSTRAP =====================
  function boot() {
    // Pre-fill saved passenger & default locations
    $("pickupInput").value = state.booking.pickup.label;
    $("dropInput").value = state.booking.drop.label;
    $("passengerNameInput").value = state.passenger.name || "";
    $("passengerPhoneInput").value = state.passenger.phone || "";

    state.booking.emptyPickupKm = estimateNearestOnlineDriverKm();
    $("emptyPickupSlider").value = state.booking.emptyPickupKm;

    bindEvents();
    renderAll();
    initMap();

    // Auto-reconnect Firebase if config previously saved
    const savedFb = loadJSON(STORAGE_KEYS.FIREBASE_CFG, null);
    if (savedFb) {
      $("firebaseConfigInput").value = JSON.stringify(savedFb, null, 2);
      initFirebaseFromConfig(savedFb, true);
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
