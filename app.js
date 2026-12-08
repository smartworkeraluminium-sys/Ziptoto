/* ZipToto v1.1 — 3 Separate Role Apps + Hyper-Local Village Search + Nearby Smart Dispatch + Driver-Only Live Navigation
 * Shared cleanly across index.html (passenger), driver.html (driver), and admin.html (admin).
 */
(function () {
  "use strict";

  // Optional: Paste Firebase Web Config object here to hardcode across all devices, or configure in admin.html
  const EMBEDDED_FIREBASE_CONFIG = null;

  // ===================== 1. 3-LANGUAGE DICTIONARY (ALL DIGITS 0-9) =====================
  const I18N = {
    en: {
      brandSubtitle: "Local Door-to-Door Rides",
      driverAppTag: "Captain",
      driverAppSubtitle: "0% Commission Driver Partner",
      adminAppTag: "Admin Office",
      activeRideTitle: "Your Active Ride",
      rideOtpLabel: "Start OTP",
      pickupLabel: "Pickup Location",
      dropLabel: "Drop Location",
      verifiedDriver: "Admin Verified",
      callDriver: "Call Driver",
      liveArrowTrackingHint: "Live vehicle arrow active on map below",
      waitingDriverMsg: "Waiting for a nearby verified driver to accept your ride...",
      safetyTitle: "Passenger Safety & SOS",
      sosCall112: "SOS Call 112",
      sosWhatsapp: "WhatsApp Live GPS",
      cancelRide: "Cancel Ride",
      bookAnotherRide: "Book Another Ride",
      tapSetPickup: "Tap: Pickup",
      tapSetDrop: "Tap: Drop",
      satelliteViewBtn: "Satellite",
      mapViewBtn: "Map",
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
      quickLocalStopsTitle: "Popular Local Villages & Stands (Tap for Drop)",
      localStopBadge: "📍 Local Stop",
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
      wakeLockOn: "Screen Awake ON",
      wakeLockOff: "Screen Normal",
      passZeroCommission: "0% Commission • Keep 100% of Every Fare",
      driverEarningsLabel: "Total Earnings",
      driverRidesCountLabel: "Completed",
      driverWalletLabel: "Wallet",
      updateDriverGps: "Update My GPS",
      downloadQrStickerBtn: "Download Toto QR Sticker (PNG)",
      driverCurrentRideTitle: "Current Active Ride",
      navPhasePickup: "Phase 1: Navigate to Pickup",
      navPhaseDrop: "Phase 2: Navigate to Drop",
      calculatingRouteMsg: "Calculating fastest route...",
      callPassenger: "Call Passenger",
      openMapsPickup: "Open Pickup in Google Maps",
      openMapsDrop: "Open Drop in Google Maps",
      enterOtpLabel: "Enter Passenger's 4-Digit Start OTP",
      startRideBtn: "Verify & Start Ride",
      completeRideBtn: "Complete Ride & Collect Fare",
      incomingRequestsTitle: "Incoming Ride Requests",
      dispatchRadiusHint: "Showing nearby {vehicle} rides within {km} km",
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
      adminLockHint: "Enter Admin PIN to manage fares, dispatch radius, drivers, UTRs, local stops, Google Maps key, and Firebase sync (Default: 1234).",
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
      adminTabStops: "Local Stops",
      adminTabFares: "Fares & Dispatch",
      adminTabFirebase: "Cloud & Maps",
      allRidesTitle: "All Rides",
      manageDriversTitle: "Manage Drivers",
      manageRechargesTitle: "UPI Pass & Wallet UTR Recharges",
      localStopsDirTitle: "Local Villages, Shops & Stands Directory",
      localStopsDirHint: "Add local villages, bazaars, shops, schools, hospitals, and Toto stands. They appear at the top of passenger search and as 1-tap quick chips.",
      tapMiniMapHint: "Tap map to pick exact village/stand pin",
      stopNameLabel: "Village / Bazaar / Shop / Stand Name",
      stopNamePlaceholder: "e.g. Amta Bus Stand / আমতা বাস স্ট্যান্ড",
      stopTagLabel: "Area / Subtitle (Optional)",
      stopTagPlaceholder: "e.g. Amta, Howrah",
      addLocalStopBtn: "+ Add Local Village / Stand",
      deleteBtn: "Delete",
      noStopsYet: "No local stops saved yet.",
      fareSettingsTitle: "Door-to-Door Fare, Dispatch & Pickup Charge Engine",
      smartDispatchHeading: "Nearby-Only Smart Ride Dispatch",
      dispatchRadiusLabel: "Nearby Dispatch Radius (km)",
      dispatchExpandLabel: "Auto-Expand 2x After 30s",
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
      saveSettingsBtn: "Save Fare & Dispatch Settings",
      driverGoogleMapsTitle: "Driver-Only Google Maps API Key (Optional)",
      driverGoogleMapsHint: "Loaded ONLY in driver.html AFTER a driver accepts a ride (never on index.html) to save quota. Leave blank to use free Leaflet + OSRM turn-by-turn navigation.",
      saveKeyBtn: "Save Key",
      firebaseSetupTitle: "Firebase Real-Time Cloud Sync",
      firebaseSetupHint: "Paste your Firebase Web Config JSON below to sync ziptoto_rides, ziptoto_drivers, ziptoto_recharges, and ziptoto_local_stops across all 3 pages (index.html, driver.html, admin.html).",
      connectFirebaseBtn: "Save & Connect Firebase",
      disconnectFirebaseBtn: "Use Offline Mode",
      resetDemoBtn: "Reset Demo Data",
      qrModalTitle: "Printable Toto QR Sticker",
      saveStickerPngBtn: "Download PNG Sticker",
      nearbyDriversCount: "{n} {vehicle} Drivers within {km} km",
      distancePickupBadge: "📍 {km} km away • Pickup Charge: ₹{charge}",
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
      noRequestsOnline: "No nearby ride requests within {km} km right now.",
      goOnlineToSee: "Go Online to start live GPS and receive nearby ride requests.",
      noRechargesYet: "No UTR recharge requests yet.",
      noPlacesFound: "No places found. Try tapping on the map or switch to Satellite view.",
      equationTemplate: "Ride Fare: ₹{ride} + Home Pickup Charge: ₹{pickup}{night} = Total: ₹{total}",
      nightPartTemplate: " + Night: ₹{night}",
      qrStickerHeadline: "Scan to Book a Toto from Home — ZipToto",
      qrStickerSub: "No App Download • Door-to-Door Pickup • Fair Price",
      qrStickerFooter: "Scan with Phone Camera / Google Lens / Paytm / GPay",
      toastRideBooked: "Ride booked! Share OTP {otp} with your driver at pickup.",
      toastRideAccepted: "Ride accepted! Live navigation started to Pickup.",
      toastOtpWrong: "Incorrect OTP. Ask the passenger for the 4-digit Start OTP.",
      toastRideStarted: "OTP verified! Navigating to Drop location.",
      toastRideCompleted: "Ride completed! Collect ₹{fare} ({pay}).",
      toastRideCancelled: "Ride cancelled.",
      toastSettingsSaved: "Fare & dispatch settings saved!",
      toastMapsKeySaved: "Driver-only Google Maps API key saved!",
      toastStopAdded: "Local village / stand added to directory!",
      toastStopDeleted: "Local stop removed.",
      toastDriverRegistered: "Driver registered with 30-Day Free Trial! Approve in Admin Office.",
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
      driverAppTag: "ক্যাপ্টেন",
      driverAppSubtitle: "0% কমিশন ড্রাইভার পার্টনার",
      adminAppTag: "অ্যাডমিন অফিস",
      activeRideTitle: "আপনার বর্তমান রাইড",
      rideOtpLabel: "রাইড OTP",
      pickupLabel: "পিকআপ লোকেশন",
      dropLabel: "ড্রপ লোকেশন",
      verifiedDriver: "অ্যাডমিন ভেরিফাইড",
      callDriver: "ড্রাইভারকে কল করুন",
      liveArrowTrackingHint: "নিচের ম্যাপে ড্রাইভারের লাইভ অ্যারো চলছে",
      waitingDriverMsg: "কাছাকাছি ভেরিফাইড ড্রাইভার আপনার রাইড অ্যাক্সেপ্ট করার অপেক্ষায়...",
      safetyTitle: "যাত্রী সুরক্ষা ও SOS",
      sosCall112: "SOS কল 112",
      sosWhatsapp: "WhatsApp লাইভ GPS",
      cancelRide: "রাইড বাতিল করুন",
      bookAnotherRide: "নতুন রাইড বুক করুন",
      tapSetPickup: "ট্যাপ: পিকআপ",
      tapSetDrop: "ট্যাপ: ড্রপ",
      satelliteViewBtn: "স্যাটেলাইট",
      mapViewBtn: "ম্যাপ",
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
      quickLocalStopsTitle: "জনপ্রিয় লোকাল গ্রাম ও টোটো স্ট্যান্ড (ড্রপ দিতে ট্যাপ করুন)",
      localStopBadge: "📍 লোকাল স্টপ",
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
      wakeLockOn: "স্ক্রিন চালু আছে",
      wakeLockOff: "স্ক্রিন সাধারণ",
      passZeroCommission: "0% কমিশন • প্রতিটি ভাড়ার 100% আপনার",
      driverEarningsLabel: "মোট আয়",
      driverRidesCountLabel: "সম্পন্ন রাইড",
      driverWalletLabel: "ওয়ালেট",
      updateDriverGps: "আমার GPS আপডেট",
      downloadQrStickerBtn: "টোটো QR স্টিকার ডাউনলোড (PNG)",
      driverCurrentRideTitle: "বর্তমান অ্যাক্টিভ রাইড",
      navPhasePickup: "ধাপ 1: পিকআপে যান",
      navPhaseDrop: "ধাপ 2: ড্রপ লোকেশনে যান",
      calculatingRouteMsg: "সবচেয়ে দ্রুত রাস্তা খোঁজা হচ্ছে...",
      callPassenger: "যাত্রীকে কল করুন",
      openMapsPickup: "পিকআপ Google Maps-এ খুলুন",
      openMapsDrop: "ড্রপ Google Maps-এ খুলুন",
      enterOtpLabel: "যাত্রীর 4-সংখ্যার OTP লিখুন",
      startRideBtn: "OTP যাচাই ও রাইড শুরু",
      completeRideBtn: "রাইড সম্পূর্ণ করুন ও ভাড়া নিন",
      incomingRequestsTitle: "নতুন রাইড রিকোয়েস্ট",
      dispatchRadiusHint: "{km} km-এর মধ্যে কাছাকাছি {vehicle} রাইড দেখানো হচ্ছে",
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
      adminLockHint: "ভাড়া, ডিসপ্যাচ রেডিয়াস, ড্রাইভার, UTR, লোকাল স্টপ এবং Firebase পরিচালনা করতে PIN দিন (ডিফল্ট: 1234)।",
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
      adminTabStops: "লোকাল স্টপ",
      adminTabFares: "ভাড়া ও ডিসপ্যাচ",
      adminTabFirebase: "ক্লাউড ও ম্যাপ",
      allRidesTitle: "সকল রাইড",
      manageDriversTitle: "ড্রাইভার পরিচালনা",
      manageRechargesTitle: "UPI পাস ও ওয়ালেট UTR রিচার্জ",
      localStopsDirTitle: "লোকাল গ্রাম, দোকান ও টোটো স্ট্যান্ড ডিরেক্টরি",
      localStopsDirHint: "লোকাল গ্রাম, বাজার, দোকান, স্কুল, হাসপাতাল ও টোটো স্ট্যান্ড যোগ করুন। এগুলো যাত্রীদের সার্চের উপরে দেখাবে।",
      tapMiniMapHint: "সঠিক গ্রাম বা স্ট্যান্ড বাছতে ম্যাপে ট্যাপ করুন",
      stopNameLabel: "গ্রাম / বাজার / দোকান / স্ট্যান্ডের নাম",
      stopNamePlaceholder: "যেমন: আমতা বাস স্ট্যান্ড / Amta Bus Stand",
      stopTagLabel: "এলাকা / বিবরণ (ঐচ্ছিক)",
      stopTagPlaceholder: "যেমন: আমতা, হাওড়া",
      addLocalStopBtn: "+ লোকাল গ্রাম / স্ট্যান্ড যোগ করুন",
      deleteBtn: "মুছুন",
      noStopsYet: "এখনো কোনো লোকাল স্টপ সেভ করা হয়নি।",
      fareSettingsTitle: "ডোর-টু-ডোর ভাড়া, ডিসপ্যাচ ও পিকআপ চার্জ সেটিংস",
      smartDispatchHeading: "কাছাকাছি ড্রাইভার স্মার্ট ডিসপ্যাচ",
      dispatchRadiusLabel: "কাছাকাছি ডিসপ্যাচ রেডিয়াস (km)",
      dispatchExpandLabel: "30 সেকেন্ড পর 2x রেডিয়াস বাড়বে",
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
      saveSettingsBtn: "ভাড়া ও ডিসপ্যাচ সেটিংস সেভ করুন",
      driverGoogleMapsTitle: "ড্রাইভার-অনলি Google Maps API Key (ঐচ্ছিক)",
      driverGoogleMapsHint: "কোটা বাঁচাতে শুধুমাত্র driver.html-এ রাইড অ্যাক্সেপ্ট করার পর লোড হবে (index.html-এ নয়)। খালি রাখলে ফ্রি Leaflet + OSRM চলবে।",
      saveKeyBtn: "Key সেভ করুন",
      firebaseSetupTitle: "Firebase রিয়েল-টাইম ক্লাউড সিঙ্ক",
      firebaseSetupHint: "সব 3টি পেজে (index.html, driver.html, admin.html) ziptoto_rides, ziptoto_drivers, ziptoto_recharges এবং ziptoto_local_stops লাইভ সিঙ্ক করতে Firebase Web Config JSON পেস্ট করুন।",
      connectFirebaseBtn: "সেভ ও Firebase কানেক্ট",
      disconnectFirebaseBtn: "অফলাইন মোড চালু করুন",
      resetDemoBtn: "ডেমো ডেটা রিসেট",
      qrModalTitle: "প্রিন্টেবল টোটো QR স্টিকার",
      saveStickerPngBtn: "PNG স্টিকার ডাউনলোড করুন",
      nearbyDriversCount: "{km} km-এর মধ্যে {n} জন {vehicle} ড্রাইভার",
      distancePickupBadge: "📍 {km} km দূরে • পিকআপ চার্জ: ₹{charge}",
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
      noRequestsOnline: "{km} km-এর মধ্যে এই মুহূর্তে কোনো রাইড রিকোয়েস্ট নেই।",
      goOnlineToSee: "লাইভ GPS চালু করতে এবং কাছের রাইড পেতে অনলাইন হোন।",
      noRechargesYet: "এখনো কোনো UTR রিচার্জ নেই।",
      noPlacesFound: "কোনো জায়গা পাওয়া যায়নি। ম্যাপে ট্যাপ করুন বা স্যাটেলাইট ভিউ দেখুন।",
      equationTemplate: "রাইড ভাড়া: ₹{ride} + বাড়ি পিকআপ চার্জ: ₹{pickup}{night} = মোট: ₹{total}",
      nightPartTemplate: " + নাইট: ₹{night}",
      qrStickerHeadline: "বাড়ি থেকে টোটো ডাকতে স্ক্যান করুন — ZipToto",
      qrStickerSub: "অ্যাপ ডাউনলোড ছাড়াই • বাড়ি থেকে পিকআপ • সঠিক ভাড়া",
      qrStickerFooter: "ফোন ক্যামেরা / Google Lens / Paytm / GPay দিয়ে স্ক্যান করুন",
      toastRideBooked: "রাইড বুক হয়েছে! পিকআপে ড্রাইভারকে OTP {otp} বলুন।",
      toastRideAccepted: "রাইড অ্যাক্সেপ্ট হয়েছে! পিকআপের লাইভ নেভিগেশন শুরু হয়েছে।",
      toastOtpWrong: "ভুল OTP! যাত্রীর কাছ থেকে 4-সংখ্যার OTP জেনে নিন।",
      toastRideStarted: "OTP যাচাই সফল! ড্রপের রাস্তা দেখানো হচ্ছে।",
      toastRideCompleted: "রাইড সম্পন্ন! ₹{fare} ({pay}) সংগ্রহ করুন।",
      toastRideCancelled: "রাইড বাতিল করা হয়েছে।",
      toastSettingsSaved: "ভাড়া ও ডিসপ্যাচ সেটিংস সেভ হয়েছে!",
      toastMapsKeySaved: "ড্রাইভার Google Maps API Key সেভ হয়েছে!",
      toastStopAdded: "লোকাল গ্রাম / স্ট্যান্ড ডিরেক্টরিতে যোগ হয়েছে!",
      toastStopDeleted: "লোকাল স্টপ মুছে ফেলা হয়েছে।",
      toastDriverRegistered: "30 দিনের ফ্রি ট্রায়ালসহ রেজিস্ট্রেশন সম্পন্ন! অ্যাডমিন অফিস থেকে অ্যাপ্রুভ করুন।",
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
      driverAppTag: "कैप्टन",
      driverAppSubtitle: "0% कमीशन ड्राइवर पार्टनर",
      adminAppTag: "एडमिन ऑफिस",
      activeRideTitle: "आपकी एक्टिव राइड",
      rideOtpLabel: "स्टार्ट OTP",
      pickupLabel: "पिकअप लोकेशन",
      dropLabel: "ड्रॉप लोकेशन",
      verifiedDriver: "एडमिन वेरिफाइड",
      callDriver: "ड्राइवर को कॉल करें",
      liveArrowTrackingHint: "नीचे मैप पर लाइव वाहन ऐरो चल रहा है",
      waitingDriverMsg: "नज़दीकी वेरिफाइड ड्राइवर के राइड स्वीकार करने का इंतज़ार...",
      safetyTitle: "यात्री सुरक्षा और SOS",
      sosCall112: "SOS कॉल 112",
      sosWhatsapp: "WhatsApp लाइव GPS",
      cancelRide: "राइड रद्द करें",
      bookAnotherRide: "नई राइड बुक करें",
      tapSetPickup: "टैप: पिकअप",
      tapSetDrop: "टैप: ड्रॉप",
      satelliteViewBtn: "सैटेलाइट",
      mapViewBtn: "मैप",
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
      quickLocalStopsTitle: "प्रमुख लोकल गांव और टोटो स्टैंड (ड्रॉप हेतु टैप करें)",
      localStopBadge: "📍 लोकल स्टॉप",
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
      wakeLockOn: "स्क्रीन ऑन लॉक",
      wakeLockOff: "स्क्रीन सामान्य",
      passZeroCommission: "0% कमीशन • हर किराये का 100% आपका",
      driverEarningsLabel: "कुल कमाई",
      driverRidesCountLabel: "पूर्ण राइड्स",
      driverWalletLabel: "वॉलेट",
      updateDriverGps: "मेरा GPS अपडेट करें",
      downloadQrStickerBtn: "टोटो QR स्टिकर डाउनलोड (PNG)",
      driverCurrentRideTitle: "वर्तमान एक्टिव राइड",
      navPhasePickup: "चरण 1: पिकअप पर जाएं",
      navPhaseDrop: "चरण 2: ड्रॉप पर जाएं",
      calculatingRouteMsg: "सबसे तेज़ रास्ता खोजा जा रहा है...",
      callPassenger: "यात्री को कॉल करें",
      openMapsPickup: "पिकअप Google Maps में खोलें",
      openMapsDrop: "ड्रॉप Google Maps में खोलें",
      enterOtpLabel: "यात्री का 4-अंक का स्टार्ट OTP दर्ज करें",
      startRideBtn: "OTP सत्यापित करें और राइड शुरू करें",
      completeRideBtn: "राइड पूरी करें और किराया लें",
      incomingRequestsTitle: "नई राइड रिक्वेस्ट",
      dispatchRadiusHint: "{km} km के भीतर नज़दीकी {vehicle} राइड्स दिख रही हैं",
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
      adminLockHint: "किराया, डिस्पैच रेडियस, ड्राइवर, UTR, लोकल स्टॉप और Firebase मैनेज करने के लिए PIN दर्ज करें (डिफ़ॉल्ट: 1234)।",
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
      adminTabStops: "लोकल स्टॉप",
      adminTabFares: "किराया व डिस्पैच",
      adminTabFirebase: "क्लाउड व मैप",
      allRidesTitle: "सभी राइड्स",
      manageDriversTitle: "ड्राइवर प्रबंधन",
      manageRechargesTitle: "UPI पास और वॉलेट UTR रिचार्ज",
      localStopsDirTitle: "लोकल गांव, दुकान और टोटो स्टैंड डायरेक्टरी",
      localStopsDirHint: "लोकल गांव, बाज़ार, दुकान, स्कूल, अस्पताल और टोटो स्टैंड जोड़ें। ये यात्री सर्च में सबसे ऊपर दिखेंगे।",
      tapMiniMapHint: "सटीक गांव/स्टैंड चुनने के लिए मैप पर टैप करें",
      stopNameLabel: "गांव / बाज़ार / दुकान / स्टैंड का नाम",
      stopNamePlaceholder: "जैसे: अमटा बस स्टैंड / Amta Bus Stand",
      stopTagLabel: "क्षेत्र / उपशीर्षक (वैकल्पिक)",
      stopTagPlaceholder: "जैसे: अमटा, हावड़ा",
      addLocalStopBtn: "+ लोकल गांव / स्टैंड जोड़ें",
      deleteBtn: "हटाएं",
      noStopsYet: "अभी तक कोई लोकल स्टॉप सेव नहीं है।",
      fareSettingsTitle: "डोर-टू-डोर किराया, डिस्पैच और पिकअप चार्ज इंजन",
      smartDispatchHeading: "नज़दीकी ड्राइवर स्मार्ट डिस्पैच",
      dispatchRadiusLabel: "नज़दीकी डिस्पैच रेडियस (km)",
      dispatchExpandLabel: "30 सेकंड बाद 2x ऑटो-विस्तार",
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
      saveSettingsBtn: "किराया व डिस्पैच सेटिंग्स सेव करें",
      driverGoogleMapsTitle: "ड्राइवर-ओनली Google Maps API Key (वैकल्पिक)",
      driverGoogleMapsHint: "कोटा बचाने के लिए केवल driver.html में राइड स्वीकार होने पर लोड होता है (index.html पर नहीं)। खाली छोड़ने पर फ्री Leaflet + OSRM चलेगा।",
      saveKeyBtn: "Key सेव करें",
      firebaseSetupTitle: "Firebase रीयल-टाइम क्लाउड सिंक",
      firebaseSetupHint: "सभी 3 पेजों (index.html, driver.html, admin.html) पर ziptoto_rides, ziptoto_drivers, ziptoto_recharges और ziptoto_local_stops लाइव सिंक करने के लिए Firebase Web Config JSON पेस्ट करें।",
      connectFirebaseBtn: "सेव और Firebase कनेक्ट",
      disconnectFirebaseBtn: "ऑफ़लाइन मोड उपयोग करें",
      resetDemoBtn: "डेमो डेटा रीसेट",
      qrModalTitle: "प्रिंटेबल टोटो QR स्टिकर",
      saveStickerPngBtn: "PNG स्टिकर डाउनलोड करें",
      nearbyDriversCount: "{km} km के भीतर {n} {vehicle} ड्राइवर",
      distancePickupBadge: "📍 {km} km दूर • पिकअप चार्ज: ₹{charge}",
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
      noRequestsOnline: "{km} km के भीतर अभी कोई नई राइड रिक्वेस्ट नहीं है।",
      goOnlineToSee: "लाइव GPS शुरू करने और नज़दीकी राइड पाने हेतु ऑनलाइन हों।",
      noRechargesYet: "अभी तक कोई UTR रिचार्ज नहीं है।",
      noPlacesFound: "कोई स्थान नहीं मिला। मैप पर टैप करें या सैटेलाइट व्यू देखें।",
      equationTemplate: "राइड किराया: ₹{ride} + होम पिकअप चार्ज: ₹{pickup}{night} = कुल: ₹{total}",
      nightPartTemplate: " + नाइट: ₹{night}",
      qrStickerHeadline: "घर से टोटो बुक करने के लिए स्कैन करें — ZipToto",
      qrStickerSub: "बिना ऐप डाउनलोड • घर से पिकअप • पारदर्शी किराया",
      qrStickerFooter: "फ़ोन कैमरा / Google Lens / Paytm / GPay से स्कैन करें",
      toastRideBooked: "राइड बुक हो गई! पिकअप पर ड्राइवर को OTP {otp} बताएं।",
      toastRideAccepted: "राइड स्वीकार हुई! पिकअप के लिए लाइव नेविगेशन शुरू।",
      toastOtpWrong: "गलत OTP! यात्री से 4-अंक का स्टार्ट OTP पूछें।",
      toastRideStarted: "OTP सत्यापित! ड्रॉप लोकेशन के लिए नेविगेशन शुरू।",
      toastRideCompleted: "राइड पूरी हुई! ₹{fare} ({pay}) प्राप्त करें।",
      toastRideCancelled: "राइड रद्द कर दी गई।",
      toastSettingsSaved: "किराया व डिस्पैच सेटिंग्स सेव हो गईं!",
      toastMapsKeySaved: "ड्राइवर Google Maps API Key सेव हो गई!",
      toastStopAdded: "लोकल गांव / स्टैंड डायरेक्टरी में जुड़ गया!",
      toastStopDeleted: "लोकल स्टॉप हटाया गया।",
      toastDriverRegistered: "30-दिन फ्री ट्रायल के साथ रजिस्ट्रेशन पूरा! एडमिन ऑफिस में अप्रूव करें।",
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

  // ===================== 2. STORAGE KEYS & SEED DATA =====================
  const STORAGE_KEYS = {
    LANG: "ziptoto_lang_v1",
    CONFIG: "ziptoto_config_v1",
    DRIVERS: "ziptoto_drivers_v1",
    RIDES: "ziptoto_rides_v1",
    RECHARGES: "ziptoto_recharges_v1",
    LOCAL_STOPS: "ziptoto_local_stops_v1",
    PASSENGER: "ziptoto_passenger_v1",
    ACTIVE_DRIVER: "ziptoto_active_driver_v1",
    FIREBASE_CFG: "ziptoto_firebase_cfg_v1"
  };

  const DEFAULT_CENTER = { lat: 22.5762, lng: 88.0127 }; // Amta, Howrah, West Bengal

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
      dispatchRadiusKm: 3,
      dispatchAutoExpand: true,
      googleMapsApiKey: "",
      billingMode: "pass",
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
        vehicleNo: "WB-12-TT-2041",
        approved: true,
        online: true,
        lat: 22.5785,
        lng: 88.0148,
        heading: 45,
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
        vehicleNo: "WB-12-AU-8812",
        approved: true,
        online: false,
        lat: 22.5712,
        lng: 88.0065,
        heading: 180,
        trialEndAt: Date.now() - 86400000,
        passExpiryAt: 0,
        walletBalance: 0,
        earnings: 1280,
        completedRides: 24,
        createdAt: Date.now() - 32 * 86400000
      }
    ];
  }

  function getSeedLocalStops() {
    return [
      { id: "stop_1", name: "Amta Bus Stand / আমতা বাস স্ট্যান্ড", tag: "Amta, Howrah", lat: 22.5762, lng: 88.0127 },
      { id: "stop_2", name: "Amta Railway Station / আমতা স্টেশন", tag: "Amta, Howrah", lat: 22.5818, lng: 88.0109 },
      { id: "stop_3", name: "Amta Rural Hospital / আমতা হাসপাতাল", tag: "Amta, Howrah", lat: 22.5734, lng: 88.0165 },
      { id: "stop_4", name: "Amta Main Bazaar / আমতা বাজার", tag: "Amta, Howrah", lat: 22.5750, lng: 88.0112 }
    ];
  }

  // ===================== 3. APPLICATION STATE =====================
  const APP_ROLE = (document.body && document.body.dataset.appRole) || "passenger";

  const state = {
    role: APP_ROLE,
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || "en",
    adminUnlocked: false,
    adminTab: "rides",
    config: Object.assign(getDefaultConfig(), loadJSON(STORAGE_KEYS.CONFIG, {})),
    drivers: loadJSON(STORAGE_KEYS.DRIVERS, null) || getSeedDrivers(),
    rides: loadJSON(STORAGE_KEYS.RIDES, []),
    recharges: loadJSON(STORAGE_KEYS.RECHARGES, []),
    localStops: loadJSON(STORAGE_KEYS.LOCAL_STOPS, null) || getSeedLocalStops(),
    activeDriverId: localStorage.getItem(STORAGE_KEYS.ACTIVE_DRIVER) || "drv_1",
    passenger: loadJSON(STORAGE_KEYS.PASSENGER, { name: "", phone: "" }),
    booking: {
      pickup: { lat: 22.5762, lng: 88.0127, label: "Amta Bus Stand" },
      drop: { lat: 22.5818, lng: 88.0109, label: "Amta Railway Station" },
      distanceKm: 1.2,
      etaMin: 6,
      routeSource: "Haversine",
      vehicle: "toto_reserve",
      seats: 1,
      paymentMethod: "cash",
      emptyPickupKm: 0.4,
      manualPickupKm: false
    },
    mapMode: "pickup",
    mapLayerMode: "osm",
    map: null,
    osmLayer: null,
    satLayer: null,
    pickupMarker: null,
    dropMarker: null,
    routeLayer: null,
    passengerDriverArrowMarker: null,
    // Admin mini-map
    adminMap: null,
    adminOsmLayer: null,
    adminSatLayer: null,
    adminMapLayerMode: "osm",
    adminStopMarker: null,
    // Driver Live Navigation & Continuous GPS + Wake Lock
    driverNav: {
      engine: null, // "google" | "leaflet"
      activeRideKey: null,
      gmap: null,
      gDirectionsService: null,
      gDirectionsRenderer: null,
      gArrowMarker: null,
      lmap: null,
      lMainRoute: null,
      lAltRoute: null,
      lDestMarker: null,
      lArrowMarker: null,
      lastRouteFetchAt: 0
    },
    gpsTracker: {
      watchId: null,
      startedAt: 0,
      lastSyncAt: 0,
      timerInterval: null,
      wakeLock: null
    },
    firebase: {
      connected: false,
      db: null,
      unsubs: []
    }
  };

  if (!localStorage.getItem(STORAGE_KEYS.DRIVERS)) saveJSON(STORAGE_KEYS.DRIVERS, state.drivers);
  if (!localStorage.getItem(STORAGE_KEYS.CONFIG)) saveJSON(STORAGE_KEYS.CONFIG, state.config);
  if (!localStorage.getItem(STORAGE_KEYS.LOCAL_STOPS)) saveJSON(STORAGE_KEYS.LOCAL_STOPS, state.localStops);

  // ===================== 4. HELPERS =====================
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
    } catch (_) {}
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

  function computeBearingDeg(lat1, lng1, lat2, lng2) {
    const toRad = function (deg) { return (deg * Math.PI) / 180; };
    const toDeg = function (rad) { return (rad * 180) / Math.PI; };
    const dLng = toRad(lng2 - lng1);
    const y = Math.sin(dLng) * Math.cos(toRad(lat2));
    const x =
      Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
      Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLng);
    return (toDeg(Math.atan2(y, x)) + 360) % 360;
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

  function rideVehicleToDriverCategory(rideVehicle) {
    if (rideVehicle === "toto_reserve" || rideVehicle === "toto_shared") return "toto";
    return rideVehicle;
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

  function getShortVehicleGroupLabel(vKey) {
    const cat = rideVehicleToDriverCategory(vKey);
    if (cat === "toto") return "Toto";
    if (cat === "bike") return "Bike";
    if (cat === "auto") return "Auto";
    return "Car";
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

  function getCustomerAppUrl() {
    try {
      return new URL("./index.html", window.location.href).href;
    } catch (_) {
      return window.location.href;
    }
  }

  function createSvgArrowDivIcon(headingDeg) {
    const rot = Math.round(Number(headingDeg) || 0);
    return window.L.divIcon({
      className: "zt-arrow-pin",
      html:
        '<div style="width:34px;height:34px;display:flex;align-items:center;justify-content:center;transform:rotate(' +
        rot +
        'deg);transition:transform 0.35s linear;">' +
        '<svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="16" cy="16" r="14" fill="#FFFFFF" stroke="#059669" stroke-width="2.5"/>' +
        '<path d="M16 5L23 23L16 19.2L9 23L16 5Z" fill="#059669"/>' +
        "</svg></div>",
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });
  }

  function formatDurationHMS(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return hrs + ":" + mins + ":" + secs;
  }

  // ===================== 5. EXACT FARE, EMPTY PICKUP & NEARBY DISPATCH ENGINE =====================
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
      if (d > c.baseKm && d <= c.midKm) perSeat = c.mid;
      else if (d > c.midKm) perSeat = c.mid + (d - c.midKm) * c.perKm;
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
    return {
      rideFare: rideFare,
      pickupCharge: pickupCharge,
      nightActive: nightActive,
      nightCharge: nightCharge,
      totalFare: rideFare + pickupCharge + nightCharge
    };
  }

  function getNearbyOnlineDriversForVehicle(pickupLat, pickupLng, rideVehicle) {
    const radiusKm = Math.max(0.5, Number(state.config.dispatchRadiusKm) || 3);
    const targetCat = rideVehicleToDriverCategory(rideVehicle);
    return state.drivers.filter(function (d) {
      if (!d.approved || !d.online) return false;
      if (d.vehicleType !== targetCat) return false;
      if (typeof d.lat !== "number" || typeof d.lng !== "number") return false;
      const dist = haversineKm(d.lat, d.lng, pickupLat, pickupLng);
      return dist <= radiusKm;
    });
  }

  function estimateNearestOnlineDriverKm() {
    const p = state.booking.pickup;
    const targetCat = rideVehicleToDriverCategory(state.booking.vehicle);
    const matchingOnline = state.drivers.filter(function (d) {
      return d.approved && d.online && d.vehicleType === targetCat && typeof d.lat === "number";
    });
    const pool = matchingOnline.length
      ? matchingOnline
      : state.drivers.filter(function (d) {
          return d.approved && d.online && typeof d.lat === "number";
        });
    if (!pool.length) return 1.5;
    let minKm = Infinity;
    pool.forEach(function (d) {
      const km = haversineKm(d.lat, d.lng, p.lat, p.lng);
      if (km < minKm) minKm = km;
    });
    return Math.min(8, Math.max(0, Math.round(minKm * 10) / 10));
  }

  function getActiveDispatchRadiusForRide(ride) {
    const baseRadius = Math.max(0.5, Number(state.config.dispatchRadiusKm) || 3);
    if (!state.config.dispatchAutoExpand) return { radiusKm: baseRadius, expanded: false };
    const ageMs = Date.now() - (ride.createdAt || Date.now());
    if (ageMs >= 30000) {
      return { radiusKm: baseRadius * 2, expanded: true };
    }
    return { radiusKm: baseRadius, expanded: false };
  }

  function getFilteredNearbyRequestsForDriver(drv) {
    if (!drv || !drv.online) return [];
    const dLat = typeof drv.lat === "number" ? drv.lat : DEFAULT_CENTER.lat;
    const dLng = typeof drv.lng === "number" ? drv.lng : DEFAULT_CENTER.lng;

    const matched = [];
    state.rides.forEach(function (r) {
      if (r.status !== "pending") return;
      if (rideVehicleToDriverCategory(r.vehicle) !== drv.vehicleType) return;
      const distKm = Math.round(haversineKm(dLat, dLng, r.pickup.lat, r.pickup.lng) * 10) / 10;
      const disp = getActiveDispatchRadiusForRide(r);
      if (distKm <= disp.radiusKm) {
        matched.push({
          ride: r,
          distKm: distKm,
          pickupCharge: computeEmptyPickupCharge(distKm),
          expanded: disp.expanded
        });
      }
    });

    matched.sort(function (a, b) {
      return a.distKm - b.distKm;
    });
    return matched;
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
    saveJSON(STORAGE_KEYS.LOCAL_STOPS, state.localStops);
    saveJSON(STORAGE_KEYS.PASSENGER, state.passenger);
    localStorage.setItem(STORAGE_KEYS.ACTIVE_DRIVER, state.activeDriverId);
  }

  function syncDocToCloud(collectionName, docId, data) {
    if (!state.firebase.connected || !state.firebase.db) return;
    try {
      state.firebase.db.collection(collectionName).doc(String(docId)).set(data, { merge: true });
    } catch (_) {}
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

      const app =
        window.firebase.apps && window.firebase.apps.length
          ? window.firebase.apps[0]
          : window.firebase.initializeApp(cfgObj);

      const db = app.firestore();
      state.firebase.db = db;
      state.firebase.connected = true;
      updateSyncStatusUI();

      const uRides = db.collection("ziptoto_rides").onSnapshot(function (snap) {
        const list = [];
        snap.forEach(function (doc) { list.push(doc.data()); });
        list.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
        state.rides = list;
        saveJSON(STORAGE_KEYS.RIDES, state.rides);
        renderCurrentRole();
      });

      const uDrivers = db.collection("ziptoto_drivers").onSnapshot(function (snap) {
        if (snap.empty) {
          state.drivers.forEach(function (d) { syncDocToCloud("ziptoto_drivers", d.id, d); });
          return;
        }
        const list = [];
        snap.forEach(function (doc) { list.push(doc.data()); });
        state.drivers = list;
        saveJSON(STORAGE_KEYS.DRIVERS, state.drivers);
        renderCurrentRole();
      });

      const uRecharges = db.collection("ziptoto_recharges").onSnapshot(function (snap) {
        const list = [];
        snap.forEach(function (doc) { list.push(doc.data()); });
        list.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
        state.recharges = list;
        saveJSON(STORAGE_KEYS.RECHARGES, state.recharges);
        renderCurrentRole();
      });

      const uStops = db.collection("ziptoto_local_stops").onSnapshot(function (snap) {
        if (snap.empty) {
          state.localStops.forEach(function (st) { syncDocToCloud("ziptoto_local_stops", st.id, st); });
          return;
        }
        const list = [];
        snap.forEach(function (doc) { list.push(doc.data()); });
        state.localStops = list;
        saveJSON(STORAGE_KEYS.LOCAL_STOPS, state.localStops);
        renderCurrentRole();
      });

      const uConfig = db.collection("ziptoto_config").doc("main").onSnapshot(function (doc) {
        if (doc.exists) {
          state.config = Object.assign(getDefaultConfig(), doc.data());
          saveJSON(STORAGE_KEYS.CONFIG, state.config);
          renderCurrentRole();
        } else {
          syncDocToCloud("ziptoto_config", "main", state.config);
        }
      });

      state.firebase.unsubs = [uRides, uDrivers, uRecharges, uStops, uConfig];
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
    if (badge) {
      badge.textContent = state.firebase.connected ? t("syncCloud") : t("syncLocal");
      badge.classList.toggle("online", state.firebase.connected);
      badge.classList.toggle("offline", !state.firebase.connected);
    }
    const msg = $("firebaseStatusMsg");
    if (msg) {
      msg.textContent = state.firebase.connected
        ? "Mode: Firebase Firestore Live Sync (ziptoto_rides, ziptoto_drivers, ziptoto_recharges, ziptoto_local_stops)"
        : "Mode: LocalStorage Offline Demo (Cross-Page Sync Enabled)";
    }
  }

  window.addEventListener("storage", function (e) {
    if (e.key === STORAGE_KEYS.FIREBASE_CFG) {
      const cfg = loadJSON(STORAGE_KEYS.FIREBASE_CFG, null);
      if (cfg) initFirebaseFromConfig(cfg, true);
      else detachFirebaseListeners();
      return;
    }
    if (state.firebase.connected) return;
    if (e.key === STORAGE_KEYS.RIDES) {
      state.rides = loadJSON(STORAGE_KEYS.RIDES, []);
      renderCurrentRole();
    } else if (e.key === STORAGE_KEYS.DRIVERS) {
      state.drivers = loadJSON(STORAGE_KEYS.DRIVERS, getSeedDrivers());
      renderCurrentRole();
    } else if (e.key === STORAGE_KEYS.RECHARGES) {
      state.recharges = loadJSON(STORAGE_KEYS.RECHARGES, []);
      renderCurrentRole();
    } else if (e.key === STORAGE_KEYS.LOCAL_STOPS) {
      state.localStops = loadJSON(STORAGE_KEYS.LOCAL_STOPS, getSeedLocalStops());
      renderCurrentRole();
    } else if (e.key === STORAGE_KEYS.CONFIG) {
      state.config = Object.assign(getDefaultConfig(), loadJSON(STORAGE_KEYS.CONFIG, {}));
      renderCurrentRole();
    }
  });

  // ===================== 8. PASSENGER LEAFLET MAP + SATELLITE + LIVE DRIVER ARROW + 3-LAYER SEARCH =====================
  function createTileLayers() {
    const osm = window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap"
    });
    const sat = window.L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19, attribution: "&copy; Esri World Imagery" }
    );
    return { osm: osm, sat: sat };
  }

  function initPassengerMap() {
    const mapEl = $("rideMap");
    if (!mapEl || typeof window.L === "undefined") {
      updateRouteMetricsUI();
      return;
    }

    state.map = window.L.map("rideMap", {
      center: [DEFAULT_CENTER.lat, DEFAULT_CENTER.lng],
      zoom: 14,
      zoomControl: true
    });

    const layers = createTileLayers();
    state.osmLayer = layers.osm;
    state.satLayer = layers.sat;
    state.osmLayer.addTo(state.map);

    const pickupIcon = window.L.divIcon({
      className: "zt-pin",
      html: '<div style="width:16px;height:16px;border-radius:50%;background:#059669;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    const dropIcon = window.L.divIcon({
      className: "zt-pin",
      html: '<div style="width:16px;height:16px;border-radius:4px;background:#18181B;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>',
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
    syncPassengerMovingDriverArrow();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          setLocationPoint("pickup", lat, lng, null);
          if (state.map) state.map.setView([lat, lng], 15);
          reverseGeocode(lat, lng, "pickup");
        },
        function () {},
        { enableHighAccuracy: false, timeout: 5000 }
      );
    }
  }

  function syncPassengerMovingDriverArrow() {
    if (state.role !== "passenger" || !state.map || typeof window.L === "undefined") return;
    const activeRide = state.rides.find(function (r) {
      return (r.status === "accepted" || r.status === "in_progress") && r.driverId;
    });
    const drv = activeRide
      ? state.drivers.find(function (d) { return d.id === activeRide.driverId; })
      : null;

    if (!drv || typeof drv.lat !== "number" || typeof drv.lng !== "number") {
      if (state.passengerDriverArrowMarker) {
        state.map.removeLayer(state.passengerDriverArrowMarker);
        state.passengerDriverArrowMarker = null;
      }
      return;
    }

    const icon = createSvgArrowDivIcon(drv.heading || 0);
    if (!state.passengerDriverArrowMarker) {
      state.passengerDriverArrowMarker = window.L.marker([drv.lat, drv.lng], {
        icon: icon,
        zIndexOffset: 900
      }).addTo(state.map);
    } else {
      state.passengerDriverArrowMarker.setLatLng([drv.lat, drv.lng]);
      state.passengerDriverArrowMarker.setIcon(icon);
    }
  }

  function togglePassengerMapLayer() {
    if (!state.map || !state.osmLayer || !state.satLayer) return;
    const btn = $("mapLayerToggleBtn");
    if (state.mapLayerMode === "osm") {
      state.map.removeLayer(state.osmLayer);
      state.satLayer.addTo(state.map);
      state.mapLayerMode = "satellite";
      if (btn) btn.textContent = t("mapViewBtn");
    } else {
      state.map.removeLayer(state.satLayer);
      state.osmLayer.addTo(state.map);
      state.mapLayerMode = "osm";
      if (btn) btn.textContent = t("satelliteViewBtn");
    }
  }

  function setLocationPoint(type, lat, lng, label) {
    const cleanLat = Number(Number(lat).toFixed(5));
    const cleanLng = Number(Number(lng).toFixed(5));
    state.booking[type].lat = cleanLat;
    state.booking[type].lng = cleanLng;
    state.booking[type].label = label || cleanLat + ", " + cleanLng;

    if (type === "pickup") {
      if ($("pickupInput")) $("pickupInput").value = state.booking.pickup.label;
      if (state.pickupMarker) state.pickupMarker.setLatLng([cleanLat, cleanLng]);
      if (!state.booking.manualPickupKm) {
        state.booking.emptyPickupKm = estimateNearestOnlineDriverKm();
        if ($("emptyPickupSlider")) $("emptyPickupSlider").value = state.booking.emptyPickupKm;
      }
    } else {
      if ($("dropInput")) $("dropInput").value = state.booking.drop.label;
      if (state.dropMarker) state.dropMarker.setLatLng([cleanLat, cleanLng]);
    }
    calculateRoadRoute();
  }

  async function reverseGeocode(lat, lng, type) {
    try {
      const url =
        "https://nominatim.openstreetmap.org/reverse?format=json&zoom=18&addressdetails=1&lat=" +
        encodeURIComponent(lat) +
        "&lon=" +
        encodeURIComponent(lng);
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) return;
      const data = await res.json();
      if (data) {
        const addr = data.address || {};
        const primary =
          addr.hamlet ||
          addr.village ||
          addr.neighbourhood ||
          addr.suburb ||
          addr.road ||
          addr.town ||
          addr.city ||
          "";
        const secondary = addr.town || addr.city || addr.county || addr.state_district || "";
        let label = "";
        if (primary && secondary && primary !== secondary) label = primary + ", " + secondary;
        else if (primary) label = primary;
        else if (data.display_name) label = data.display_name.split(",").slice(0, 3).join(", ");
        if (label) {
          state.booking[type].label = label;
          if (type === "pickup" && $("pickupInput")) $("pickupInput").value = label;
          if (type === "drop" && $("dropInput")) $("dropInput").value = label;
        }
      }
    } catch (_) {}
  }

  function getActiveSearchCenter() {
    if (state.map) {
      const c = state.map.getCenter();
      return { lat: c.lat, lng: c.lng };
    }
    return { lat: state.booking.pickup.lat, lng: state.booking.pickup.lng };
  }

  function matchLocalStops(query) {
    const q = query.toLowerCase();
    return state.localStops
      .filter(function (st) {
        return (
          (st.name || "").toLowerCase().indexOf(q) !== -1 ||
          (st.tag || "").toLowerCase().indexOf(q) !== -1
        );
      })
      .map(function (st) {
        return {
          title: st.name,
          subtitle: st.tag || "",
          lat: Number(st.lat),
          lng: Number(st.lng),
          isLocalStop: true
        };
      });
  }

  async function queryPhotonApi(query, center) {
    try {
      const url =
        "https://photon.komoot.io/api/?q=" +
        encodeURIComponent(query) +
        "&lat=" +
        encodeURIComponent(center.lat.toFixed(4)) +
        "&lon=" +
        encodeURIComponent(center.lng.toFixed(4)) +
        "&limit=8";
      const controller = new AbortController();
      const tid = setTimeout(function () { controller.abort(); }, 4000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(tid);
      if (!res.ok) return [];
      const data = await res.json();
      if (!data || !Array.isArray(data.features)) return [];
      return data.features
        .filter(function (f) { return f && f.geometry && Array.isArray(f.geometry.coordinates); })
        .map(function (f) {
          const p = f.properties || {};
          const name = p.name || p.street || p.locality || p.city || "";
          const placeParts = [p.locality, p.city || p.town || p.village, p.district || p.county, p.state]
            .filter(Boolean)
            .filter(function (v, idx, arr) { return v !== name && arr.indexOf(v) === idx; });
          return {
            title: name || placeParts[0] || query,
            subtitle: placeParts.slice(0, 3).join(", "),
            lat: Number(f.geometry.coordinates[1]),
            lng: Number(f.geometry.coordinates[0]),
            isLocalStop: false
          };
        });
    } catch (_) {
      return [];
    }
  }

  async function queryViewboxNominatim(query, center) {
    try {
      const minLng = (center.lng - 0.5).toFixed(4);
      const maxLng = (center.lng + 0.5).toFixed(4);
      const minLat = (center.lat - 0.5).toFixed(4);
      const maxLat = (center.lat + 0.5).toFixed(4);
      const url =
        "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=in&limit=8" +
        "&viewbox=" + minLng + "," + maxLat + "," + maxLng + "," + minLat +
        "&q=" + encodeURIComponent(query);
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) return [];
      const items = await res.json();
      return (items || []).map(function (item) {
        const addr = item.address || {};
        const title =
          item.name ||
          addr.hamlet ||
          addr.village ||
          addr.suburb ||
          addr.town ||
          (item.display_name || "").split(",")[0];
        const parts = [
          addr.village || addr.suburb,
          addr.town || addr.city,
          addr.state_district || addr.county,
          addr.state
        ]
          .filter(Boolean)
          .filter(function (v, idx, arr) { return v !== title && arr.indexOf(v) === idx; });
        return {
          title: title,
          subtitle: parts.slice(0, 3).join(", ") || item.display_name,
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
          isLocalStop: false
        };
      });
    } catch (_) {
      return [];
    }
  }

  const searchTokens = { pickup: 0, drop: 0 };
  const debounceTimers = { pickup: null, drop: null };

  async function runHyperLocalSearch(query, type) {
    const listEl = type === "pickup" ? $("pickupSuggestions") : $("dropSuggestions");
    if (!listEl) return;
    const q = (query || "").trim();
    if (q.length < 2) {
      listEl.classList.add("hidden");
      return;
    }

    const token = ++searchTokens[type];
    const center = getActiveSearchCenter();

    const localMatches = matchLocalStops(q);
    if (localMatches.length) renderSuggestionsDropdown(listEl, localMatches, type);

    const photonMatches = await queryPhotonApi(q, center);
    if (token !== searchTokens[type]) return;

    let combined = localMatches.concat(photonMatches);

    if (photonMatches.length < 3) {
      const nomMatches = await queryViewboxNominatim(q, center);
      if (token !== searchTokens[type]) return;
      combined = combined.concat(nomMatches);
    }

    const seen = new Set();
    const deduped = combined.filter(function (item) {
      const key = (item.title || "").toLowerCase() + "|" + item.lat.toFixed(3) + "|" + item.lng.toFixed(3);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    renderSuggestionsDropdown(listEl, deduped.slice(0, 10), type);
  }

  function renderSuggestionsDropdown(listEl, results, type) {
    if (!results.length) {
      listEl.innerHTML =
        '<div class="suggestion-item"><span class="suggestion-sub">' +
        escapeHtml(t("noPlacesFound")) +
        "</span></div>";
      listEl.classList.remove("hidden");
      return;
    }
    listEl.innerHTML = "";
    results.forEach(function (item) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suggestion-item";
      btn.innerHTML =
        '<span class="suggestion-main">' +
        '<span class="suggestion-title">' + escapeHtml(item.title) + "</span>" +
        (item.subtitle ? '<span class="suggestion-sub">' + escapeHtml(item.subtitle) + "</span>" : "") +
        "</span>" +
        (item.isLocalStop ? '<span class="local-stop-badge">' + escapeHtml(t("localStopBadge")) + "</span>" : "");
      btn.addEventListener("click", function () {
        const displayLabel = item.subtitle ? item.title + ", " + item.subtitle.split(",")[0].trim() : item.title;
        setLocationPoint(type, item.lat, item.lng, displayLabel);
        if (state.map) state.map.setView([item.lat, item.lng], 15);
        listEl.classList.add("hidden");
      });
      listEl.appendChild(btn);
    });
    listEl.classList.remove("hidden");
  }

  function scheduleSearch(query, type) {
    clearTimeout(debounceTimers[type]);
    debounceTimers[type] = setTimeout(function () {
      runHyperLocalSearch(query, type);
    }, 350);
  }

  async function calculateRoadRoute() {
    const p = state.booking.pickup;
    const d = state.booking.drop;

    const straightKm = haversineKm(p.lat, p.lng, d.lat, d.lng);
    let distKm = Math.max(0.5, Math.round(straightKm * 1.25 * 10) / 10);
    let etaMin = Math.max(3, Math.round((distKm / 18) * 60));
    let routeCoords = [[p.lat, p.lng], [d.lat, d.lng]];
    let source = "Haversine";

    try {
      const url =
        "https://router.project-osrm.org/route/v1/driving/" +
        p.lng + "," + p.lat + ";" + d.lng + "," + d.lat +
        "?overview=full&geometries=geojson";
      const controller = new AbortController();
      const timeoutId = setTimeout(function () { controller.abort(); }, 4500);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        if (data.routes && data.routes.length) {
          const r = data.routes[0];
          distKm = Math.max(0.2, Math.round((r.distance / 1000) * 10) / 10);
          etaMin = Math.max(2, Math.round(r.duration / 60));
          routeCoords = r.geometry.coordinates.map(function (c) { return [c[1], c[0]]; });
          source = "OSRM";
        }
      }
    } catch (_) {}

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
    if ($("routeDistanceText")) $("routeDistanceText").textContent = state.booking.distanceKm.toFixed(1) + " km";
    if ($("routeEtaText")) $("routeEtaText").textContent = state.booking.etaMin + " min";
    if ($("routeSourceText")) $("routeSourceText").textContent = state.booking.routeSource;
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

  // ===================== 9. DRIVER CONTINUOUS 3-4 HOUR LIVE GPS + SCREEN WAKE LOCK =====================
  async function acquireScreenWakeLock() {
    if (!("wakeLock" in navigator) || !navigator.wakeLock) return;
    if (state.gpsTracker.wakeLock) return;
    try {
      state.gpsTracker.wakeLock = await navigator.wakeLock.request("screen");
      state.gpsTracker.wakeLock.addEventListener("release", function () {
        state.gpsTracker.wakeLock = null;
        updateWakeLockUI(false);
      });
      updateWakeLockUI(true);
    } catch (_) {
      updateWakeLockUI(false);
    }
  }

  function releaseScreenWakeLock() {
    if (state.gpsTracker.wakeLock) {
      try {
        state.gpsTracker.wakeLock.release();
      } catch (_) {}
      state.gpsTracker.wakeLock = null;
    }
    updateWakeLockUI(false);
  }

  function updateWakeLockUI(active) {
    const el = $("driverWakeLockBadge");
    if (!el) return;
    el.textContent = active ? t("wakeLockOn") : t("wakeLockOff");
    el.classList.toggle("active", Boolean(active));
  }

  function shouldDriverTrackGps() {
    if (state.role !== "driver") return false;
    const drv = getActiveDriver();
    if (!drv) return false;
    const hasActiveTrip = state.rides.some(function (r) {
      return r.driverId === drv.id && (r.status === "accepted" || r.status === "in_progress");
    });
    return Boolean(drv.online || hasActiveTrip);
  }

  function syncDriverLiveGpsSession() {
    if (state.role !== "driver") return;
    const active = shouldDriverTrackGps();
    const bar = $("driverLiveGpsBar");

    if (!active) {
      if (state.gpsTracker.watchId !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(state.gpsTracker.watchId);
        state.gpsTracker.watchId = null;
      }
      if (state.gpsTracker.timerInterval) {
        clearInterval(state.gpsTracker.timerInterval);
        state.gpsTracker.timerInterval = null;
      }
      state.gpsTracker.startedAt = 0;
      releaseScreenWakeLock();
      if (bar) bar.classList.add("hidden");
      return;
    }

    if (bar) bar.classList.remove("hidden");
    acquireScreenWakeLock();

    if (!state.gpsTracker.startedAt) {
      state.gpsTracker.startedAt = Date.now();
    }

    if (!state.gpsTracker.timerInterval) {
      state.gpsTracker.timerInterval = setInterval(function () {
        const timerEl = $("driverGpsTimerText");
        if (timerEl && state.gpsTracker.startedAt) {
          timerEl.textContent = "Live GPS: " + formatDurationHMS(Date.now() - state.gpsTracker.startedAt);
        }
      }, 1000);
    }

    if (state.gpsTracker.watchId === null && navigator.geolocation) {
      state.gpsTracker.watchId = navigator.geolocation.watchPosition(
        function (pos) {
          const drv = getActiveDriver();
          if (!drv) return;
          const newLat = Number(pos.coords.latitude.toFixed(5));
          const newLng = Number(pos.coords.longitude.toFixed(5));
          let heading = pos.coords.heading;
          if (typeof heading !== "number" || isNaN(heading)) {
            if (typeof drv.lat === "number" && (drv.lat !== newLat || drv.lng !== newLng)) {
              heading = computeBearingDeg(drv.lat, drv.lng, newLat, newLng);
            } else {
              heading = drv.heading || 0;
            }
          }
          drv.lat = newLat;
          drv.lng = newLng;
          drv.heading = Math.round(heading);

          // Update local navigation arrow immediately
          updateDriverNavArrowPosition(drv);

          // Throttle Firestore / localStorage sync to every 5 seconds for 3-4+ hour shifts
          const now = Date.now();
          if (now - state.gpsTracker.lastSyncAt >= 5000) {
            state.gpsTracker.lastSyncAt = now;
            persistAllLocal();
            syncDocToCloud("ziptoto_drivers", drv.id, drv);
          }
        },
        function () {},
        { enableHighAccuracy: true, maximumAge: 3000, timeout: 15000 }
      );
    }
  }

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && shouldDriverTrackGps()) {
      acquireScreenWakeLock();
    }
  });

  // ===================== 10. DRIVER-ONLY LIVE NAVIGATION (GOOGLE MAPS IF KEY SET, ELSE FREE LEAFLET + OSRM) =====================
  function formatStepTurn(step) {
    if (!step || !step.maneuver) return { icon: "↑", text: "Continue on fastest route" };
    const mod = (step.maneuver.modifier || "").toLowerCase();
    const type = (step.maneuver.type || "").toLowerCase();
    const dist = Math.round(step.distance || 0);
    const distStr = dist >= 1000 ? (dist / 1000).toFixed(1) + " km" : dist + " m";
    const road = step.name ? " onto " + step.name : "";

    let icon = "↑";
    let action = "Continue straight";
    if (type === "arrive") {
      icon = "🏁";
      action = "Arrive at destination";
    } else if (mod.indexOf("right") !== -1) {
      icon = "↱";
      action = "Turn Right";
    } else if (mod.indexOf("left") !== -1) {
      icon = "↰";
      action = "Turn Left";
    } else if (mod.indexOf("uturn") !== -1) {
      icon = "↺";
      action = "Make U-Turn";
    }
    return { icon: icon, text: action + road + " in " + distStr };
  }

  function destroyDriverNavMap() {
    if (state.driverNav.lmap) {
      try { state.driverNav.lmap.remove(); } catch (_) {}
    }
    state.driverNav.lmap = null;
    state.driverNav.lMainRoute = null;
    state.driverNav.lAltRoute = null;
    state.driverNav.lDestMarker = null;
    state.driverNav.lArrowMarker = null;
    state.driverNav.gmap = null;
    state.driverNav.gDirectionsService = null;
    state.driverNav.gDirectionsRenderer = null;
    state.driverNav.gArrowMarker = null;
    state.driverNav.engine = null;
    state.driverNav.activeRideKey = null;
  }

  function updateDriverNavArrowPosition(drv) {
    if (!drv || typeof drv.lat !== "number") return;
    if (state.driverNav.engine === "leaflet" && state.driverNav.lmap && typeof window.L !== "undefined") {
      const icon = createSvgArrowDivIcon(drv.heading || 0);
      if (!state.driverNav.lArrowMarker) {
        state.driverNav.lArrowMarker = window.L.marker([drv.lat, drv.lng], {
          icon: icon,
          zIndexOffset: 900
        }).addTo(state.driverNav.lmap);
      } else {
        state.driverNav.lArrowMarker.setLatLng([drv.lat, drv.lng]);
        state.driverNav.lArrowMarker.setIcon(icon);
      }
    } else if (
      state.driverNav.engine === "google" &&
      state.driverNav.gmap &&
      window.google &&
      window.google.maps
    ) {
      const pos = { lat: drv.lat, lng: drv.lng };
      const arrowIcon = {
        path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
        scale: 6,
        fillColor: "#059669",
        fillOpacity: 1,
        strokeColor: "#FFFFFF",
        strokeWeight: 2,
        rotation: drv.heading || 0
      };
      if (!state.driverNav.gArrowMarker) {
        state.driverNav.gArrowMarker = new window.google.maps.Marker({
          position: pos,
          map: state.driverNav.gmap,
          icon: arrowIcon,
          title: drv.name
        });
      } else {
        state.driverNav.gArrowMarker.setPosition(pos);
        state.driverNav.gArrowMarker.setIcon(arrowIcon);
      }
    }
  }

  async function renderDriverLiveNavigation(activeRide, drv) {
    const mapEl = $("driverNavMap");
    if (!mapEl || !activeRide || !drv) return;

    const isPhase2 = activeRide.status === "in_progress";
    const dest = isPhase2 ? activeRide.drop : activeRide.pickup;
    const originLat = typeof drv.lat === "number" ? drv.lat : activeRide.pickup.lat;
    const originLng = typeof drv.lng === "number" ? drv.lng : activeRide.pickup.lng;

    if ($("driverNavPhaseBadge")) {
      $("driverNavPhaseBadge").textContent = isPhase2 ? t("navPhaseDrop") : t("navPhasePickup");
    }

    const rideKey = activeRide.id + "_" + activeRide.status;
    const apiKey = (state.config.googleMapsApiKey || "").trim();

    // Avoid excessive re-routing on every UI render unless ride/phase changed or >15s elapsed
    if (
      state.driverNav.activeRideKey === rideKey &&
      Date.now() - state.driverNav.lastRouteFetchAt < 15000
    ) {
      updateDriverNavArrowPosition(drv);
      return;
    }
    state.driverNav.activeRideKey = rideKey;
    state.driverNav.lastRouteFetchAt = Date.now();

    // PATH A: Driver-Only Google Maps API (Loaded ONLY after accepting a ride when API key is configured)
    if (apiKey) {
      try {
        if (!window.google || !window.google.maps) {
          await loadScriptOnce(
            "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(apiKey) + "&libraries=places"
          );
        }
        if (window.google && window.google.maps) {
          if (state.driverNav.engine !== "google") {
            destroyDriverNavMap();
            state.driverNav.activeRideKey = rideKey;
            state.driverNav.engine = "google";
            state.driverNav.gmap = new window.google.maps.Map(mapEl, {
              center: { lat: originLat, lng: originLng },
              zoom: 15,
              mapTypeControl: true,
              streetViewControl: false
            });
            state.driverNav.gDirectionsService = new window.google.maps.DirectionsService();
            state.driverNav.gDirectionsRenderer = new window.google.maps.DirectionsRenderer({
              map: state.driverNav.gmap,
              suppressMarkers: false,
              polylineOptions: { strokeColor: "#059669", strokeWeight: 5 }
            });
          }
          if ($("driverNavEngineBadge")) $("driverNavEngineBadge").textContent = "Google Maps Live";

          state.driverNav.gDirectionsService.route(
            {
              origin: { lat: originLat, lng: originLng },
              destination: { lat: dest.lat, lng: dest.lng },
              travelMode: window.google.maps.TravelMode.DRIVING,
              provideRouteAlternatives: true
            },
            function (result, status) {
              if (status === "OK" && result) {
                state.driverNav.gDirectionsRenderer.setDirections(result);
                const leg = result.routes[0] && result.routes[0].legs[0];
                if (leg && leg.steps && leg.steps[0]) {
                  const rawInst = (leg.steps[0].instructions || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
                  const distTxt = leg.steps[0].distance ? leg.steps[0].distance.text : "";
                  if ($("driverNextTurnIcon")) $("driverNextTurnIcon").textContent = "↱";
                  if ($("driverNextTurnText")) $("driverNextTurnText").textContent = rawInst + (distTxt ? " (" + distTxt + ")" : "");
                }
              }
            }
          );
          updateDriverNavArrowPosition(drv);
          return;
        }
      } catch (_) {
        // Fall through cleanly to Free Leaflet + OSRM
      }
    }

    // PATH B: Free Leaflet + OSRM Fastest & Alternative Shortcut Route + Next-Turn Banner
    if (typeof window.L === "undefined") return;
    if (state.driverNav.engine !== "leaflet") {
      destroyDriverNavMap();
      state.driverNav.activeRideKey = rideKey;
      state.driverNav.engine = "leaflet";
      state.driverNav.lmap = window.L.map(mapEl, {
        center: [originLat, originLng],
        zoom: 15,
        zoomControl: true
      });
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap"
      }).addTo(state.driverNav.lmap);
    }
    if ($("driverNavEngineBadge")) $("driverNavEngineBadge").textContent = "OSRM Free Nav";

    const destIcon = window.L.divIcon({
      className: "zt-pin",
      html: '<div style="width:16px;height:16px;border-radius:4px;background:#18181B;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });
    if (state.driverNav.lDestMarker) state.driverNav.lmap.removeLayer(state.driverNav.lDestMarker);
    state.driverNav.lDestMarker = window.L.marker([dest.lat, dest.lng], { icon: destIcon }).addTo(state.driverNav.lmap);

    updateDriverNavArrowPosition(drv);

    try {
      const url =
        "https://router.project-osrm.org/route/v1/driving/" +
        originLng + "," + originLat + ";" + dest.lng + "," + dest.lat +
        "?overview=full&geometries=geojson&alternatives=true&steps=true";
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.routes && data.routes.length) {
          if (state.driverNav.lMainRoute) state.driverNav.lmap.removeLayer(state.driverNav.lMainRoute);
          if (state.driverNav.lAltRoute) state.driverNav.lmap.removeLayer(state.driverNav.lAltRoute);

          // Alternative shortcut route (dashed charcoal)
          if (data.routes[1] && data.routes[1].geometry) {
            const altCoords = data.routes[1].geometry.coordinates.map(function (c) { return [c[1], c[0]]; });
            state.driverNav.lAltRoute = window.L.polyline(altCoords, {
              color: "#3F3F46",
              weight: 3.5,
              opacity: 0.75,
              dashArray: "8, 8"
            }).addTo(state.driverNav.lmap);
          }

          // Fastest route (solid Deep Emerald)
          const mainCoords = data.routes[0].geometry.coordinates.map(function (c) { return [c[1], c[0]]; });
          state.driverNav.lMainRoute = window.L.polyline(mainCoords, {
            color: "#059669",
            weight: 5,
            opacity: 0.95
          }).addTo(state.driverNav.lmap);

          try {
            state.driverNav.lmap.fitBounds(state.driverNav.lMainRoute.getBounds(), { padding: [26, 26] });
          } catch (_) {}

          // Next-Turn Banner from OSRM steps
          const steps = data.routes[0].legs && data.routes[0].legs[0] && data.routes[0].legs[0].steps;
          const nextStep = steps && steps.length > 1 ? steps[1] : steps && steps[0];
          const turn = formatStepTurn(nextStep);
          if ($("driverNextTurnIcon")) $("driverNextTurnIcon").textContent = turn.icon;
          if ($("driverNextTurnText")) $("driverNextTurnText").textContent = turn.text;
        }
      }
    } catch (_) {
      if ($("driverNextTurnIcon")) $("driverNextTurnIcon").textContent = "↑";
      if ($("driverNextTurnText")) $("driverNextTurnText").textContent = "Head directly toward " + dest.label;
    }

    setTimeout(function () {
      if (state.driverNav.lmap) state.driverNav.lmap.invalidateSize();
    }, 150);
  }

  // ===================== 11. ADMIN MINI-MAP PIN PICKER =====================
  function ensureAdminStopMap() {
    const mapEl = $("adminStopMap");
    if (!mapEl || typeof window.L === "undefined") return;

    if (!state.adminMap) {
      state.adminMap = window.L.map("adminStopMap", {
        center: [DEFAULT_CENTER.lat, DEFAULT_CENTER.lng],
        zoom: 14,
        zoomControl: true
      });
      const layers = createTileLayers();
      state.adminOsmLayer = layers.osm;
      state.adminSatLayer = layers.sat;
      state.adminOsmLayer.addTo(state.adminMap);

      const pinIcon = window.L.divIcon({
        className: "zt-pin",
        html: '<div style="width:16px;height:16px;border-radius:50%;background:#059669;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });

      state.adminStopMarker = window.L.marker([DEFAULT_CENTER.lat, DEFAULT_CENTER.lng], {
        icon: pinIcon,
        draggable: true
      }).addTo(state.adminMap);

      if ($("stopLatInput")) $("stopLatInput").value = DEFAULT_CENTER.lat.toFixed(5);
      if ($("stopLngInput")) $("stopLngInput").value = DEFAULT_CENTER.lng.toFixed(5);

      state.adminStopMarker.on("dragend", function (ev) {
        const pos = ev.target.getLatLng();
        if ($("stopLatInput")) $("stopLatInput").value = pos.lat.toFixed(5);
        if ($("stopLngInput")) $("stopLngInput").value = pos.lng.toFixed(5);
      });

      state.adminMap.on("click", function (ev) {
        state.adminStopMarker.setLatLng(ev.latlng);
        if ($("stopLatInput")) $("stopLatInput").value = ev.latlng.lat.toFixed(5);
        if ($("stopLngInput")) $("stopLngInput").value = ev.latlng.lng.toFixed(5);
      });
    } else {
      setTimeout(function () {
        state.adminMap.invalidateSize();
      }, 120);
    }
  }

  function toggleAdminMapLayer() {
    if (!state.adminMap || !state.adminOsmLayer || !state.adminSatLayer) return;
    const btn = $("adminMapLayerToggleBtn");
    if (state.adminMapLayerMode === "osm") {
      state.adminMap.removeLayer(state.adminOsmLayer);
      state.adminSatLayer.addTo(state.adminMap);
      state.adminMapLayerMode = "satellite";
      if (btn) btn.textContent = t("mapViewBtn");
    } else {
      state.adminMap.removeLayer(state.adminSatLayer);
      state.adminOsmLayer.addTo(state.adminMap);
      state.adminMapLayerMode = "osm";
      if (btn) btn.textContent = t("satelliteViewBtn");
    }
  }

  // ===================== 12. RENDERING FUNCTIONS (ROLE-SAFE) =====================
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
    if ($("mapLayerToggleBtn")) {
      $("mapLayerToggleBtn").textContent =
        state.mapLayerMode === "satellite" ? t("mapViewBtn") : t("satelliteViewBtn");
    }
    if ($("adminMapLayerToggleBtn")) {
      $("adminMapLayerToggleBtn").textContent =
        state.adminMapLayerMode === "satellite" ? t("mapViewBtn") : t("satelliteViewBtn");
    }
    updateRechargePlanLabels();
  }

  function updateRechargePlanLabels() {
    const sel = $("rechargePlanSelect");
    if (!sel) return;
    sel.options[0].textContent = "Daily Pass (₹" + state.config.dailyPassPrice + " / 1 Day)";
    sel.options[1].textContent = "Weekly Pass (₹" + state.config.weeklyPassPrice + " / 7 Days)";
    sel.options[2].textContent = "Wallet Top-up (₹50)";
    sel.options[3].textContent = "Wallet Top-up (₹100)";
  }

  function renderQuickLocalStopsChips() {
    const wrap = $("quickLocalStopsWrap");
    const container = $("quickLocalStopsChips");
    if (!wrap || !container) return;
    if (!state.localStops.length) {
      wrap.classList.add("hidden");
      return;
    }
    wrap.classList.remove("hidden");
    container.innerHTML = "";
    state.localStops.forEach(function (st) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stop-chip";
      btn.textContent = "📍 " + st.name;
      btn.addEventListener("click", function () {
        setLocationPoint("drop", Number(st.lat), Number(st.lng), st.name);
        if (state.map) state.map.setView([Number(st.lat), Number(st.lng)], 15);
      });
      container.appendChild(btn);
    });
  }

  function renderFareEngine() {
    if (state.role !== "passenger") return;
    const d = state.booking.distanceKm;
    const seats = state.booking.seats;
    const emptyKm = state.booking.emptyPickupKm;

    if ($("priceTotoReserve")) $("priceTotoReserve").textContent = "₹" + computeVehicleRideFare("toto_reserve", d, 1);
    if ($("priceTotoShared")) $("priceTotoShared").textContent = "₹" + computeVehicleRideFare("toto_shared", d, seats);
    if ($("priceBike")) $("priceBike").textContent = "₹" + computeVehicleRideFare("bike", d, 1);
    if ($("priceAuto")) $("priceAuto").textContent = "₹" + computeVehicleRideFare("auto", d, 1);
    if ($("priceCar")) $("priceCar").textContent = "₹" + computeVehicleRideFare("car", d, 1);

    if ($("seatQtyRow")) $("seatQtyRow").classList.toggle("hidden", state.booking.vehicle !== "toto_shared");
    if ($("seatQtyValue")) $("seatQtyValue").textContent = String(seats);

    if ($("emptyPickupKmLabel")) $("emptyPickupKmLabel").textContent = Number(emptyKm).toFixed(1) + " km";
    if ($("emptyPickupHint")) {
      $("emptyPickupHint").textContent = t("emptyPickupAutoHint", {
        km: state.config.pickupFreeKm,
        rate: state.config.pickupPerKm
      });
    }

    const fb = computeFullFareBreakdown(state.booking.vehicle, d, seats, emptyKm);
    if ($("fbRideFare")) $("fbRideFare").textContent = "₹" + fb.rideFare;
    if ($("fbPickupCharge")) $("fbPickupCharge").textContent = "₹" + fb.pickupCharge;
    if ($("fbNightRow")) $("fbNightRow").classList.toggle("hidden", !fb.nightActive);
    if ($("nightChargeBadge")) $("nightChargeBadge").classList.toggle("hidden", !fb.nightActive);
    if ($("fbNightCharge")) $("fbNightCharge").textContent = "₹" + fb.nightCharge;
    if ($("fbTotalFare")) $("fbTotalFare").textContent = "₹" + fb.totalFare;

    const nightPart = fb.nightActive ? t("nightPartTemplate", { night: fb.nightCharge }) : "";
    if ($("fbEquationText")) {
      $("fbEquationText").textContent = t("equationTemplate", {
        ride: fb.rideFare,
        pickup: fb.pickupCharge,
        night: nightPart,
        total: fb.totalFare
      });
    }

    // Nearby-only online drivers count within dispatchRadiusKm
    const radiusKm = Number(state.config.dispatchRadiusKm) || 3;
    const nearby = getNearbyOnlineDriversForVehicle(
      state.booking.pickup.lat,
      state.booking.pickup.lng,
      state.booking.vehicle
    );
    if ($("onlineDriversCountBadge")) {
      $("onlineDriversCountBadge").textContent = t("nearbyDriversCount", {
        n: nearby.length,
        vehicle: getShortVehicleGroupLabel(state.booking.vehicle),
        km: radiusKm
      });
    }
  }

  function renderPassengerView() {
    renderFareEngine();
    renderQuickLocalStopsChips();
    syncPassengerMovingDriverArrow();

    const activeRide = state.rides.find(function (r) {
      return r.status === "pending" || r.status === "accepted" || r.status === "in_progress";
    });

    const activeCard = $("passengerActiveRideCard");
    if (activeCard) {
      if (activeRide) {
        activeCard.classList.remove("hidden");
        const badge = $("pRideStatusBadge");
        if (badge) {
          badge.className = "status-pill " + activeRide.status;
          badge.textContent = getStatusLabel(activeRide.status);
        }
        if ($("pRideOtpValue")) $("pRideOtpValue").textContent = activeRide.otp;
        if ($("pRidePickupText")) $("pRidePickupText").textContent = activeRide.pickup.label;
        if ($("pRideLandmarkText")) {
          $("pRideLandmarkText").textContent = activeRide.landmark ? "Landmark: " + activeRide.landmark : "";
        }
        if ($("pRideDropText")) $("pRideDropText").textContent = activeRide.drop.label;
        if ($("pRideVehicleLabel")) {
          $("pRideVehicleLabel").textContent =
            getVehicleLabel(activeRide.vehicle) +
            (activeRide.vehicle === "toto_shared" ? " (" + activeRide.seats + " seats)" : "") +
            " • " +
            activeRide.distanceKm +
            " km • " +
            activeRide.paymentMethod.toUpperCase();
        }
        if ($("pRideFareText")) $("pRideFareText").textContent = "₹" + activeRide.fare.totalFare;

        if (activeRide.driverId) {
          const drv = state.drivers.find(function (x) { return x.id === activeRide.driverId; });
          if (drv) {
            if ($("pAssignedDriverBox")) $("pAssignedDriverBox").classList.remove("hidden");
            if ($("pWaitingDriverNotice")) $("pWaitingDriverNotice").classList.add("hidden");
            if ($("pDriverAvatar")) $("pDriverAvatar").textContent = (drv.name || "D").charAt(0).toUpperCase();
            if ($("pDriverName")) $("pDriverName").textContent = drv.name;
            if ($("pDriverVehicle")) {
              $("pDriverVehicle").textContent = getVehicleLabel(drv.vehicleType) + " • " + drv.vehicleNo;
            }
            if ($("pCallDriverBtn")) $("pCallDriverBtn").href = "tel:" + drv.phone;
          }
        } else {
          if ($("pAssignedDriverBox")) $("pAssignedDriverBox").classList.add("hidden");
          if ($("pWaitingDriverNotice")) $("pWaitingDriverNotice").classList.remove("hidden");
        }

        if ($("pCancelRideBtn")) $("pCancelRideBtn").classList.toggle("hidden", activeRide.status === "in_progress");
        if ($("pNewRideBtn")) $("pNewRideBtn").classList.add("hidden");
      } else {
        activeCard.classList.add("hidden");
      }
    }

    const histEl = $("passengerHistoryList");
    if (histEl) {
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
              escapeHtml(getVehicleLabel(r.vehicle)) + " • ₹" + r.fare.totalFare + " (" + r.distanceKm + " km)</div>" +
              '<div class="list-item-sub">' + escapeHtml(r.pickup.label) + " → " + escapeHtml(r.drop.label) + "</div>" +
              (r.landmark ? '<div class="route-landmark">' + escapeHtml(r.landmark) + "</div>" : "") +
              "</div>" +
              '<span class="status-pill ' + r.status + '">' + escapeHtml(getStatusLabel(r.status)) + "</span>" +
              "</div></div>"
            );
          })
          .join("");
      }
    }
  }

  function getActiveDriver() {
    let drv = state.drivers.find(function (d) { return d.id === state.activeDriverId; });
    if (!drv && state.drivers.length) {
      drv = state.drivers[0];
      state.activeDriverId = drv.id;
    }
    return drv || null;
  }

  function renderDriverView() {
    const sel = $("driverSelect");
    if (!sel) return;
    sel.innerHTML = state.drivers
      .map(function (d) {
        return (
          '<option value="' + escapeHtml(d.id) + '"' + (d.id === state.activeDriverId ? " selected" : "") + ">" +
          escapeHtml(d.name) + " (" + escapeHtml(d.vehicleNo) + ")</option>"
        );
      })
      .join("");

    const drv = getActiveDriver();
    if (!drv) return;

    if ($("dProfileName")) $("dProfileName").textContent = drv.name;
    if ($("dProfileMeta")) {
      $("dProfileMeta").textContent = getVehicleLabel(drv.vehicleType) + " • " + drv.vehicleNo + " • " + drv.phone;
    }

    const appBadge = $("dApprovalBadge");
    if (appBadge) {
      appBadge.className = "status-pill " + (drv.approved ? "approved" : "pending");
      appBadge.textContent = drv.approved ? t("statusApproved") : t("statusPendingApproval");
    }

    const toggleBtn = $("driverOnlineToggleBtn");
    if (toggleBtn) {
      toggleBtn.textContent = drv.online ? t("goOffline") : t("goOnline");
      toggleBtn.className = "btn btn-sm " + (drv.online ? "btn-emerald" : "btn-charcoal");
    }

    const access = getDriverAccessState(drv);
    if ($("dPassStatusText")) $("dPassStatusText").textContent = access.headline;
    if ($("dPassBadge")) {
      $("dPassBadge").textContent = access.badge;
      $("dPassBadge").style.backgroundColor = access.canAccept ? "#059669" : "#DC2626";
    }

    if ($("dEarningsVal")) $("dEarningsVal").textContent = "₹" + (drv.earnings || 0);
    if ($("dCompletedCountVal")) $("dCompletedCountVal").textContent = String(drv.completedRides || 0);
    if ($("dWalletVal")) $("dWalletVal").textContent = "₹" + (drv.walletBalance || 0);
    if ($("driverAdminUpiText")) $("driverAdminUpiText").textContent = state.config.adminUpiId;
    updateUpiPayLink();

    // Sync Continuous Live GPS & Wake Lock
    syncDriverLiveGpsSession();

    // Active Accepted Ride + Driver-Only Live Navigation Map
    const activeRide = state.rides.find(function (r) {
      return r.driverId === drv.id && (r.status === "accepted" || r.status === "in_progress");
    });

    const activeCard = $("driverActiveRideCard");
    if (activeCard) {
      if (activeRide) {
        activeCard.classList.remove("hidden");
        const badge = $("dRideStatusBadge");
        if (badge) {
          badge.className = "status-pill " + activeRide.status;
          badge.textContent = getStatusLabel(activeRide.status);
        }
        if ($("dRidePickup")) $("dRidePickup").textContent = activeRide.pickup.label;
        if ($("dRideLandmark")) {
          $("dRideLandmark").textContent = activeRide.landmark ? "Landmark: " + activeRide.landmark : "";
        }
        if ($("dRideDrop")) $("dRideDrop").textContent = activeRide.drop.label;
        if ($("dRidePassengerName")) {
          $("dRidePassengerName").textContent = activeRide.passengerName + " • " + activeRide.passengerPhone;
        }
        if ($("dRideFareMeta")) {
          $("dRideFareMeta").textContent =
            getVehicleLabel(activeRide.vehicle) +
            " • " + activeRide.distanceKm + " km • Total ₹" + activeRide.fare.totalFare +
            " (Ride ₹" + activeRide.fare.rideFare + " + Pickup ₹" + activeRide.fare.pickupCharge + ")" +
            " • " + activeRide.paymentMethod.toUpperCase();
        }
        if ($("dCallPassengerBtn")) $("dCallPassengerBtn").href = "tel:" + activeRide.passengerPhone;
        if ($("dNavPickupBtn")) {
          $("dNavPickupBtn").href =
            "https://www.google.com/maps/dir/?api=1&destination=" + activeRide.pickup.lat + "," + activeRide.pickup.lng;
        }
        if ($("dNavDropBtn")) {
          $("dNavDropBtn").href =
            "https://www.google.com/maps/dir/?api=1&destination=" + activeRide.drop.lat + "," + activeRide.drop.lng;
        }
        if ($("dOtpVerifyBox")) $("dOtpVerifyBox").classList.toggle("hidden", activeRide.status !== "accepted");
        if ($("dCompleteRideBox")) $("dCompleteRideBox").classList.toggle("hidden", activeRide.status !== "in_progress");

        // Activate Live Navigation ONLY when ride is accepted / in_progress
        renderDriverLiveNavigation(activeRide, drv);
      } else {
        activeCard.classList.add("hidden");
        destroyDriverNavMap();
      }
    }

    // Nearby-Only Smart Ride Dispatch Requests (Filtered by Radius + Matching Vehicle, Sorted Closest-First)
    const radiusKm = Number(state.config.dispatchRadiusKm) || 3;
    if ($("driverDispatchRadiusHint")) {
      $("driverDispatchRadiusHint").textContent = t("dispatchRadiusHint", {
        vehicle: getShortVehicleGroupLabel(drv.vehicleType),
        km: radiusKm
      });
    }

    const nearbyRequests = getFilteredNearbyRequestsForDriver(drv);
    if ($("incomingCountBadge")) $("incomingCountBadge").textContent = String(nearbyRequests.length);

    const reqList = $("driverRequestsList");
    if (reqList) {
      if (!drv.online) {
        reqList.innerHTML = '<div class="empty-state">' + escapeHtml(t("goOnlineToSee")) + "</div>";
      } else if (!nearbyRequests.length) {
        reqList.innerHTML =
          '<div class="empty-state">' + escapeHtml(t("noRequestsOnline", { km: radiusKm })) + "</div>";
      } else {
        reqList.innerHTML = nearbyRequests
          .map(function (entry) {
            const r = entry.ride;
            const totalWithActualPickup =
              r.fare.rideFare + entry.pickupCharge + (r.fare.nightCharge || 0);
            return (
              '<div class="list-item">' +
              '<div class="list-item-top">' +
              '<div><div class="list-item-title">' +
              escapeHtml(getVehicleLabel(r.vehicle)) + " • ₹" + totalWithActualPickup + " (" + r.distanceKm + " km)</div>" +
              '<div class="distance-badge">' +
              escapeHtml(t("distancePickupBadge", { km: entry.distKm.toFixed(1), charge: entry.pickupCharge })) +
              (entry.expanded ? " • 2x" : "") +
              "</div>" +
              '<div class="list-item-sub mt-4"><strong>Pickup:</strong> ' + escapeHtml(r.pickup.label) + "</div>" +
              (r.landmark ? '<div class="route-landmark">Landmark: ' + escapeHtml(r.landmark) + "</div>" : "") +
              '<div class="list-item-sub"><strong>Drop:</strong> ' + escapeHtml(r.drop.label) + "</div>" +
              '<div class="list-item-sub">Ride ₹' + r.fare.rideFare + " + Pickup ₹" + entry.pickupCharge +
              (r.fare.nightCharge ? " + Night ₹" + r.fare.nightCharge : "") +
              " • " + r.paymentMethod.toUpperCase() + "</div></div>" +
              "</div>" +
              '<div class="list-item-actions">' +
              '<button type="button" class="btn btn-emerald btn-sm" data-action="accept-ride" data-id="' +
              escapeHtml(r.id) + '">' + escapeHtml(t("acceptRideBtn")) + "</button>" +
              '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' +
              r.pickup.lat + "," + r.pickup.lng + '">Google Maps</a>' +
              "</div></div>"
            );
          })
          .join("");
      }
    }

    const rcEl = $("driverRechargeHistory");
    if (rcEl) {
      const drvRecharges = state.recharges.filter(function (rc) { return rc.driverId === drv.id; });
      if (!drvRecharges.length) {
        rcEl.innerHTML = "";
      } else {
        rcEl.innerHTML = drvRecharges
          .slice(0, 5)
          .map(function (rc) {
            return (
              '<div class="list-item">' +
              '<div class="list-item-top">' +
              '<div><div class="list-item-title">' + escapeHtml(rc.planLabel) + " • ₹" + rc.amount + "</div>" +
              '<div class="list-item-sub">UTR: ' + escapeHtml(rc.utr) + "</div></div>" +
              '<span class="status-pill ' + rc.status + '">' + escapeHtml(getStatusLabel(rc.status)) + "</span>" +
              "</div></div>"
            );
          })
          .join("");
      }
    }
  }

  function updateUpiPayLink() {
    const sel = $("rechargePlanSelect");
    const link = $("payUpiAppBtn");
    if (!sel || !link) return;
    const amt = getPlanDetails(sel.value).amount;
    const upi = encodeURIComponent(state.config.adminUpiId || "ziptoto@upi");
    link.href = "upi://pay?pa=" + upi + "&pn=ZipToto&am=" + amt + "&cu=INR&tn=ZipToto%20Pass";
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
    if (!$("adminLockCard") || !$("adminContent")) return;
    $("adminLockCard").classList.toggle("hidden", state.adminUnlocked);
    $("adminContent").classList.toggle("hidden", !state.adminUnlocked);
    if (!state.adminUnlocked) return;

    const activeCount = state.rides.filter(function (r) {
      return r.status === "pending" || r.status === "accepted" || r.status === "in_progress";
    }).length;
    const pendingUtr = state.recharges.filter(function (rc) { return rc.status === "pending"; }).length;

    if ($("adminKpiRides")) $("adminKpiRides").textContent = String(state.rides.length);
    if ($("adminKpiActive")) $("adminKpiActive").textContent = String(activeCount);
    if ($("adminKpiDrivers")) $("adminKpiDrivers").textContent = String(state.drivers.length);
    if ($("adminKpiUtr")) $("adminKpiUtr").textContent = String(pendingUtr);

    document.querySelectorAll(".sub-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.adminTab === state.adminTab);
    });

    const panes = {
      rides: "adminPaneRides",
      drivers: "adminPaneDrivers",
      recharges: "adminPaneRecharges",
      stops: "adminPaneStops",
      fares: "adminPaneFares",
      firebase: "adminPaneFirebase"
    };
    Object.keys(panes).forEach(function (k) {
      const el = $(panes[k]);
      if (el) el.classList.toggle("hidden", state.adminTab !== k);
    });

    if (state.adminTab === "stops") ensureAdminStopMap();

    const ridesEl = $("adminRidesList");
    if (ridesEl) {
      if (!state.rides.length) {
        ridesEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noRidesYet")) + "</div>";
      } else {
        ridesEl.innerHTML = state.rides
          .map(function (r) {
            return (
              '<div class="list-item">' +
              '<div class="list-item-top">' +
              '<div><div class="list-item-title">' + escapeHtml(r.passengerName) + " (" + escapeHtml(r.passengerPhone) + ") • ₹" + r.fare.totalFare + "</div>" +
              '<div class="list-item-sub">' + escapeHtml(getVehicleLabel(r.vehicle)) + " • " + r.distanceKm + " km • OTP: <strong>" + escapeHtml(r.otp) + "</strong> • " + r.paymentMethod.toUpperCase() + "</div>" +
              '<div class="list-item-sub">' + escapeHtml(r.pickup.label) + " → " + escapeHtml(r.drop.label) + "</div>" +
              (r.landmark ? '<div class="route-landmark">Landmark: ' + escapeHtml(r.landmark) + "</div>" : "") +
              "</div>" +
              '<span class="status-pill ' + r.status + '">' + escapeHtml(getStatusLabel(r.status)) + "</span>" +
              "</div></div>"
            );
          })
          .join("");
      }
    }

    const drvEl = $("adminDriversList");
    if (drvEl) {
      drvEl.innerHTML = state.drivers
        .map(function (d) {
          const access = getDriverAccessState(d);
          return (
            '<div class="list-item">' +
            '<div class="list-item-top">' +
            '<div><div class="list-item-title">' + escapeHtml(d.name) + " (" + escapeHtml(d.vehicleNo) + ")</div>" +
            '<div class="list-item-sub">' + escapeHtml(getVehicleLabel(d.vehicleType)) + " • " + escapeHtml(d.phone) + " • " + escapeHtml(access.headline) + "</div>" +
            '<div class="list-item-sub">Earnings: ₹' + (d.earnings || 0) + " • Rides: " + (d.completedRides || 0) + " • Wallet: ₹" + (d.walletBalance || 0) + "</div></div>" +
            '<span class="status-pill ' + (d.approved ? "approved" : "pending") + '">' +
            escapeHtml(d.approved ? t("statusApproved") : t("statusPendingApproval")) + "</span>" +
            "</div>" +
            '<div class="list-item-actions">' +
            (!d.approved
              ? '<button type="button" class="btn btn-emerald btn-xs" data-action="approve-driver" data-id="' + escapeHtml(d.id) + '">' + escapeHtml(t("approveBtn")) + "</button>"
              : '<button type="button" class="btn btn-outline btn-xs" data-action="suspend-driver" data-id="' + escapeHtml(d.id) + '">Suspend</button>') +
            '<button type="button" class="btn btn-outline btn-xs" data-action="grant-day-pass" data-id="' + escapeHtml(d.id) + '">+1 Day Pass</button>' +
            "</div></div>"
          );
        })
        .join("");
    }

    const rcEl = $("adminRechargesList");
    if (rcEl) {
      if (!state.recharges.length) {
        rcEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noRechargesYet")) + "</div>";
      } else {
        rcEl.innerHTML = state.recharges
          .map(function (rc) {
            return (
              '<div class="list-item">' +
              '<div class="list-item-top">' +
              '<div><div class="list-item-title">' + escapeHtml(rc.driverName) + " • " + escapeHtml(rc.planLabel) + " (₹" + rc.amount + ")</div>" +
              '<div class="list-item-sub">UTR: <strong>' + escapeHtml(rc.utr) + "</strong></div></div>" +
              '<span class="status-pill ' + rc.status + '">' + escapeHtml(getStatusLabel(rc.status)) + "</span>" +
              "</div>" +
              (rc.status === "pending"
                ? '<div class="list-item-actions">' +
                  '<button type="button" class="btn btn-emerald btn-xs" data-action="approve-utr" data-id="' + escapeHtml(rc.id) + '">' + escapeHtml(t("approveBtn")) + "</button>" +
                  '<button type="button" class="btn btn-outline-danger btn-xs" data-action="reject-utr" data-id="' + escapeHtml(rc.id) + '">' + escapeHtml(t("rejectBtn")) + "</button>" +
                  "</div>"
                : "") +
              "</div>"
            );
          })
          .join("");
      }
    }

    if ($("adminStopsCountBadge")) $("adminStopsCountBadge").textContent = String(state.localStops.length);
    const stopsEl = $("adminLocalStopsList");
    if (stopsEl) {
      if (!state.localStops.length) {
        stopsEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noStopsYet")) + "</div>";
      } else {
        stopsEl.innerHTML = state.localStops
          .map(function (st) {
            return (
              '<div class="list-item">' +
              '<div class="list-item-top">' +
              '<div><div class="list-item-title">📍 ' + escapeHtml(st.name) + "</div>" +
              '<div class="list-item-sub">' + (st.tag ? escapeHtml(st.tag) + " • " : "") +
              Number(st.lat).toFixed(5) + ", " + Number(st.lng).toFixed(5) + "</div></div>" +
              '<button type="button" class="btn btn-outline-danger btn-xs" data-action="delete-stop" data-id="' + escapeHtml(st.id) + '">' + escapeHtml(t("deleteBtn")) + "</button>" +
              "</div></div>"
            );
          })
          .join("");
      }
    }

    populateAdminFareForm();
  }

  function populateAdminFareForm() {
    if ($("cfgGoogleMapsKey")) $("cfgGoogleMapsKey").value = state.config.googleMapsApiKey || "";
    if (!$("cfgTotoResBase")) return;
    const f = state.config.fares;
    if ($("cfgDispatchRadiusKm")) $("cfgDispatchRadiusKm").value = state.config.dispatchRadiusKm || 3;
    if ($("cfgDispatchAutoExpand")) $("cfgDispatchAutoExpand").value = String(Boolean(state.config.dispatchAutoExpand));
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

  function renderCurrentRole() {
    applyTranslations();
    if (state.role === "passenger") renderPassengerView();
    else if (state.role === "driver") renderDriverView();
    else if (state.role === "admin") renderAdminView();
    updateSyncStatusUI();
  }

  // ===================== 13. PRINTABLE TOTO QR STICKER (POINTS TO ./index.html) =====================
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
    const canvas = $("qrStickerCanvas");
    const modal = $("qrModal");
    if (!canvas || !modal) return;

    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const customerUrl = getCustomerAppUrl();

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#18181B";
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    ctx.fillStyle = "#059669";
    ctx.fillRect(25, 25, W - 50, 155);
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.font = '700 66px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
    ctx.fillText("ZipToto", W / 2, 108);
    ctx.font = '600 25px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
    ctx.fillStyle = "#ECFDF5";
    ctx.fillText(t("brandSubtitle"), W / 2, 152);

    ctx.fillStyle = "#111827";
    ctx.font = '700 38px "Noto Sans Bengali", "Noto Sans Devanagari", Inter, sans-serif';
    wrapCanvasText(ctx, t("qrStickerHeadline"), W / 2, 245, W - 110, 50);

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
        qr.addData(customerUrl);
        qr.make();
        const count = qr.getModuleCount();
        const cell = qrBoxSize / count;
        ctx.fillStyle = "#18181B";
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              ctx.fillRect(Math.floor(qrX + c * cell), Math.floor(qrY + r * cell), Math.ceil(cell), Math.ceil(cell));
            }
          }
        }
      } catch (_) {
        drawQrFallback(ctx, qrX, qrY, qrBoxSize, customerUrl);
      }
    } else {
      drawQrFallback(ctx, qrX, qrY, qrBoxSize, customerUrl);
    }

    ctx.fillStyle = "#18181B";
    ctx.fillRect(70, 875, W - 140, 96);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '700 32px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
    const plateText = driverName && vehicleNo ? driverName + "  •  " + vehicleNo : "Verified Local Toto & Ride Service";
    ctx.fillText(plateText, W / 2, 935);

    ctx.fillStyle = "#059669";
    ctx.font = '700 26px "Noto Sans Bengali", "Noto Sans Devanagari", Inter, sans-serif';
    ctx.fillText(t("qrStickerSub"), W / 2, 1035);

    ctx.fillStyle = "#4B5563";
    ctx.font = '500 22px "Noto Sans Bengali", "Noto Sans Devanagari", Inter, sans-serif';
    ctx.fillText(t("qrStickerFooter"), W / 2, 1095);

    modal.classList.remove("hidden");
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

  // ===================== 14. ACTION HANDLERS & ROLE-SAFE EVENT BINDING =====================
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
    renderCurrentRole();
    showToast(t("toastRideBooked", { otp: ride.otp }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleWhatsappSos() {
    const activeRide = state.rides.find(function (r) {
      return r.status === "pending" || r.status === "accepted" || r.status === "in_progress";
    });
    const drv =
      activeRide && activeRide.driverId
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
        function (pos) { openWa(pos.coords.latitude.toFixed(5), pos.coords.longitude.toFixed(5)); },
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

    if (typeof drv.lat === "number" && typeof drv.lng === "number") {
      const actualEmptyKm = Math.round(haversineKm(drv.lat, drv.lng, ride.pickup.lat, ride.pickup.lng) * 10) / 10;
      ride.emptyPickupKm = actualEmptyKm;
      ride.fare = computeFullFareBreakdown(ride.vehicle, ride.distanceKm, ride.seats, actualEmptyKm);
    }

    persistAllLocal();
    syncDocToCloud("ziptoto_rides", ride.id, ride);
    renderCurrentRole();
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
    state.driverNav.lastRouteFetchAt = 0; // Force Phase 2 route refresh immediately
    persistAllLocal();
    syncDocToCloud("ziptoto_rides", ride.id, ride);
    renderCurrentRole();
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

    const trialActive = (drv.trialEndAt || 0) > Date.now();
    if (!trialActive && state.config.billingMode === "wallet") {
      const fee = Number(state.config.walletPerRideFee) || 0;
      drv.walletBalance = Math.max(0, (drv.walletBalance || 0) - fee);
    }

    persistAllLocal();
    syncDocToCloud("ziptoto_rides", ride.id, ride);
    syncDocToCloud("ziptoto_drivers", drv.id, drv);
    renderCurrentRole();
    showToast(t("toastRideCompleted", { fare: ride.fare.totalFare, pay: ride.paymentMethod.toUpperCase() }));
  }

  function bindCommonEvents() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.lang = btn.dataset.lang;
        localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
        renderCurrentRole();
      });
    });

    if ($("closeQrModalBtn")) {
      $("closeQrModalBtn").addEventListener("click", function () { $("qrModal").classList.add("hidden"); });
    }
    if ($("qrModal")) {
      $("qrModal").addEventListener("click", function (e) {
        if (e.target === $("qrModal")) $("qrModal").classList.add("hidden");
      });
    }
    if ($("downloadQrPngBtn")) {
      $("downloadQrPngBtn").addEventListener("click", function () {
        const canvas = $("qrStickerCanvas");
        if (!canvas) return;
        const link = document.createElement("a");
        link.download = "ZipToto_QR_Sticker.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
      });
    }
  }

  function bindPassengerEvents() {
    if ($("mapModePickupBtn")) {
      $("mapModePickupBtn").addEventListener("click", function () {
        state.mapMode = "pickup";
        $("mapModePickupBtn").classList.add("active");
        $("mapModeDropBtn").classList.remove("active");
      });
    }
    if ($("mapModeDropBtn")) {
      $("mapModeDropBtn").addEventListener("click", function () {
        state.mapMode = "drop";
        $("mapModeDropBtn").classList.add("active");
        $("mapModePickupBtn").classList.remove("active");
      });
    }
    if ($("mapLayerToggleBtn")) $("mapLayerToggleBtn").addEventListener("click", togglePassengerMapLayer);
    if ($("detectGpsBtn")) {
      $("detectGpsBtn").addEventListener("click", function () {
        detectUserGps(function (lat, lng) {
          setLocationPoint("pickup", lat, lng, null);
          if (state.map) state.map.setView([lat, lng], 16);
          reverseGeocode(lat, lng, "pickup");
        });
      });
    }

    if ($("pickupInput")) {
      $("pickupInput").addEventListener("input", function (e) { scheduleSearch(e.target.value, "pickup"); });
      $("pickupInput").addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          runHyperLocalSearch($("pickupInput").value, "pickup");
        }
      });
    }
    if ($("dropInput")) {
      $("dropInput").addEventListener("input", function (e) { scheduleSearch(e.target.value, "drop"); });
      $("dropInput").addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          runHyperLocalSearch($("dropInput").value, "drop");
        }
      });
    }
    if ($("searchPickupBtn")) {
      $("searchPickupBtn").addEventListener("click", function () { runHyperLocalSearch($("pickupInput").value, "pickup"); });
    }
    if ($("searchDropBtn")) {
      $("searchDropBtn").addEventListener("click", function () { runHyperLocalSearch($("dropInput").value, "drop"); });
    }

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".autocomplete-wrap")) {
        if ($("pickupSuggestions")) $("pickupSuggestions").classList.add("hidden");
        if ($("dropSuggestions")) $("dropSuggestions").classList.add("hidden");
      }
    });

    document.querySelectorAll(".vehicle-card").forEach(function (card) {
      card.addEventListener("click", function () {
        state.booking.vehicle = card.dataset.vehicle;
        document.querySelectorAll(".vehicle-card").forEach(function (c) {
          c.classList.toggle("active", c === card);
        });
        if (!state.booking.manualPickupKm) {
          state.booking.emptyPickupKm = estimateNearestOnlineDriverKm();
          if ($("emptyPickupSlider")) $("emptyPickupSlider").value = state.booking.emptyPickupKm;
        }
        renderFareEngine();
      });
    });

    if ($("seatMinusBtn")) {
      $("seatMinusBtn").addEventListener("click", function () {
        state.booking.seats = Math.max(1, state.booking.seats - 1);
        renderFareEngine();
      });
    }
    if ($("seatPlusBtn")) {
      $("seatPlusBtn").addEventListener("click", function () {
        state.booking.seats = Math.min(4, state.booking.seats + 1);
        renderFareEngine();
      });
    }

    if ($("emptyPickupSlider")) {
      $("emptyPickupSlider").addEventListener("input", function (e) {
        state.booking.manualPickupKm = true;
        state.booking.emptyPickupKm = parseFloat(e.target.value) || 0;
        renderFareEngine();
      });
    }

    if ($("payCashBtn")) {
      $("payCashBtn").addEventListener("click", function () {
        state.booking.paymentMethod = "cash";
        $("payCashBtn").classList.add("active");
        $("payUpiBtn").classList.remove("active");
      });
    }
    if ($("payUpiBtn")) {
      $("payUpiBtn").addEventListener("click", function () {
        state.booking.paymentMethod = "upi";
        $("payUpiBtn").classList.add("active");
        $("payCashBtn").classList.remove("active");
      });
    }

    if ($("bookRideBtn")) $("bookRideBtn").addEventListener("click", handleBookRide);

    if ($("pCancelRideBtn")) {
      $("pCancelRideBtn").addEventListener("click", function () {
        const activeRide = state.rides.find(function (r) {
          return r.status === "pending" || r.status === "accepted";
        });
        if (!activeRide) return;
        activeRide.status = "cancelled";
        persistAllLocal();
        syncDocToCloud("ziptoto_rides", activeRide.id, activeRide);
        renderCurrentRole();
        showToast(t("toastRideCancelled"));
      });
    }

    if ($("pNewRideBtn")) {
      $("pNewRideBtn").addEventListener("click", function () {
        if ($("passengerActiveRideCard")) $("passengerActiveRideCard").classList.add("hidden");
      });
    }

    if ($("sosWhatsappBtn")) $("sosWhatsappBtn").addEventListener("click", handleWhatsappSos);
  }

  function bindDriverEvents() {
    if ($("driverSelect")) {
      $("driverSelect").addEventListener("change", function (e) {
        state.activeDriverId = e.target.value;
        destroyDriverNavMap();
        persistAllLocal();
        renderDriverView();
      });
    }

    if ($("toggleDriverRegBtn")) {
      $("toggleDriverRegBtn").addEventListener("click", function () {
        $("driverRegForm").classList.toggle("hidden");
      });
    }

    if ($("driverRegForm")) {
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
          heading: 0,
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
        renderCurrentRole();
        showToast(t("toastDriverRegistered"));
      });
    }

    if ($("driverOnlineToggleBtn")) {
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
        renderCurrentRole();
      });
    }

    if ($("driverUpdateGpsBtn")) {
      $("driverUpdateGpsBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        if (!drv) return;
        detectUserGps(function (lat, lng) {
          drv.lat = Number(lat.toFixed(5));
          drv.lng = Number(lng.toFixed(5));
          persistAllLocal();
          syncDocToCloud("ziptoto_drivers", drv.id, drv);
          renderCurrentRole();
        });
      });
    }

    if ($("driverQrStickerBtn")) {
      $("driverQrStickerBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        openQrStickerModal(drv ? drv.name : "", drv ? drv.vehicleNo : "");
      });
    }

    if ($("driverRequestsList")) {
      $("driverRequestsList").addEventListener("click", function (e) {
        const btn = e.target.closest('[data-action="accept-ride"]');
        if (btn) handleDriverAcceptRide(btn.dataset.id);
      });
    }

    if ($("dVerifyOtpBtn")) $("dVerifyOtpBtn").addEventListener("click", handleVerifyOtp);
    if ($("dCompleteRideBtn")) $("dCompleteRideBtn").addEventListener("click", handleCompleteRide);

    if ($("copyUpiBtn")) {
      $("copyUpiBtn").addEventListener("click", function () {
        const upi = state.config.adminUpiId || "ziptoto@upi";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(upi).then(function () { showToast(t("toastCopied")); });
        } else {
          showToast(upi);
        }
      });
    }

    if ($("rechargePlanSelect")) $("rechargePlanSelect").addEventListener("change", updateUpiPayLink);

    if ($("driverRechargeForm")) {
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
        renderCurrentRole();
        showToast(t("toastUtrSubmitted"));
      });
    }

    // Periodic 5s refresh so auto-expand radius after 30s triggers smoothly without reload
    setInterval(function () {
      const hasPending = state.rides.some(function (r) { return r.status === "pending"; });
      if (hasPending) renderDriverView();
    }, 5000);
  }

  function bindAdminEvents() {
    if ($("adminPinForm")) {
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
    }

    if ($("adminLockBtn")) {
      $("adminLockBtn").addEventListener("click", function () {
        state.adminUnlocked = false;
        renderAdminView();
      });
    }

    if ($("adminQrStickerBtn")) {
      $("adminQrStickerBtn").addEventListener("click", function () { openQrStickerModal("", ""); });
    }

    document.querySelectorAll(".sub-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.adminTab = btn.dataset.adminTab;
        renderAdminView();
      });
    });

    if ($("adminDriversList")) {
      $("adminDriversList").addEventListener("click", function (e) {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;
        const drv = state.drivers.find(function (d) { return d.id === btn.dataset.id; });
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
        renderCurrentRole();
      });
    }

    if ($("adminRechargesList")) {
      $("adminRechargesList").addEventListener("click", function (e) {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;
        const rec = state.recharges.find(function (r) { return r.id === btn.dataset.id; });
        if (!rec || rec.status !== "pending") return;

        if (btn.dataset.action === "approve-utr") {
          rec.status = "approved";
          const drv = state.drivers.find(function (d) { return d.id === rec.driverId; });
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
        renderCurrentRole();
      });
    }

    if ($("adminMapLayerToggleBtn")) $("adminMapLayerToggleBtn").addEventListener("click", toggleAdminMapLayer);
    if ($("adminStopGpsBtn")) {
      $("adminStopGpsBtn").addEventListener("click", function () {
        detectUserGps(function (lat, lng) {
          if ($("stopLatInput")) $("stopLatInput").value = lat.toFixed(5);
          if ($("stopLngInput")) $("stopLngInput").value = lng.toFixed(5);
          if (state.adminStopMarker) state.adminStopMarker.setLatLng([lat, lng]);
          if (state.adminMap) state.adminMap.setView([lat, lng], 16);
        });
      });
    }
    if ($("adminAddStopForm")) {
      $("adminAddStopForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const name = ($("stopNameInput").value || "").trim();
        const tag = ($("stopTagInput").value || "").trim();
        const lat = parseFloat($("stopLatInput").value);
        const lng = parseFloat($("stopLngInput").value);
        if (!name || isNaN(lat) || isNaN(lng)) return;
        const stop = {
          id: generateId("stop"),
          name: name,
          tag: tag,
          lat: Number(lat.toFixed(5)),
          lng: Number(lng.toFixed(5))
        };
        state.localStops.unshift(stop);
        $("stopNameInput").value = "";
        $("stopTagInput").value = "";
        persistAllLocal();
        syncDocToCloud("ziptoto_local_stops", stop.id, stop);
        renderAdminView();
        showToast(t("toastStopAdded"));
      });
    }
    if ($("adminLocalStopsList")) {
      $("adminLocalStopsList").addEventListener("click", function (e) {
        const btn = e.target.closest('[data-action="delete-stop"]');
        if (!btn) return;
        const stopId = btn.dataset.id;
        state.localStops = state.localStops.filter(function (s) { return s.id !== stopId; });
        persistAllLocal();
        deleteDocFromCloud("ziptoto_local_stops", stopId);
        renderAdminView();
        showToast(t("toastStopDeleted"));
      });
    }

    if ($("adminFareForm")) {
      $("adminFareForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const f = state.config.fares;
        state.config.dispatchRadiusKm = Math.max(0.5, Number($("cfgDispatchRadiusKm").value) || 3);
        state.config.dispatchAutoExpand = $("cfgDispatchAutoExpand").value === "true";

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
        renderCurrentRole();
        showToast(t("toastSettingsSaved"));
      });
    }

    if ($("saveGoogleMapsKeyBtn")) {
      $("saveGoogleMapsKeyBtn").addEventListener("click", function () {
        state.config.googleMapsApiKey = ($("cfgGoogleMapsKey").value || "").trim();
        persistAllLocal();
        syncDocToCloud("ziptoto_config", "main", state.config);
        showToast(t("toastMapsKeySaved"));
      });
    }

    if ($("saveFirebaseBtn")) {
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
    }

    if ($("disconnectFirebaseBtn")) {
      $("disconnectFirebaseBtn").addEventListener("click", function () {
        localStorage.removeItem(STORAGE_KEYS.FIREBASE_CFG);
        if ($("firebaseConfigInput")) $("firebaseConfigInput").value = "";
        detachFirebaseListeners();
        showToast(t("toastOfflineMode"));
      });
    }

    if ($("resetDemoDataBtn")) {
      $("resetDemoDataBtn").addEventListener("click", function () {
        state.config = getDefaultConfig();
        state.drivers = getSeedDrivers();
        state.localStops = getSeedLocalStops();
        state.rides = [];
        state.recharges = [];
        state.activeDriverId = "drv_1";
        persistAllLocal();
        renderCurrentRole();
        showToast(t("toastDemoReset"));
      });
    }
  }

  // ===================== 15. ROLE-AWARE BOOTSTRAP =====================
  function boot() {
    bindCommonEvents();

    if (state.role === "passenger") {
      if ($("pickupInput")) $("pickupInput").value = state.booking.pickup.label;
      if ($("dropInput")) $("dropInput").value = state.booking.drop.label;
      if ($("passengerNameInput")) $("passengerNameInput").value = state.passenger.name || "";
      if ($("passengerPhoneInput")) $("passengerPhoneInput").value = state.passenger.phone || "";
      state.booking.emptyPickupKm = estimateNearestOnlineDriverKm();
      if ($("emptyPickupSlider")) $("emptyPickupSlider").value = state.booking.emptyPickupKm;
      bindPassengerEvents();
      renderCurrentRole();
      initPassengerMap();
    } else if (state.role === "driver") {
      bindDriverEvents();
      renderCurrentRole();
    } else if (state.role === "admin") {
      bindAdminEvents();
      renderCurrentRole();
    }

    const savedFb = loadJSON(STORAGE_KEYS.FIREBASE_CFG, null) || EMBEDDED_FIREBASE_CONFIG;
    if (savedFb) {
      if ($("firebaseConfigInput")) {
        $("firebaseConfigInput").value = JSON.stringify(savedFb, null, 2);
      }
      initFirebaseFromConfig(savedFb, true);
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
