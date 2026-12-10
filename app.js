/* ZipToto v1.2 — Smart Passenger Count (1-6) & Vehicle Seat Capacity + No-API-Key Free Google Maps Embed
 * Preserves 100% of v1.1 features across 3 dedicated apps: index.html, driver.html, admin.html.
 */
(function () {
  "use strict";

  const EMBEDDED_FIREBASE_CONFIG = {
    apiKey: "AIzaSyBYBRTvmuf3mHuP1kveMv104idLAhJys2-M",
    authDomain: "nisha-creations.firebaseapp.com",
    databaseURL: "https://nisha-creations-default-rtdb.firebaseio.com",
    projectId: "nisha-creations",
    storageBucket: "nisha-creations.firebasestorage.app",
    messagingSenderId: "726716735582",
    appId: "1:726716735582:web:a477dcd273501e5d7dd4cf"
  };

  // ===================== 1. 3-LANGUAGE DICTIONARY (ALL DIGITS 0-9) =====================
  const I18N = {
    en: {
      brandSubtitle: "Local Door-to-Door Rides",
      driverAppTag: "Rider",
      driverAppSubtitle: "0% Commission Rider Partner",
      adminAppTag: "Admin Office",
      activeRideTitle: "Your Active Ride",
      rideOtpLabel: "Start OTP",
      pickupLabel: "Pickup Location",
      dropLabel: "Drop Location",
      verifiedDriver: "Admin Verified",
      callDriver: "Call Rider",
      liveArrowTrackingHint: "Live vehicle arrow active on map below",
      waitingDriverMsg: "Waiting for a nearby verified rider to accept your ride...",
      safetyTitle: "Passenger Safety & SOS",
      sosCall112: "SOS Call 112",
      sosWhatsapp: "WhatsApp Live GPS",
      cancelRide: "Cancel Ride",
      bookAnotherRide: "Book Another Ride",
      tapSetPickup: "Tap: Pickup",
      tapSetDrop: "Tap: Drop",
      satelliteViewBtn: "Satellite",
      mapViewBtn: "Map",
      googleEmbedFreeBtn: "Google Map (Free View)",
      liveArrowNavBtn: "Live Arrow Nav",
      detectGps: "Use GPS",
      detectingLocationStatus: "[[pin]] Detecting your location...",
      gpsOffBannerText: "[[pin]] Turn on Phone GPS to auto-detect your pickup",
      detectMyLocationBtn: "[[pin]] Detect My Location",
      toastGpsUnavailable: "Could not get GPS fix. Please turn on Phone Location and try again.",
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
      localStopBadge: "[[pin]] Local Stop",
      passengerNameLabel: "Your Name",
      passengerNamePlaceholder: "Enter your name",
      passengerPhoneLabel: "Mobile Number",
      phonePlaceholder: "10-digit number",
      howManyPaxLabel: "How many passengers?",
      paxSingular: "[[users]] {n} Passenger",
      paxPlural: "[[users]] {n} Passengers",
      paxSummaryTemplate: "[[users]] {pax} {paxWord} • {vehicle} ({seats} Seats)",
      paxWordOne: "Passenger",
      paxWordMany: "Passengers",
      maxSeatNote: "Max {n} Seat",
      maxSeatsNote: "Max {n} Seats",
      chooseVehicleTitle: "Choose Vehicle",
      vTotoReserve: "Toto Reserve",
      vTotoShared: "Toto Shared",
      vBike: "Bike",
      vAuto: "Auto",
      vCar: "Car",
      vCar6: "6-Seater Big Car / SUV",
      vtToto: "Toto / E-Rickshaw",
      capTotoReserve: "5-Seater Full Toto (1-5 Persons)",
      capTotoShared: "Per Seat (Book 1-4 Seats)",
      capBike: "1 Seat (Solo — 1 Person)",
      capAuto: "4-Seater Auto (1-4 Persons)",
      capCar4: "4-Seater Car (1-4 Persons)",
      capCar6: "6-Seater Big Car / SUV (5-6 Persons)",
      seatQtyLabel: "Number of Seats (1-4)",
      seatCapacityLabel: "Seat Capacity",
      emptyPickupLabel: "Rider Empty Pickup Distance",
      emptyPickupAutoHint: "Calculated from nearest online rider (Free up to {km} km, then +₹{rate}/km)",
      fareBreakdownTitle: "Transparent Fare Breakdown",
      viewRateCardBtn: "[[clipboard]] Rate Card",
      rateCardTitle: "[[clipboard]] ZipToto Live Rate Card",
      rateCardSub: "Current transparent fares synced live from ZipToto Admin.",
      rateBaseUpTo: "₹{base} up to {km} km",
      rateThenPerKm: "+ ₹{per}/km after",
      rateMidDetail: "₹{base} ({km1} km) • ₹{mid} ({km2} km) • +₹{per}/km",
      ratePickupExtra: "Empty Pickup Charge: Free up to {free} km, then ₹{per}/km",
      rateNightExtra: "Night Charge (9 PM - 5 AM): ₹{amt} ({status})",
      rateNightOn: "Active",
      rateNightOff: "Off",
      min2PaxNote: "Min 2 Pax",
      applyRecommendedFaresBtn: "[[bolt]] Apply Recommended Fares",
      toastRecommendedFaresApplied: "Recommended Fare Schedule applied & saved to Cloud!",
      adminNavRides: "Rides",
      adminNavRidersUtr: "Riders & UTR",
      adminNavFares: "Fares",
      adminSecurityUpiHeading: "Admin UPI, Password & Support",
      saveAdminSecurityBtn: "Save UPI, Password & Contact",
      navHome: "Home",
      navRides: "Rides",
      navPass: "Pass",
      navSettings: "Settings",
      backBtn: "Back",
      settingsYouBtn: "You",
      settingsBtn: "Settings",
      customerSettingsTitle: "[[settings]] You & Settings",
      driverSettingsTitle: "[[settings]] Rider Settings",
      settingsMyProfile: "My Profile",
      settingsRiderProfile: "Rider & Vehicle Profile",
      settingsEditSwitchBtn: "[[user]] Edit / Switch",
      logoutBtn: "[[logout]] Logout",
      settingsLanguage: "Language",
      settingsSavedPlaces: "Saved Places",
      clearBtn: "Clear",
      settingsNotSaved: "Not saved",
      settingsQuickLinks: "Quick Links & Safety",
      settingsRecentRidesBtn: "[[history]] Recent Rides",
      settingsHelplineBtn: "[[phone]] Helpline",
      settingsSosBtn: "[[shield]] Emergency SOS (112)",
      settingsPrivacyTermsBtn: "[[lock]] Privacy Policy & Terms",
      settingsPassTrialTitle: "0% Pass / Trial Status",
      settingsRechargeShortcutBtn: "[[history]] Recharge & History",
      settingsSoundLangTitle: "Sound Alerts & Language",
      settingsSoundOn: "[[volume]] Sound Alerts: ON",
      settingsSoundOff: "[[volumeOff]] Sound Alerts: OFF",
      settingsToolsSupport: "Tools & Support",
      settingsQrStickerBtn: "[[qr]] My QR Sticker",
      toastSavedPlaceCleared: "Saved place cleared.",
      toastCustomerLoggedOut: "Logged out. Sign in with any phone number.",
      requestCustomerCallBtn: "[[phone]] Request Customer Call",
      toastCallRequestSent: "Call request sent to customer",
      callRequestBannerText: "[[phone]] Your Rider wants to confirm pickup — Tap to Call Rider",
      qmDrvAtPickup: "I'm at pickup",
      qmDrvCantFind: "Can't find location, please call me",
      qmDrv2Min: "Reaching in 2 mins",
      settingsNotLoggedIn: "Not signed in",
      kycApprovedShort: "KYC Verified",
      kycPendingShort: "KYC Pending",
      adminDefaultPwReminder: "Security Notice: You are using the initial Admin password. Please set a new 6-20 char password in Fares & Settings immediately.",
      nightActiveBadge: "Night Charge Active",
      rideFareLabel: "Ride Fare",
      homePickupChargeLabel: "Home Pickup Charge",
      nightChargeLabel: "Night Charge (9 PM - 5 AM)",
      totalFareLabel: "Total Fare",
      paymentMethodLabel: "Pay Rider Directly",
      payCash: "Cash",
      payUpi: "UPI",
      confirmBookingBtn: "Book Ride Now",
      recentRidesTitle: "Recent Rides",
      driverProfileTitle: "Rider Account",
      newDriverBtn: "+ New Rider",
      selectDriverLabel: "Switch Active Rider Profile",
      registerDriverTitle: "Register New Rider (30-Day Free Trial)",
      driverNameLabel: "Rider Full Name",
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
      googleEmbedBannerMsg: "Showing Original Google Maps View (₹0 Free Embed)",
      callPassenger: "Call Passenger",
      openMapsPickup: "Open Pickup in Google Maps",
      openMapsDrop: "Open Drop in Google Maps",
      enterOtpLabel: "Enter Passenger's 4-Digit Start OTP",
      startRideBtn: "Verify & Start Ride",
      completeRideBtn: "Complete Ride & Collect Fare",
      incomingRequestsTitle: "Incoming Ride Requests",
      dispatchRadiusHint: "Showing nearby {vehicle} ({seats}-Seater) rides within {km} km",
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
      adminLockHint: "Enter Admin Password to manage fares, dispatch radius, riders, UTRs, local stops, Google Maps key, and Firebase sync.",
      unlockBtn: "Unlock",
      adminDashboardTitle: "ZipToto Admin Control",
      adminDashboardSub: "Manage fares, riders, UTR approvals & cloud sync",
      lockBtn: "Lock",
      kpiTotalRides: "Total Rides",
      kpiActiveRides: "Active",
      kpiDrivers: "Riders",
      kpiPendingUtr: "Pending UTR",
      adminTabRides: "Rides",
      adminTabDrivers: "Riders",
      adminTabRecharges: "UTR Approvals",
      adminTabStops: "Local Stops",
      adminTabFares: "Fares & Dispatch",
      adminTabFirebase: "Cloud & Maps",
      allRidesTitle: "All Rides",
      manageDriversTitle: "Manage Riders",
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
      otherVehiclesHeading: "Bike, Auto, 4-Seater Car & 6-Seater SUV Fares",
      pickupAndNightHeading: "Empty Pickup Charge & Night Surcharge",
      pickupFreeKmLabel: "Free Pickup Radius (km)",
      pickupRateLabel: "Extra Pickup Charge (₹/km)",
      nightToggleLabel: "Night Charge (9 PM - 5 AM)",
      enabledOpt: "Enabled",
      disabledOpt: "Disabled",
      nightAmountLabel: "Night Surcharge (₹)",
      driverPassSettingsHeading: "Rider Pass, Wallet & Admin UPI",
      billingModeLabel: "Rider Billing Mode",
      modePass: "0% Commission Pass (Daily/Weekly)",
      modeWallet: "Pay-Per-Ride Rider Wallet",
      walletFeeLabel: "Wallet Fee / Ride (₹)",
      dailyPassPriceLabel: "Daily Pass (₹)",
      weeklyPassPriceLabel: "Weekly Pass (₹)",
      adminPinLabel: "Admin PIN",
      saveSettingsBtn: "Save Fare & Dispatch Settings",
      driverGoogleMapsTitle: "Rider-Only Google Maps API Key (Optional)",
      driverGoogleMapsHint: "Loaded ONLY in driver.html AFTER a rider accepts a ride (never on index.html) to save quota. Leave blank to use free Leaflet + OSRM turn-by-turn navigation & Free Google Maps Embed.",
      saveKeyBtn: "Save Key",
      firebaseSetupTitle: "Firebase Real-Time Cloud Sync",
      firebaseSetupHint: "Paste your Firebase Web Config JSON below to sync ziptoto_rides, ziptoto_drivers, ziptoto_recharges, and ziptoto_local_stops across all 3 pages (index.html, driver.html, admin.html).",
      connectFirebaseBtn: "Save & Connect Firebase",
      disconnectFirebaseBtn: "Use Offline Mode",
      resetDemoBtn: "Reset Demo Data",
      qrModalTitle: "Printable Toto QR Sticker",
      saveStickerPngBtn: "Download PNG Sticker",
      nearbyDriversCount: "{n} {vehicle} Riders within {km} km",
      distancePickupBadge: "[[pin]] {km} km away • Pickup Charge: ₹{charge}",
      goOnline: "Go Online",
      goOffline: "Online (Tap to Pause)",
      statusPending: "Searching Rider",
      statusAccepted: "Rider On The Way",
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
      toastRideBooked: "Ride booked! Share OTP {otp} with your rider at pickup.",
      toastRideAccepted: "Ride accepted! Live navigation started to Pickup.",
      toastOtpWrong: "Incorrect OTP. Ask the passenger for the 4-digit Start OTP.",
      toastRideStarted: "OTP verified! Navigating to Drop location.",
      toastRideCompleted: "Ride completed! Collect ₹{fare} ({pay}).",
      toastRideCancelled: "Ride cancelled.",
      toastSettingsSaved: "Fare & dispatch settings saved!",
      toastMapsKeySaved: "Rider-only Google Maps API key saved!",
      toastStopAdded: "Local village / stand added to directory!",
      toastStopDeleted: "Local stop removed.",
      toastDriverRegistered: "Rider registered with 30-Day Free Trial! Approve in Admin Office.",
      toastUtrSubmitted: "UTR submitted! Admin will approve your Pass/Wallet shortly.",
      toastUtrApproved: "UTR approved and rider pass/wallet activated!",
      toastDriverApproved: "Rider approved!",
      toastCopied: "Admin UPI ID copied!",
      toastPinWrong: "Invalid Admin PIN.",
      toastNeedApproval: "Your rider account is pending Admin approval.",
      toastNeedPass: "Your 30-day free trial ended. Recharge Daily/Weekly Pass to accept rides.",
      toastNeedWallet: "Low wallet balance. Recharge wallet via UPI to accept rides.",
      toastGpsDetected: "GPS location updated.",
      toastGpsFailed: "Could not detect GPS. Tap on the map instead.",
      toastFillFields: "Please set Pickup, Drop, your Name, and 10-digit Phone.",
      toastFirebaseConnected: "Firebase Cloud Sync connected!",
      toastFirebaseError: "Invalid Firebase JSON config.",
      toastOfflineMode: "Switched to Offline LocalStorage Demo mode.",
      toastDemoReset: "Demo data reset to defaults.",
      soundAlertsOn: "Sound & Alerts: ON",
      soundAlertsOff: "Sound & Alerts: OFF",
      newRideAlertTitle: "[[bell]] NEW RIDE REQUEST!",
      muteStopRingBtn: "Mute / Stop Ring",
      notifNewRideTitle: "New ZipToto Ride!",
      fullScreenBtn: "[[expand]] Full Screen",
      trackRiderBtn: "[[pin]] Track Rider",
      addMissingPlaceBtn: "[[plus]] Add Missing Place",
      addMissingPlaceTitle: "Add Missing Place / Shop",
      detectingLiveGps: "Detecting live GPS...",
      gpsDetectedAreaStatus: "Live GPS detected: {area}",
      gpsTapMapHint: "Could not lock GPS — allow location or tap your spot on the map.",
      placeAreaLabel: "Area & District (Auto-detected)",
      placeAreaPlaceholder: "e.g. Baruipur, South 24 Parganas, West Bengal",
      toastAllowGpsOrTapMap: "Please allow GPS or tap your exact spot on the map before submitting.",
      privacyTermsFooterBtn: "Privacy Policy & Terms",
      openFullPolicyLink: "Full Page",
      privacyModalTitle: "ZipToto Privacy Policy & Terms",
      openFullPolicyBtn: "Open Full Privacy Page",
      closeBtn: "Close",
      riderAgreeTermsLabel: "I agree to ZipToto Privacy Policy & Rider Terms",
      readPolicyLink: "(Read)",
      toastAgreeTermsRequired: "Please agree to ZipToto Privacy Policy & Rider Terms before submitting.",
      supportContactLabel: "Support & Grievance Contact (Phone / WhatsApp / Email)",
      supportContactPlaceholder: "e.g. Phone/WhatsApp: +91-98300-00000 • Email: support@ziptoto.in",
      toastFaresSavedCloud: "Fares & Settings Saved to Cloud!",
      custWelcomeTitle: "Welcome to ZipToto",
      custWelcomeSub: "Book local Toto, Bike, Auto & Car rides in seconds. 1-time quick setup.",
      continueBtn: "Continue",
      switchLogoutShort: "Switch",
      savedHomeLabel: "Home",
      savedShopLabel: "Shop",
      setHomeShort: "+ Set Home",
      setShopShort: "+ Set Shop",
      whereToPromptLabel: "Where to? (Enter Drop Location)",
      whereToPlaceholder: "Where to? Search bazaar, station, hospital...",
      bestValueBadge: "Best Value",
      min2PaxHint: "Min 2 pax",
      perPersonSuffix: "/ person",
      bookingForLabel: "Booking For",
      forMyselfBtn: "For Myself",
      forSomeoneElseBtn: "Someone Else",
      otherRiderNameLabel: "Passenger Name",
      otherRiderNamePlaceholder: "Friend / Family name",
      otherRiderPhoneLabel: "Passenger Mobile",
      confirmAndBookBtn: "Confirm & Book",
      rideNowBtn: "[[bolt]] Ride Now",
      scheduleLaterBtn: "[[calendar]] Schedule Later",
      schedToday: "Today",
      schedTomorrow: "Tomorrow",
      schedPickDate: "Pick Date",
      schedDateLabel: "Date (up to 7 days)",
      schedTimeLabel: "Pickup Time",
      scheduledBadgePrefix: "[[calendar]] Scheduled: ",
      scheduledForLabel: "[[calendar]] Scheduled: {time}",
      upcomingScheduledRideTitle: "[[calendar]] Upcoming Scheduled Ride",
      arrivedAtPickupBtn: "[[pin]] I've Arrived at Pickup",
      toastScheduleFutureTime: "Please pick a pickup time at least 5 minutes from now (within 7 days).",
      toastScheduledRideBooked: "Scheduled for {time}! Start OTP: {otp}",
      toastDriverArrived: "Marked arrived at pickup! Ask passenger for 4-digit OTP.",
      riderArrivedShareOtp: "[[pin]] Rider has arrived at pickup — Share OTP",
      driverPasswordLabel: "Password",
      passwordPlaceholder: "Enter password (6-20 chars)",
      createPasswordLabel: "Create Password (6-20 chars)",
      newPasswordPlaceholder: "Letters & numbers (6-20 chars)",
      confirmPasswordPlaceholder: "Re-enter new password",
      callAdminResetBtn: "[[phone]] Forgot Password? Call Admin (9239413517)",
      changePasswordBtn: "[[key]] Change Password",
      changePasswordTitle: "Change Password",
      mustChangePwBanner: "Admin reset your password. Please set your own new password (6-20 chars) before going online.",
      currentPasswordLabel: "Current Password",
      newPasswordLabel: "New Password (6-20 chars)",
      confirmPasswordLabel: "Confirm New Password",
      saveNewPasswordBtn: "Save New Password",
      adminPasswordPlaceholder: "Enter Admin Password",
      adminPasswordLabel: "New Admin Password (6-20 chars)",
      adminNewPasswordPlaceholder: "Leave blank to keep current",
      adminResetPwBtn: "[[key]] Reset Password",
      adminResetPwTitle: "Reset Rider Password",
      tempPasswordLabel: "Temporary Password (6-20 chars)",
      tempPasswordPlaceholder: "Set temporary password",
      genTempPwBtn: "[[dice]] Generate Temp Password",
      tempPasswordHint: "The Rider will be required to change this temporary password immediately after signing in.",
      saveTempPwBtn: "Set Temporary Password",
      phoneHiddenBadge: "[[lock]] Phone Hidden",
      toastWeakPassword: "Use a stronger password (6-20 chars, avoid 1234, 123456, 0000, password).",
      toastPwMismatch: "New password and confirm password do not match.",
      toastCurPwWrong: "Current password is incorrect.",
      toastPwUpdated: "Password updated securely!",
      toastTempPwSaved: "Temporary password set! Rider must change it on next login.",
      toastMustChangePwFirst: "Please set your new personal password first before going online.",
      boostFareLabel: "Need faster pickup? Boost fare:",
      toastFareBoosted: "Added +₹{amt} boost! Nearby riders notified.",
      toastSavedPlace: "Saved as your {slot}!",
      toastSetPlaceFirst: "Tap '+ Set Home' or '+ Set Shop' to save your current spot first.",
      placeNameLabel: "Place / Shop / Para Name",
      placeNamePlaceholder: "e.g. Ghosh Medical, Purba Para, New Market",
      placeCategoryLabel: "Category",
      catMarket: "Market",
      catShop: "Shop",
      catPara: "Para / Village",
      catStand: "Stand",
      catLandmark: "Landmark",
      submitPlaceBtn: "Submit Place for Approval",
      toastSubmittedApproval: "Thank you! Submitted for Admin approval.",
      recordRoadBtn: "[[road]] Record Road",
      stopRoadBtn: "[[stop]] Stop Road ({n} pts)",
      toastRoadRecStarted: "Road recording started! Drive along the road, then tap again to save.",
      toastRoadTooShort: "Move at least 15m to record a road (need 2+ GPS points).",
      promptRoadName: "Enter road / lane name (optional):",
      pendingCommunityTitle: "Pending Community Submissions",
      approvedStopsHeading: "Approved Local Stops & Places",
      approvedRoadsHeading: "Approved Village Roads",
      noPendingCommunity: "No pending community submissions.",
      noApprovedRoads: "No approved village roads yet.",
      previewOnMapBtn: "Preview",
      toastPlaceApproved: "Place approved and live on map!",
      toastRoadApproved: "Village road approved and live on map!",
      toastRoadDeleted: "Road deleted.",
      liveEtaArrived: "[[pin]] Rider has arrived nearby",
      liveEtaComing: "[[scooter]] Rider is {dist} away • ~{min} min",
      liveEtaToDrop: "[[flag]] {dist} to Drop • ~{min} min left",
      exitFullscreenBtn: "[[close]] Exit",
      rerouteBtn: "Re-route",
      switchRouteBtn: "Switch Route",
      googleMapsShortBtn: "Google Maps",
      callShortBtn: "Call",
      toastRerouting: "Recalculating shortest route...",
      toastSwitchedRoute: "Switched to alternate route ({km} km).",
      toastNoAltRoute: "No alternate route available for this road.",
      pendingDebugDistNote: "{n} pending ride found ({km} km away — tap Update GPS if your location is wrong)",
      pendingDebugDistNotePlural: "{n} pending rides found ({km} km away — tap Update GPS if your location is wrong)",
      pendingDebugVehNote: "{n} pending ride found for another vehicle or seat count ({km} km away)",
      pendingDebugVehNotePlural: "{n} pending rides found for another vehicle or seat count ({km} km away)",
      toastAlertsMuted: "Ringtone muted.",
      editBtn: "Edit",
      saveProfileBtn: "Save Profile (One-Time)",
      passRechargeBtn: "Pass & Recharge",
      todayEarningsLabel: "Today's Earnings",
      todayTripsLabel: "Today's Trips",
      quickMsgTitle: "1-Tap Quick Message to Rider",
      quickMsgToPassTitle: "1-Tap Quick Message to Passenger",
      qmDrvGate: "I am at your gate",
      qmDrv3Min: "Reaching in 3 mins",
      qmPassComing: "Coming in 2 mins",
      qmPassMainRoad: "Waiting near main road",
      qmCallMe: "Please call me",
      driverCancelNoShowBtn: "Cancel / Customer No-Show",
      selectCancelReasonLabel: "Select cancellation reason (1-tap):",
      reasonNoShow: "Customer No-Show",
      reasonWrongLoc: "Wrong Location",
      reasonVehicle: "Vehicle Issue",
      rejectSkipBtn: "Reject / Skip",
      statusCancelledByDriver: "Cancelled by Rider",
      driverCancelledMsg: "Rider cancelled this ride — Reason: {reason}",
      quickMsgFromDriver: "[[chat]] Rider: {msg}",
      quickMsgFromPassenger: "[[chat]] Passenger: {msg}",
      toastQuickMsgSent: "Quick message sent!",
      toastRideSkipped: "Ride skipped.",
      toastCancelledByDriver: "Ride cancelled ({reason}). You are free for new rides.",
      toastProfileSaved: "Profile saved! You won't need to re-type next time.",
      driverLoginTab: "Rider Login",
      driverRegisterTab: "New Rider + KYC",
      driverLoginTitle: "Rider Sign In",
      driverLoginHint: "Enter your registered 10-digit mobile number and 4-digit secret PIN.",
      driverPinLabel: "4-Digit Secret PIN",
      driverLoginBtn: "Login to Rider App",
      demoDriverLoginHint: "Sign in with your registered 10-digit mobile number & password.",
      createPinLabel: "Create 4-Digit Login PIN",
      vehicleAndSeatsLabel: "Vehicle Type & Seats",
      optToto5: "Toto (5-Seat)",
      optBike1: "Bike (1-Seat)",
      optAuto4: "Auto (4-Seat)",
      optCar4: "Car (4-Seat)",
      optSuv6: "SUV (6-Seat)",
      homeStandLabel: "Home Stand / Area",
      homeStandPlaceholder: "e.g. Amta Bus Stand",
      basicKycHeading: "Basic KYC Verification",
      kycSelfieLabel: "Rider Selfie / Profile Photo",
      kycIdPhotoLabel: "ID / Driving License Photo",
      kycIdNumberLabel: "ID Last 4 Digits / License No. (Optional)",
      kycIdNumberPlaceholder: "e.g. WB12-202400123 or Last 4: 4821",
      kycPendingTitle: "KYC Under Verification — Waiting for Office Approval",
      kycPendingSub: "Your profile and ID are under review by Admin Office. Go Online and Ride Requests will unlock automatically once approved.",
      logoutBtn: "Logout",
      kycZoomTitle: "KYC Document Preview",
      approveKycBtn: "Approve KYC",
      rejectSuspendBtn: "Reject / Suspend",
      viewSelfieBtn: "Selfie",
      viewIdBtn: "ID / License",
      toastLoginSuccess: "Welcome back, Rider!",
      toastLoginFailed: "Invalid mobile number or 4-digit PIN.",
      toastPhoneExists: "This mobile number is already registered. Please Login instead.",
      toastLoggedOut: "Logged out safely.",
      toastKycLocked: "KYC is under verification. Wait for Admin Office approval.",
      toastPhotoReady: "Photo compressed & ready for KYC.",
      baseKmLabel: "Base km",
      baseFareLabel: "Base ₹",
      midKmLabel: "Mid km",
      midFareLabel: "Mid ₹",
      extraPerKmLabel: "Extra ₹/km",
      installCustomerTitle: "Install ZipToto App",
      installCustomerSub: "1-tap home screen booking & faster village rides",
      installDriverTitle: "Install Rider App",
      installDriverSub: "Instant ride alerts, live GPS & 1-tap home screen access",
      installNowBtn: "Install Now",
      installManualGuide: "Tap Browser Menu (⋮) → Add to Home Screen / Install App",
      toastAppInstalled: "ZipToto App installed on your home screen!",
      radarSearchingTitle: "Searching for nearby riders...",
      radarStage1: "Searching nearest riders (within 2 km)...",
      radarStage2: "Expanding search to 5 km...",
      radarStage3: "Checking riders up to {km} km away...",
      toastRideAlreadyTaken: "Ride already taken by another rider.",
      toastGpsEnablePrompt: "Please turn on GPS/Location and tap 'Update My GPS' to receive nearby rides.",
      syncCloudError: "Cloud Error (Check Rules)",
      toastCloudPermError: "Firebase permission denied. Check Firestore Security Rules.",
      toastCloudNetError: "Firebase sync error. Check internet or Firestore rules.",
      syncLocal: "Local Demo",
      syncCloud: "Firebase Live"
    },
    bn: {
      brandSubtitle: "বাড়ি থেকে গন্তব্যে লোকাল রাইড",
      driverAppTag: "রাইডার",
      driverAppSubtitle: "0% কমিশন রাইডার পার্টনার",
      adminAppTag: "অ্যাডমিন অফিস",
      activeRideTitle: "আপনার বর্তমান রাইড",
      rideOtpLabel: "রাইড OTP",
      pickupLabel: "পিকআপ লোকেশন",
      dropLabel: "ড্রপ লোকেশন",
      verifiedDriver: "অ্যাডমিন ভেরিফাইড",
      callDriver: "রাইডারকে কল করুন",
      liveArrowTrackingHint: "নিচের ম্যাপে রাইডারের লাইভ অ্যারো চলছে",
      waitingDriverMsg: "কাছাকাছি ভেরিফাইড রাইডার আপনার রাইড অ্যাক্সেপ্ট করার অপেক্ষায়...",
      safetyTitle: "যাত্রী সুরক্ষা ও SOS",
      sosCall112: "SOS কল 112",
      sosWhatsapp: "WhatsApp লাইভ GPS",
      cancelRide: "রাইড বাতিল করুন",
      bookAnotherRide: "নতুন রাইড বুক করুন",
      tapSetPickup: "ট্যাপ: পিকআপ",
      tapSetDrop: "ট্যাপ: ড্রপ",
      satelliteViewBtn: "স্যাটেলাইট",
      mapViewBtn: "ম্যাপ",
      googleEmbedFreeBtn: "Google Map (ফ্রি ভিউ)",
      liveArrowNavBtn: "লাইভ অ্যারো ম্যাপ",
      detectGps: "GPS ব্যবহার করুন",
      detectingLocationStatus: "[[pin]] আপনার লোকেশন খোঁজা হচ্ছে...",
      gpsOffBannerText: "[[pin]] অটো পিকআপ লোকেশনের জন্য ফোনের GPS চালু করুন",
      detectMyLocationBtn: "[[pin]] আমার লোকেশন খুঁজুন",
      toastGpsUnavailable: "GPS পাওয়া যায়নি। ফোনের লোকেশন অন করে আবার চেষ্টা করুন।",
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
      localStopBadge: "[[pin]] লোকাল স্টপ",
      passengerNameLabel: "আপনার নাম",
      passengerNamePlaceholder: "আপনার নাম লিখুন",
      passengerPhoneLabel: "মোবাইল নম্বর",
      phonePlaceholder: "10 সংখ্যার নম্বর",
      howManyPaxLabel: "কতজন যাত্রী যাবেন?",
      paxSingular: "[[users]] {n} জন যাত্রী",
      paxPlural: "[[users]] {n} জন যাত্রী",
      paxSummaryTemplate: "[[users]] {pax} {paxWord} • {vehicle} ({seats} সিট)",
      paxWordOne: "জন যাত্রী",
      paxWordMany: "জন যাত্রী",
      maxSeatNote: "সর্বোচ্চ {n} সিট",
      maxSeatsNote: "সর্বোচ্চ {n} সিট",
      chooseVehicleTitle: "গাড়ি বেছে নিন",
      vTotoReserve: "টোটো রিজার্ভ",
      vTotoShared: "টোটো শেয়ার সিট",
      vBike: "বাইক",
      vAuto: "অটো",
      vCar: "গাড়ি (কার)",
      vCar6: "6-সিটার বড় গাড়ি / SUV",
      vtToto: "টোটো / ই-রিকশা",
      capTotoReserve: "5-সিটার ফুল টোটো (1-5 জন)",
      capTotoShared: "সিট প্রতি (1-4 সিট বুক করুন)",
      capBike: "1 সিট (সোলো — 1 জন)",
      capAuto: "4-সিটার অটো (1-4 জন)",
      capCar4: "4-সিটার কার (1-4 জন)",
      capCar6: "6-সিটার বড় গাড়ি / SUV (5-6 জন)",
      seatQtyLabel: "সিটের সংখ্যা (1-4)",
      seatCapacityLabel: "সিট ক্ষমতা",
      emptyPickupLabel: "রাইডারের খালি পিকআপ দূরত্ব",
      emptyPickupAutoHint: "কাছের অনলাইন রাইডার থেকে হিসাব (প্রথম {km} km ফ্রি, এরপর +₹{rate}/km)",
      fareBreakdownTitle: "স্বচ্ছ ভাড়ার হিসাব",
      viewRateCardBtn: "[[clipboard]] রেট কার্ড",
      rateCardTitle: "[[clipboard]] ZipToto লাইভ রেট কার্ড",
      rateCardSub: "ZipToto অ্যাডমিন থেকে সিঙ্ক করা বর্তমান স্বচ্ছ ভাড়ার তালিকা।",
      rateBaseUpTo: "{km} km পর্যন্ত ₹{base}",
      rateThenPerKm: "এরপর ₹{per}/km",
      rateMidDetail: "₹{base} ({km1} km) • ₹{mid} ({km2} km) • +₹{per}/km",
      ratePickupExtra: "খালি পিকআপ চার্জ: {free} km পর্যন্ত ফ্রি, এরপর ₹{per}/km",
      rateNightExtra: "নাইট চার্জ (9 PM - 5 AM): ₹{amt} ({status})",
      rateNightOn: "চালু",
      rateNightOff: "বন্ধ",
      min2PaxNote: "কমপক্ষে 2 জন",
      applyRecommendedFaresBtn: "[[bolt]] রেকমেন্ডেড ভাড়া সেট করুন",
      toastRecommendedFaresApplied: "নতুন রেকমেন্ডেড ভাড়া ক্লাউডে সেভ হয়েছে!",
      adminNavRides: "রাইডস",
      adminNavRidersUtr: "রাইডার ও UTR",
      adminNavFares: "ভাড়া",
      adminSecurityUpiHeading: "অ্যাডমিন UPI, পাসওয়ার্ড ও সাপোর্ট",
      saveAdminSecurityBtn: "UPI, পাসওয়ার্ড ও কন্টাক্ট সেভ করুন",
      navHome: "হোম",
      navRides: "রাইডস",
      navPass: "পাস",
      navSettings: "সেটিংস",
      backBtn: "ফিরুন",
      settingsYouBtn: "আপনি",
      settingsBtn: "সেটিংস",
      customerSettingsTitle: "[[settings]] আপনি ও সেটিংস",
      driverSettingsTitle: "[[settings]] রাইডার সেটিংস",
      settingsMyProfile: "আমার প্রোফাইল",
      settingsRiderProfile: "রাইডার ও গাড়ির প্রোফাইল",
      settingsEditSwitchBtn: "[[user]] এডিট / বদলান",
      logoutBtn: "[[logout]] লগআউট",
      settingsLanguage: "ভাষা",
      settingsSavedPlaces: "সেভ করা জায়গা",
      clearBtn: "মুছুন",
      settingsNotSaved: "সেভ করা নেই",
      settingsQuickLinks: "কুইক লিংক ও সুরক্ষা",
      settingsRecentRidesBtn: "[[history]] সাম্প্রতিক রাইড",
      settingsHelplineBtn: "[[phone]] হেল্পলাইন",
      settingsSosBtn: "[[shield]] ইমার্জেন্সি SOS (112)",
      settingsPrivacyTermsBtn: "[[lock]] প্রাইভেসি পলিসি ও শর্তাবলী",
      settingsPassTrialTitle: "0% পাস / ট্রায়াল স্ট্যাটাস",
      settingsRechargeShortcutBtn: "[[history]] রিচার্জ ও হিস্ট্রি",
      settingsSoundLangTitle: "সাউন্ড অ্যালার্ট ও ভাষা",
      settingsSoundOn: "[[volume]] সাউন্ড অ্যালার্ট: চালু",
      settingsSoundOff: "[[volumeOff]] সাউন্ড অ্যালার্ট: বন্ধ",
      settingsToolsSupport: "টুলস ও সাপোর্ট",
      settingsQrStickerBtn: "[[qr]] আমার QR স্টিকার",
      toastSavedPlaceCleared: "সেভ করা জায়গা মুছে ফেলা হয়েছে।",
      toastCustomerLoggedOut: "লগআউট হয়েছে। নতুন নাম্বার দিয়ে লগইন করুন।",
      requestCustomerCallBtn: "[[phone]] কাস্টমারকে কল রিকোয়েস্ট পাঠান",
      toastCallRequestSent: "কাস্টমারকে কল রিকোয়েস্ট পাঠানো হয়েছে",
      callRequestBannerText: "[[phone]] আপনার রাইডার পিকআপ কনফার্ম করতে চান — কল করতে ট্যাপ করুন",
      qmDrvAtPickup: "আমি পিকআপে পৌঁছেছি",
      qmDrvCantFind: "লোকেশন বুঝতে পারছি না, দয়া করে কল করুন",
      qmDrv2Min: "2 মিনিটে পৌঁছাচ্ছি",
      settingsNotLoggedIn: "লগইন করা নেই",
      kycApprovedShort: "KYC ভেরিফাইড",
      kycPendingShort: "KYC পেন্ডিং",
      adminDefaultPwReminder: "সুরক্ষা সতর্কতা: আপনি প্রাথমিক অ্যাডমিন পাসওয়ার্ড ব্যবহার করছেন। অনুগ্রহ করে এখনই Fares & Settings-এ গিয়ে নতুন 6-20 অক্ষরের পাসওয়ার্ড সেট করুন।",
      nightActiveBadge: "নাইট চার্জ চালু",
      rideFareLabel: "রাইড ভাড়া",
      homePickupChargeLabel: "বাড়ি থেকে পিকআপ চার্জ",
      nightChargeLabel: "নাইট চার্জ (রাত 9টা - ভোর 5টা)",
      totalFareLabel: "মোট ভাড়া",
      paymentMethodLabel: "রাইডারকে সরাসরি পেমেন্ট",
      payCash: "ক্যাশ",
      payUpi: "UPI",
      confirmBookingBtn: "এখনই রাইড বুক করুন",
      recentRidesTitle: "সাম্প্রতিক রাইড",
      driverProfileTitle: "রাইডার অ্যাকাউন্ট",
      newDriverBtn: "+ নতুন রাইডার",
      selectDriverLabel: "রাইডার প্রোফাইল পরিবর্তন করুন",
      registerDriverTitle: "নতুন রাইডার রেজিস্ট্রেশন (30 দিন ফ্রি ট্রায়াল)",
      driverNameLabel: "রাইডারের পুরো নাম",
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
      googleEmbedBannerMsg: "আসল Google Maps ভিউ চলছে (₹0 ফ্রি এমবেড)",
      callPassenger: "যাত্রীকে কল করুন",
      openMapsPickup: "পিকআপ Google Maps-এ খুলুন",
      openMapsDrop: "ড্রপ Google Maps-এ খুলুন",
      enterOtpLabel: "যাত্রীর 4-সংখ্যার OTP লিখুন",
      startRideBtn: "OTP যাচাই ও রাইড শুরু",
      completeRideBtn: "রাইড সম্পূর্ণ করুন ও ভাড়া নিন",
      incomingRequestsTitle: "নতুন রাইড রিকোয়েস্ট",
      dispatchRadiusHint: "{km} km-এর মধ্যে কাছাকাছি {vehicle} ({seats}-সিটার) রাইড দেখানো হচ্ছে",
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
      adminLockHint: "ভাড়া, ডিসপ্যাচ রেডিয়াস, রাইডার, UTR, লোকাল স্টপ এবং Firebase পরিচালনা করতে অ্যাডমিন পাসওয়ার্ড দিন।",
      unlockBtn: "আনলক করুন",
      adminDashboardTitle: "ZipToto অ্যাডমিন কন্ট্রোল",
      adminDashboardSub: "ভাড়া, রাইডার, UTR অ্যাপ্রুভাল ও ক্লাউড সিঙ্ক",
      lockBtn: "লক",
      kpiTotalRides: "মোট রাইড",
      kpiActiveRides: "চলমান",
      kpiDrivers: "রাইডার",
      kpiPendingUtr: "পেন্ডিং UTR",
      adminTabRides: "রাইডস",
      adminTabDrivers: "রাইডার",
      adminTabRecharges: "UTR অ্যাপ্রুভাল",
      adminTabStops: "লোকাল স্টপ",
      adminTabFares: "ভাড়া ও ডিসপ্যাচ",
      adminTabFirebase: "ক্লাউড ও ম্যাপ",
      allRidesTitle: "সকল রাইড",
      manageDriversTitle: "রাইডার পরিচালনা",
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
      smartDispatchHeading: "কাছাকাছি রাইডার স্মার্ট ডিসপ্যাচ",
      dispatchRadiusLabel: "কাছাকাছি ডিসপ্যাচ রেডিয়াস (km)",
      dispatchExpandLabel: "30 সেকেন্ড পর 2x রেডিয়াস বাড়বে",
      otherVehiclesHeading: "বাইক, অটো, 4-সিটার কার ও 6-সিটার SUV ভাড়া",
      pickupAndNightHeading: "খালি পিকআপ চার্জ ও নাইট চার্জ",
      pickupFreeKmLabel: "ফ্রি পিকআপ দূরত্ব (km)",
      pickupRateLabel: "অতিরিক্ত পিকআপ চার্জ (₹/km)",
      nightToggleLabel: "নাইট চার্জ (রাত 9টা - ভোর 5টা)",
      enabledOpt: "চালু",
      disabledOpt: "বন্ধ",
      nightAmountLabel: "নাইট চার্জ (₹)",
      driverPassSettingsHeading: "রাইডার পাস, ওয়ালেট ও অ্যাডমিন UPI",
      billingModeLabel: "রাইডার বিলিং মোড",
      modePass: "0% কমিশন পাস (ডেইলি/সাপ্তাহিক)",
      modeWallet: "রাইড প্রতি ওয়ালেট চার্জ",
      walletFeeLabel: "ওয়ালেট ফি / রাইড (₹)",
      dailyPassPriceLabel: "ডেইলি পাস (₹)",
      weeklyPassPriceLabel: "সাপ্তাহিক পাস (₹)",
      adminPinLabel: "অ্যাডমিন PIN",
      saveSettingsBtn: "ভাড়া ও ডিসপ্যাচ সেটিংস সেভ করুন",
      driverGoogleMapsTitle: "রাইডার-অনলি Google Maps API Key (ঐচ্ছিক)",
      driverGoogleMapsHint: "কোটা বাঁচাতে শুধুমাত্র driver.html-এ রাইড অ্যাক্সেপ্ট করার পর লোড হবে (index.html-এ নয়)। খালি রাখলে ফ্রি Leaflet + OSRM ও ফ্রি Google Maps এমবেড চলবে।",
      saveKeyBtn: "Key সেভ করুন",
      firebaseSetupTitle: "Firebase রিয়েল-টাইম ক্লাউড সিঙ্ক",
      firebaseSetupHint: "সব 3টি পেজে (index.html, driver.html, admin.html) ziptoto_rides, ziptoto_drivers, ziptoto_recharges এবং ziptoto_local_stops লাইভ সিঙ্ক করতে Firebase Web Config JSON পেস্ট করুন।",
      connectFirebaseBtn: "সেভ ও Firebase কানেক্ট",
      disconnectFirebaseBtn: "অফলাইন মোড চালু করুন",
      resetDemoBtn: "ডেমো ডেটা রিসেট",
      qrModalTitle: "প্রিন্টেবল টোটো QR স্টিকার",
      saveStickerPngBtn: "PNG স্টিকার ডাউনলোড করুন",
      nearbyDriversCount: "{km} km-এর মধ্যে {n} জন {vehicle} রাইডার",
      distancePickupBadge: "[[pin]] {km} km দূরে • পিকআপ চার্জ: ₹{charge}",
      goOnline: "অনলাইন হোন",
      goOffline: "অনলাইন (বিরতি দিতে ট্যাপ)",
      statusPending: "রাইডার খোঁজা হচ্ছে",
      statusAccepted: "রাইডার আসছেন",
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
      toastRideBooked: "রাইড বুক হয়েছে! পিকআপে রাইডারকে OTP {otp} বলুন।",
      toastRideAccepted: "রাইড অ্যাক্সেপ্ট হয়েছে! পিকআপের লাইভ নেভিগেশন শুরু হয়েছে।",
      toastOtpWrong: "ভুল OTP! যাত্রীর কাছ থেকে 4-সংখ্যার OTP জেনে নিন।",
      toastRideStarted: "OTP যাচাই সফল! ড্রপের রাস্তা দেখানো হচ্ছে।",
      toastRideCompleted: "রাইড সম্পন্ন! ₹{fare} ({pay}) সংগ্রহ করুন।",
      toastRideCancelled: "রাইড বাতিল করা হয়েছে।",
      toastSettingsSaved: "ভাড়া ও ডিসপ্যাচ সেটিংস সেভ হয়েছে!",
      toastMapsKeySaved: "রাইডার Google Maps API Key সেভ হয়েছে!",
      toastStopAdded: "লোকাল গ্রাম / স্ট্যান্ড ডিরেক্টরিতে যোগ হয়েছে!",
      toastStopDeleted: "লোকাল স্টপ মুছে ফেলা হয়েছে।",
      toastDriverRegistered: "30 দিনের ফ্রি ট্রায়ালসহ রেজিস্ট্রেশন সম্পন্ন! অ্যাডমিন অফিস থেকে অ্যাপ্রুভ করুন।",
      toastUtrSubmitted: "UTR জমা হয়েছে! অ্যাডমিন শীঘ্রই অ্যাপ্রুভ করবেন।",
      toastUtrApproved: "UTR অ্যাপ্রুভ হয়েছে এবং পাস/ওয়ালেট চালু হয়েছে!",
      toastDriverApproved: "রাইডার অ্যাপ্রুভ হয়েছে!",
      toastCopied: "অ্যাডমিন UPI ID কপি হয়েছে!",
      toastPinWrong: "ভুল অ্যাডমিন PIN।",
      toastNeedApproval: "আপনার রাইডার অ্যাকাউন্ট অ্যাডমিন অ্যাপ্রুভালের অপেক্ষায় আছে।",
      toastNeedPass: "আপনার 30 দিনের ফ্রি ট্রায়াল শেষ। রাইড নিতে ডেইলি/সাপ্তাহিক পাস রিচার্জ করুন।",
      toastNeedWallet: "ওয়ালেট ব্যালেন্স কম। রাইড নিতে UPI দিয়ে রিচার্জ করুন।",
      toastGpsDetected: "GPS লোকেশন আপডেট হয়েছে।",
      toastGpsFailed: "GPS পাওয়া যায়নি। ম্যাপে ট্যাপ করে লোকেশন দিন।",
      toastFillFields: "অনুগ্রহ করে পিকআপ, ড্রপ, আপনার নাম এবং 10 সংখ্যার ফোন নম্বর দিন।",
      toastFirebaseConnected: "Firebase ক্লাউড সিঙ্ক যুক্ত হয়েছে!",
      toastFirebaseError: "সঠিক Firebase JSON কনফিগ দিন।",
      toastOfflineMode: "অফলাইন LocalStorage ডেমো মোডে পরিবর্তন হয়েছে।",
      toastDemoReset: "ডেমো ডেটা রিসেট করা হয়েছে।",
      soundAlertsOn: "সাউন্ড ও অ্যালার্ট: ON",
      soundAlertsOff: "সাউন্ড ও অ্যালার্ট: OFF",
      newRideAlertTitle: "[[bell]] নতুন রাইড রিকোয়েস্ট!",
      muteStopRingBtn: "মিউট / রিং বন্ধ",
      notifNewRideTitle: "নতুন ZipToto রাইড!",
      fullScreenBtn: "[[expand]] ফুল স্ক্রিন",
      trackRiderBtn: "[[pin]] রাইডার ট্র্যাক করুন",
      addMissingPlaceBtn: "[[plus]] নতুন জায়গা যোগ করুন",
      addMissingPlaceTitle: "নতুন জায়গা / দোকান যোগ করুন",
      detectingLiveGps: "লাইভ GPS খোঁজা হচ্ছে...",
      gpsDetectedAreaStatus: "লাইভ GPS পাওয়া গেছে: {area}",
      gpsTapMapHint: "GPS পাওয়া যায়নি — লোকেশন চালু করুন অথবা ম্যাপে সঠিক জায়গায় ট্যাপ করুন।",
      placeAreaLabel: "এলাকা ও জেলা (অটো-ডিটেক্টেড)",
      placeAreaPlaceholder: "যেমন: বারুইপুর, South 24 Parganas, West Bengal",
      toastAllowGpsOrTapMap: "সাবমিট করার আগে দয়া করে GPS চালু করুন অথবা ম্যাপে আপনার সঠিক জায়গায় ট্যাপ করুন।",
      privacyTermsFooterBtn: "প্রাইভেসি পলিসি ও শর্তাবলী",
      openFullPolicyLink: "সম্পূর্ণ পেজ",
      privacyModalTitle: "ZipToto প্রাইভেসি পলিসি ও শর্তাবলী",
      openFullPolicyBtn: "সম্পূর্ণ প্রাইভেসি পেজ খুলুন",
      closeBtn: "বন্ধ করুন",
      riderAgreeTermsLabel: "আমি ZipToto প্রাইভেসি পলিসি ও রাইডার শর্তাবলীতে সম্মত",
      readPolicyLink: "(পড়ুন)",
      toastAgreeTermsRequired: "সাবমিট করার আগে দয়া করে ZipToto প্রাইভেসি পলিসি ও রাইডার শর্তাবলীতে টিক দিন।",
      supportContactLabel: "সাপোর্ট ও অভিযোগ যোগাযোগ (ফোন / হোয়াটসঅ্যাপ / ইমেইল)",
      supportContactPlaceholder: "যেমন: ফোন/হোয়াটসঅ্যাপ: +91-98300-00000 • ইমেইল: support@ziptoto.in",
      toastFaresSavedCloud: "ভাড়া ও সেটিংস ক্লাউডে সেভ হয়েছে!",
      custWelcomeTitle: "ZipToto-তে স্বাগতম",
      custWelcomeSub: "কয়েক সেকেন্ডে লোকাল টোটো, বাইক, অটো ও গাড়ি বুক করুন। 1 বার কুইক সেটআপ।",
      continueBtn: "এগিয়ে যান",
      switchLogoutShort: "বদলান",
      savedHomeLabel: "বাড়ি (Home)",
      savedShopLabel: "দোকান (Shop)",
      setHomeShort: "+ বাড়ি সেভ",
      setShopShort: "+ দোকান সেভ",
      whereToPromptLabel: "কোথায় যাবেন? (ড্রপ লোকেশন লিখুন)",
      whereToPlaceholder: "কোথায় যাবেন? বাজার, স্টেশন, হাসপাতাল খুঁজুন...",
      bestValueBadge: "বেস্ট ভ্যালু",
      min2PaxHint: "কমপক্ষে 2 জন",
      perPersonSuffix: "/ জন",
      bookingForLabel: "কার জন্য বুকিং",
      forMyselfBtn: "নিজের জন্য",
      forSomeoneElseBtn: "অন্য কারো জন্য",
      otherRiderNameLabel: "যাত্রীর নাম",
      otherRiderNamePlaceholder: "বন্ধু বা পরিবারের নাম",
      otherRiderPhoneLabel: "যাত্রীর মোবাইল",
      confirmAndBookBtn: "কনফার্ম ও বুক করুন",
      rideNowBtn: "[[bolt]] এখনই রাইড",
      scheduleLaterBtn: "[[calendar]] পরে শিডিউল করুন",
      schedToday: "আজ",
      schedTomorrow: "আগামীকাল",
      schedPickDate: "তারিখ বাছুন",
      schedDateLabel: "তারিখ (7 দিন পর্যন্ত)",
      schedTimeLabel: "পিকআপ সময়",
      scheduledBadgePrefix: "[[calendar]] শিডিউলড: ",
      scheduledForLabel: "[[calendar]] শিডিউলড: {time}",
      upcomingScheduledRideTitle: "[[calendar]] আসন্ন শিডিউলড রাইড",
      arrivedAtPickupBtn: "[[pin]] আমি পিকআপে পৌঁছে গেছি",
      toastScheduleFutureTime: "দয়া করে এখন থেকে অন্তত 5 মিনিট পরের সময় বাছুন (7 দিনের মধ্যে)।",
      toastScheduledRideBooked: "{time}-এর জন্য বুক হয়েছে! স্টার্ট OTP: {otp}",
      toastDriverArrived: "পিকআপে পৌঁছানো মার্ক হয়েছে! যাত্রীর থেকে 4-সংখ্যার OTP নিন।",
      riderArrivedShareOtp: "[[pin]] রাইডার পিকআপে পৌঁছে গেছেন — OTP দিন",
      driverPasswordLabel: "পাসওয়ার্ড",
      passwordPlaceholder: "পাসওয়ার্ড দিন (6-20 অক্ষর)",
      createPasswordLabel: "পাসওয়ার্ড তৈরি করুন (6-20 অক্ষর)",
      newPasswordPlaceholder: "অক্ষর ও সংখ্যা (6-20 অক্ষর)",
      confirmPasswordPlaceholder: "আবার নতুন পাসওয়ার্ড দিন",
      callAdminResetBtn: "[[phone]] পাসওয়ার্ড ভুলে গেছেন? অ্যাডমিনকে কল করুন (9239413517)",
      changePasswordBtn: "[[key]] পাসওয়ার্ড বদলান",
      changePasswordTitle: "পাসওয়ার্ড পরিবর্তন করুন",
      mustChangePwBanner: "অ্যাডমিন আপনার পাসওয়ার্ড রিসেট করেছেন। অনলাইন যাওয়ার আগে নতুন পাসওয়ার্ড (6-20 অক্ষর) সেট করুন।",
      currentPasswordLabel: "বর্তমান পাসওয়ার্ড",
      newPasswordLabel: "নতুন পাসওয়ার্ড (6-20 অক্ষর)",
      confirmPasswordLabel: "নতুন পাসওয়ার্ড নিশ্চিত করুন",
      saveNewPasswordBtn: "নতুন পাসওয়ার্ড সেভ করুন",
      adminPasswordPlaceholder: "অ্যাডমিন পাসওয়ার্ড দিন",
      adminPasswordLabel: "নতুন অ্যাডমিন পাসওয়ার্ড (6-20 অক্ষর)",
      adminNewPasswordPlaceholder: "একই রাখতে খালি রাখুন",
      adminResetPwBtn: "[[key]] পাসওয়ার্ড রিসেট",
      adminResetPwTitle: "রাইডার পাসওয়ার্ড রিসেট",
      tempPasswordLabel: "অস্থায়ী পাসওয়ার্ড (6-20 অক্ষর)",
      tempPasswordPlaceholder: "অস্থায়ী পাসওয়ার্ড লিখুন",
      genTempPwBtn: "[[dice]] অস্থায়ী পাসওয়ার্ড তৈরি করুন",
      tempPasswordHint: "পরের বার লগইন করার সাথে সাথে রাইডারকে নিজের নতুন পাসওয়ার্ড সেট করতে হবে।",
      saveTempPwBtn: "অস্থায়ী পাসওয়ার্ড সেট করুন",
      phoneHiddenBadge: "[[lock]] নম্বর গোপন",
      toastWeakPassword: "শক্তিশালী পাসওয়ার্ড দিন (6-20 অক্ষর; 1234, 123456, 0000, password এড়িয়ে চলুন)।",
      toastPwMismatch: "নতুন পাসওয়ার্ড এবং কনফার্ম পাসওয়ার্ড মেলেনি।",
      toastCurPwWrong: "বর্তমান পাসওয়ার্ড সঠিক নয়।",
      toastPwUpdated: "পাসওয়ার্ড নিরাপদে আপডেট হয়েছে!",
      toastTempPwSaved: "অস্থায়ী পাসওয়ার্ড সেট হয়েছে! রাইডার লগইনের পর এটি বদলাবেন।",
      toastMustChangePwFirst: "অনলাইন যাওয়ার আগে অনুগ্রহ করে নিজের নতুন পাসওয়ার্ড সেট করুন।",
      boostFareLabel: "দ্রুত রাইড চান? ভাড়া বুস্ট করুন:",
      toastFareBoosted: "+₹{amt} বুস্ট যোগ হয়েছে! কাছের রাইডারদের জানানো হয়েছে।",
      toastSavedPlace: "আপনার {slot} হিসেবে সেভ হয়েছে!",
      toastSetPlaceFirst: "আগে '+ বাড়ি সেভ' বা '+ দোকান সেভ' ট্যাপ করে লোকেশন সেভ করুন।",
      placeNameLabel: "জায়গা / দোকান / পাড়ার নাম",
      placeNamePlaceholder: "যেমন: ঘোষ মেডিকেল, পূর্ব পাড়া, নতুন বাজার",
      placeCategoryLabel: "ক্যাটাগরি",
      catMarket: "বাজার (Market)",
      catShop: "দোকান (Shop)",
      catPara: "পাড়া / গ্রাম",
      catStand: "স্ট্যান্ড (Stand)",
      catLandmark: "ল্যান্ডমার্ক",
      submitPlaceBtn: "অ্যাডমিন অনুমোদনের জন্য পাঠান",
      toastSubmittedApproval: "ধন্যবাদ! অ্যাডমিন অনুমোদনের জন্য পাঠানো হয়েছে।",
      recordRoadBtn: "[[road]] রাস্তা রেকর্ড",
      stopRoadBtn: "[[stop]] রেকর্ড বন্ধ ({n} pts)",
      toastRoadRecStarted: "রাস্তা রেকর্ড শুরু হয়েছে! রাস্তা দিয়ে চলুন, শেষে আবার ট্যাপ করে সেভ করুন।",
      toastRoadTooShort: "রাস্তা রেকর্ড করতে কমপক্ষে 15m চলুন (2+ GPS পয়েন্ট দরকার)।",
      promptRoadName: "রাস্তা / গলির নাম লিখুন (ঐচ্ছিক):",
      pendingCommunityTitle: "পেন্ডিং কমিউনিটি সাবমিশন",
      approvedStopsHeading: "অনুমোদিত লোকাল স্টপ ও জায়গা",
      approvedRoadsHeading: "অনুমোদিত গ্রামের রাস্তা",
      noPendingCommunity: "কোনো পেন্ডিং কমিউনিটি সাবমিশন নেই।",
      noApprovedRoads: "এখনো কোনো অনুমোদিত গ্রামের রাস্তা নেই।",
      previewOnMapBtn: "প্রিভিউ",
      toastPlaceApproved: "জায়গাটি অনুমোদিত হয়েছে এবং ম্যাপে লাইভ!",
      toastRoadApproved: "গ্রামের রাস্তাটি অনুমোদিত হয়েছে এবং ম্যাপে লাইভ!",
      toastRoadDeleted: "রাস্তা ডিলিট করা হয়েছে।",
      liveEtaArrived: "[[pin]] রাইডার একদম কাছে চলে এসেছেন",
      liveEtaComing: "[[scooter]] গাড়ি {dist} দূরে • ~{min} মিনিটে পৌঁছাবে",
      liveEtaToDrop: "[[flag]] ড্রপ পর্যন্ত {dist} • ~{min} মিনিট বাকি",
      exitFullscreenBtn: "[[close]] বন্ধ",
      rerouteBtn: "রি-রুট",
      switchRouteBtn: "রুট বদলান",
      googleMapsShortBtn: "Google Maps",
      callShortBtn: "কল",
      toastRerouting: "সবচেয়ে ছোট রুট খোঁজা হচ্ছে...",
      toastSwitchedRoute: "বিকল্প রুটে বদলানো হয়েছে ({km} km)।",
      toastNoAltRoute: "এই রাস্তার জন্য অন্য কোনো বিকল্প রুট নেই।",
      pendingDebugDistNote: "{n}টি পেন্ডিং রাইড পাওয়া গেছে ({km} km দূরে — লোকেশন ভুল হলে Update GPS ট্যাপ করুন)",
      pendingDebugDistNotePlural: "{n}টি পেন্ডিং রাইড পাওয়া গেছে ({km} km দূরে — লোকেশন ভুল হলে Update GPS ট্যাপ করুন)",
      pendingDebugVehNote: "{n}টি পেন্ডিং রাইড অন্য গাড়ি বা সিটের জন্য পাওয়া গেছে ({km} km দূরে)",
      pendingDebugVehNotePlural: "{n}টি পেন্ডিং রাইড অন্য গাড়ি বা সিটের জন্য পাওয়া গেছে ({km} km দূরে)",
      toastAlertsMuted: "রিংটোন বন্ধ করা হয়েছে।",
      editBtn: "এডিট",
      saveProfileBtn: "প্রোফাইল সেভ করুন (একবারই)",
      passRechargeBtn: "পাস ও রিচার্জ",
      todayEarningsLabel: "আজকের আয়",
      todayTripsLabel: "আজকের ট্রিপ",
      quickMsgTitle: "রাইডারকে 1-ট্যাপ মেসেজ পাঠান",
      quickMsgToPassTitle: "যাত্রীকে 1-ট্যাপ মেসেজ পাঠান",
      qmDrvGate: "আমি আপনার গেটের সামনে",
      qmDrv3Min: "3 মিনিটে পৌঁছাচ্ছি",
      qmPassComing: "2 মিনিটে আসছি",
      qmPassMainRoad: "মেইন রোডের পাশে আছি",
      qmCallMe: "আমাকে কল করুন",
      driverCancelNoShowBtn: "বাতিল / কাস্টমার নেই",
      selectCancelReasonLabel: "বাতিলের কারণ বেছে নিন (1-ট্যাপ):",
      reasonNoShow: "কাস্টমার নেই (No-Show)",
      reasonWrongLoc: "ভুল লোকেশন",
      reasonVehicle: "গাড়ির সমস্যা",
      rejectSkipBtn: "রিজেক্ট / স্কিপ",
      statusCancelledByDriver: "রাইডার বাতিল করেছেন",
      driverCancelledMsg: "রাইডার রাইড বাতিল করেছেন — কারণ: {reason}",
      quickMsgFromDriver: "[[chat]] রাইডার: {msg}",
      quickMsgFromPassenger: "[[chat]] যাত্রী: {msg}",
      toastQuickMsgSent: "কুইক মেসেজ পাঠানো হয়েছে!",
      toastRideSkipped: "রাইড স্কিপ করা হয়েছে।",
      toastCancelledByDriver: "রাইড বাতিল ({reason})। আপনি নতুন রাইডের জন্য ফ্রি।",
      toastProfileSaved: "প্রোফাইল সেভ হয়েছে! পরের বার আর লিখতে হবে না।",
      driverLoginTab: "রাইডার লগইন",
      driverRegisterTab: "নতুন রাইডার + KYC",
      driverLoginTitle: "রাইডার সাইন ইন",
      driverLoginHint: "আপনার রেজিস্টার্ড 10 সংখ্যার মোবাইল নম্বর ও 4 সংখ্যার গোপন PIN দিন।",
      driverPinLabel: "4-সংখ্যার গোপন PIN",
      driverLoginBtn: "রাইডার অ্যাপে লগইন করুন",
      demoDriverLoginHint: "আপনার রেজিস্টার্ড 10-সংখ্যার মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন।",
      createPinLabel: "4-সংখ্যার লগইন PIN তৈরি করুন",
      vehicleAndSeatsLabel: "গাড়ির ধরন ও সিট",
      optToto5: "টোটো (5-সিট)",
      optBike1: "বাইক (1-সিট)",
      optAuto4: "অটো (4-সিট)",
      optCar4: "কার (4-সিট)",
      optSuv6: "SUV (6-সিট)",
      homeStandLabel: "হোম স্ট্যান্ড / এলাকা",
      homeStandPlaceholder: "যেমন: আমতা বাস স্ট্যান্ড",
      basicKycHeading: "বেসিক KYC ভেরিফিকেশন",
      kycSelfieLabel: "রাইডারের সেলফি / প্রোফাইল ছবি",
      kycIdPhotoLabel: "ID / ড্রাইভিং লাইসেন্স ছবি",
      kycIdNumberLabel: "ID শেষ 4 সংখ্যা / লাইসেন্স নং (ঐচ্ছিক)",
      kycIdNumberPlaceholder: "যেমন: WB12-202400123 বা শেষ 4: 4821",
      kycPendingTitle: "KYC ভেরিফিকেশন চলছে — অফিস অ্যাপ্রুভালের অপেক্ষায়",
      kycPendingSub: "অ্যাডমিন অফিস আপনার প্রোফাইল ও ID যাচাই করছে। অ্যাপ্রুভ হলেই অনলাইন ও রাইড রিকোয়েস্ট চালু হবে।",
      logoutBtn: "লগআউট",
      kycZoomTitle: "KYC ডকুমেন্ট প্রিভিউ",
      approveKycBtn: "KYC অ্যাপ্রুভ করুন",
      rejectSuspendBtn: "রিজেক্ট / সাসপেন্ড",
      viewSelfieBtn: "সেলফি",
      viewIdBtn: "ID / লাইসেন্স",
      toastLoginSuccess: "স্বাগতম, রাইডার!",
      toastLoginFailed: "ভুল মোবাইল নম্বর বা 4-সংখ্যার PIN।",
      toastPhoneExists: "এই মোবাইল নম্বর ইতিমধ্যে রেজিস্টার্ড। লগইন করুন।",
      toastLoggedOut: "সফলভাবে লগআউট হয়েছে।",
      toastKycLocked: "KYC যাচাই চলছে। অ্যাডমিন অফিসের অ্যাপ্রুভালের জন্য অপেক্ষা করুন।",
      toastPhotoReady: "KYC ছবি কমপ্রেস ও প্রস্তুত হয়েছে।",
      baseKmLabel: "বেস km",
      baseFareLabel: "বেস ₹",
      midKmLabel: "মিড km",
      midFareLabel: "মিড ₹",
      extraPerKmLabel: "অতিরিক্ত ₹/km",
      installCustomerTitle: "ZipToto অ্যাপ ইনস্টল করুন",
      installCustomerSub: "হোম স্ক্রিন থেকে 1-ট্যাপ বুকিং ও দ্রুত লোকাল রাইড",
      installDriverTitle: "রাইডার অ্যাপ ইনস্টল করুন",
      installDriverSub: "তাৎক্ষণিক রাইড অ্যালার্ট, লাইভ GPS ও 1-ট্যাপ অ্যাক্সেস",
      installNowBtn: "ইনস্টল করুন",
      installManualGuide: "ব্রাউজার মেনু (⋮) → Add to Home Screen / Install App ট্যাপ করুন",
      toastAppInstalled: "ZipToto অ্যাপ হোম স্ক্রিনে ইনস্টল হয়েছে!",
      radarSearchingTitle: "কাছাকাছি রাইডার খোঁজা হচ্ছে...",
      radarStage1: "সবচেয়ে কাছের রাইডার খোঁজা হচ্ছে (2 km-এর মধ্যে)...",
      radarStage2: "সার্চ 5 km পর্যন্ত বাড়ানো হচ্ছে...",
      radarStage3: "{km} km দূর পর্যন্ত রাইডার খোঁজা হচ্ছে...",
      toastRideAlreadyTaken: "রাইডটি ইতিমধ্যে অন্য রাইডার নিয়ে নিয়েছেন।",
      toastGpsEnablePrompt: "অনুগ্রহ করে ফোনের GPS চালু করুন এবং কাছের রাইড পেতে 'আমার GPS আপডেট' ট্যাপ করুন।",
      syncCloudError: "ক্লাউড এরর (Rules দেখুন)",
      toastCloudPermError: "Firebase পারমিশন এরর। Firestore Security Rules যাচাই করুন।",
      toastCloudNetError: "Firebase সিঙ্ক এরর। ইন্টারনেট বা Firestore Rules দেখুন।",
      syncLocal: "লোকাল ডেমো",
      syncCloud: "Firebase লাইভ"
    },
    hi: {
      brandSubtitle: "घर से गंतव्य तक लोकल राइड",
      driverAppTag: "राइडर",
      driverAppSubtitle: "0% कमीशन राइडर पार्टनर",
      adminAppTag: "एडमिन ऑफिस",
      activeRideTitle: "आपकी एक्टिव राइड",
      rideOtpLabel: "स्टार्ट OTP",
      pickupLabel: "पिकअप लोकेशन",
      dropLabel: "ड्रॉप लोकेशन",
      verifiedDriver: "एडमिन वेरिफाइड",
      callDriver: "राइडर को कॉल करें",
      liveArrowTrackingHint: "नीचे मैप पर लाइव वाहन ऐरो चल रहा है",
      waitingDriverMsg: "नज़दीकी वेरिफाइड राइडर के राइड स्वीकार करने का इंतज़ार...",
      safetyTitle: "यात्री सुरक्षा और SOS",
      sosCall112: "SOS कॉल 112",
      sosWhatsapp: "WhatsApp लाइव GPS",
      cancelRide: "राइड रद्द करें",
      bookAnotherRide: "नई राइड बुक करें",
      tapSetPickup: "टैप: पिकअप",
      tapSetDrop: "टैप: ड्रॉप",
      satelliteViewBtn: "सैटेलाइट",
      mapViewBtn: "मैप",
      googleEmbedFreeBtn: "Google Map (फ्री व्यू)",
      liveArrowNavBtn: "लाइव ऐरो मैप",
      detectGps: "GPS उपयोग करें",
      detectingLocationStatus: "[[pin]] आपका लोकेशन खोजा जा रहा है...",
      gpsOffBannerText: "[[pin]] ऑटो पिकअप के लिए फोन का GPS चालू करें",
      detectMyLocationBtn: "[[pin]] मेरा लोकेशन खोजें",
      toastGpsUnavailable: "GPS नहीं मिला। कृपया फोन की लोकेशन चालू करके फिर प्रयास करें।",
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
      localStopBadge: "[[pin]] लोकल स्टॉप",
      passengerNameLabel: "आपका नाम",
      passengerNamePlaceholder: "अपना नाम लिखें",
      passengerPhoneLabel: "मोबाइल नंबर",
      phonePlaceholder: "10 अंकों का नंबर",
      howManyPaxLabel: "कितने यात्री जाएंगे?",
      paxSingular: "[[users]] {n} यात्री",
      paxPlural: "[[users]] {n} यात्री",
      paxSummaryTemplate: "[[users]] {pax} {paxWord} • {vehicle} ({seats} सीट)",
      paxWordOne: "यात्री",
      paxWordMany: "यात्री",
      maxSeatNote: "अधिकतम {n} सीट",
      maxSeatsNote: "अधिकतम {n} सीट",
      chooseVehicleTitle: "वाहन चुनें",
      vTotoReserve: "टोटो रिज़र्व",
      vTotoShared: "टोटो शेयर सीट",
      vBike: "बाइक",
      vAuto: "ऑटो",
      vCar: "कार",
      vCar6: "6-सीटर बड़ी कार / SUV",
      vtToto: "टोटो / ई-रिक्शा",
      capTotoReserve: "5-सीटर फुल टोटो (1-5 लोग)",
      capTotoShared: "प्रति सीट (1-4 सीट बुक करें)",
      capBike: "1 सीट (सोलो — 1 व्यक्ति)",
      capAuto: "4-सीटर ऑटो (1-4 लोग)",
      capCar4: "4-सीटर कार (1-4 लोग)",
      capCar6: "6-सीटर बड़ी कार / SUV (5-6 लोग)",
      seatQtyLabel: "सीटों की संख्या (1-4)",
      seatCapacityLabel: "सीट क्षमता",
      emptyPickupLabel: "राइडर की खाली पिकअप दूरी",
      emptyPickupAutoHint: "नज़दीकी ऑनलाइन राइडर से गणना ({km} km तक फ्री, फिर +₹{rate}/km)",
      fareBreakdownTitle: "पारदर्शी किराया विवरण",
      viewRateCardBtn: "[[clipboard]] रेट कार्ड",
      rateCardTitle: "[[clipboard]] ZipToto लाइव रेट कार्ड",
      rateCardSub: "ZipToto एडमिन से सिंक की गई वर्तमान पारदर्शी किराया सूची।",
      rateBaseUpTo: "{km} km तक ₹{base}",
      rateThenPerKm: "बाद में ₹{per}/km",
      rateMidDetail: "₹{base} ({km1} km) • ₹{mid} ({km2} km) • +₹{per}/km",
      ratePickupExtra: "खाली पिकअप चार्ज: {free} km तक फ्री, फिर ₹{per}/km",
      rateNightExtra: "नाइट चार्ज (9 PM - 5 AM): ₹{amt} ({status})",
      rateNightOn: "चालू",
      rateNightOff: "बंद",
      min2PaxNote: "कम से कम 2 यात्री",
      applyRecommendedFaresBtn: "[[bolt]] रेकमेंडेड किराया लागू करें",
      toastRecommendedFaresApplied: "रेकमेंडेड किराया क्लाउड में सेव हो गया!",
      adminNavRides: "राइड्स",
      adminNavRidersUtr: "राइडर और UTR",
      adminNavFares: "किराया",
      adminSecurityUpiHeading: "एडमिन UPI, पासवर्ड और सपोर्ट",
      saveAdminSecurityBtn: "UPI, पासवर्ड और संपर्क सेव करें",
      navHome: "होम",
      navRides: "राइड्स",
      navPass: "पास",
      navSettings: "सेटिंग्स",
      backBtn: "वापस",
      settingsYouBtn: "आप",
      settingsBtn: "सेटिंग्स",
      customerSettingsTitle: "[[settings]] आप और सेटिंग्स",
      driverSettingsTitle: "[[settings]] राइडर सेटिंग्स",
      settingsMyProfile: "मेरी प्रोफाइल",
      settingsRiderProfile: "राइडर और वाहन प्रोफाइल",
      settingsEditSwitchBtn: "[[user]] एडिट / बदलें",
      logoutBtn: "[[logout]] लॉगआउट",
      settingsLanguage: "भाषा",
      settingsSavedPlaces: "सेव की गई जगहें",
      clearBtn: "हटाएं",
      settingsNotSaved: "सेव नहीं है",
      settingsQuickLinks: "क्विक लिंक और सुरक्षा",
      settingsRecentRidesBtn: "[[history]] हाल की राइड्स",
      settingsHelplineBtn: "[[phone]] हेल्पलाइन",
      settingsSosBtn: "[[shield]] इमरजेंसी SOS (112)",
      settingsPrivacyTermsBtn: "[[lock]] प्राइवेसी पॉलिसी और शर्तें",
      settingsPassTrialTitle: "0% पास / ट्रायल स्टेटस",
      settingsRechargeShortcutBtn: "[[history]] रिचार्ज और हिस्ट्री",
      settingsSoundLangTitle: "साउंड अलर्ट और भाषा",
      settingsSoundOn: "[[volume]] साउंड अलर्ट: चालू",
      settingsSoundOff: "[[volumeOff]] साउंड अलर्ट: बंद",
      settingsToolsSupport: "टूल्स और सपोर्ट",
      settingsQrStickerBtn: "[[qr]] मेरा QR स्टिकर",
      toastSavedPlaceCleared: "सेव की गई जगह हटा दी गई।",
      toastCustomerLoggedOut: "लॉगआउट हो गया। किसी भी नंबर से लॉगिन करें।",
      requestCustomerCallBtn: "[[phone]] ग्राहक से कॉल रिक्वेस्ट करें",
      toastCallRequestSent: "ग्राहक को कॉल रिक्वेस्ट भेज दी गई है",
      callRequestBannerText: "[[phone]] आपके राइडर पिकअप कन्फर्म करना चाहते हैं — कॉल करने के लिए टैप करें",
      qmDrvAtPickup: "मैं पिकअप पर हूँ",
      qmDrvCantFind: "लोकेशन नहीं मिल रही, कृपया कॉल करें",
      qmDrv2Min: "2 मिनट में पहुँच रहा हूँ",
      settingsNotLoggedIn: "लॉगिन नहीं है",
      kycApprovedShort: "KYC वेरिफाइड",
      kycPendingShort: "KYC पेंडिंग",
      adminDefaultPwReminder: "सुरक्षा सूचना: आप प्रारंभिक एडमिन पासवर्ड का उपयोग कर रहे हैं। कृपया तुरंत Fares & Settings में जाकर नया 6-20 अक्षरों का पासवर्ड सेट करें।",
      nightActiveBadge: "नाइट चार्ज लागू",
      rideFareLabel: "राइड किराया",
      homePickupChargeLabel: "होम पिकअप चार्ज",
      nightChargeLabel: "नाइट चार्ज (रात 9 - सुबह 5)",
      totalFareLabel: "कुल किराया",
      paymentMethodLabel: "राइडर को सीधा भुगतान",
      payCash: "कैश",
      payUpi: "UPI",
      confirmBookingBtn: "अभी राइड बुक करें",
      recentRidesTitle: "हाल की राइड्स",
      driverProfileTitle: "राइडर अकाउंट",
      newDriverBtn: "+ नया राइडर",
      selectDriverLabel: "एक्टिव राइडर प्रोफ़ाइल चुनें",
      registerDriverTitle: "नया राइडर रजिस्टर करें (30 दिन फ्री ट्रायल)",
      driverNameLabel: "राइडर का पूरा नाम",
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
      googleEmbedBannerMsg: "ओरिजिनल Google Maps व्यू (₹0 फ्री एम्बेड)",
      callPassenger: "यात्री को कॉल करें",
      openMapsPickup: "पिकअप Google Maps में खोलें",
      openMapsDrop: "ड्रॉप Google Maps में खोलें",
      enterOtpLabel: "यात्री का 4-अंक का स्टार्ट OTP दर्ज करें",
      startRideBtn: "OTP सत्यापित करें और राइड शुरू करें",
      completeRideBtn: "राइड पूरी करें और किराया लें",
      incomingRequestsTitle: "नई राइड रिक्वेस्ट",
      dispatchRadiusHint: "{km} km के भीतर नज़दीकी {vehicle} ({seats}-सीटर) राइड्स दिख रही हैं",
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
      adminLockHint: "किराया, डिस्पैच रेडियस, राइडर, UTR, लोकल स्टॉप और Firebase मैनेज करने के लिए एडमिन पासवर्ड दर्ज करें।",
      unlockBtn: "अनलॉक करें",
      adminDashboardTitle: "ZipToto एडमिन कंट्रोल",
      adminDashboardSub: "किराया, राइडर, UTR अप्रूवल और क्लाउड सिंक",
      lockBtn: "लॉक",
      kpiTotalRides: "कुल राइड्स",
      kpiActiveRides: "एक्टिव",
      kpiDrivers: "राइडर",
      kpiPendingUtr: "पेंडिंग UTR",
      adminTabRides: "राइड्स",
      adminTabDrivers: "राइडर",
      adminTabRecharges: "UTR अप्रूवल",
      adminTabStops: "लोकल स्टॉप",
      adminTabFares: "किराया व डिस्पैच",
      adminTabFirebase: "क्लाउड व मैप",
      allRidesTitle: "सभी राइड्स",
      manageDriversTitle: "राइडर प्रबंधन",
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
      smartDispatchHeading: "नज़दीकी राइडर स्मार्ट डिस्पैच",
      dispatchRadiusLabel: "नज़दीकी डिस्पैच रेडियस (km)",
      dispatchExpandLabel: "30 सेकंड बाद 2x ऑटो-विस्तार",
      otherVehiclesHeading: "बाइक, ऑटो, 4-सीटर कार और 6-सीटर SUV किराया",
      pickupAndNightHeading: "खाली पिकअप चार्ज और नाइट चार्ज",
      pickupFreeKmLabel: "फ्री पिकअप दूरी (km)",
      pickupRateLabel: "अतिरिक्त पिकअप चार्ज (₹/km)",
      nightToggleLabel: "नाइट चार्ज (रात 9 - सुबह 5)",
      enabledOpt: "चालू",
      disabledOpt: "बंद",
      nightAmountLabel: "नाइट चार्ज (₹)",
      driverPassSettingsHeading: "राइडर पास, वॉलेट और एडमिन UPI",
      billingModeLabel: "राइडर बिलिंग मोड",
      modePass: "0% कमीशन पास (डेली/वीकली)",
      modeWallet: "प्रति राइड राइडर वॉलेट",
      walletFeeLabel: "वॉलेट शुल्क / राइड (₹)",
      dailyPassPriceLabel: "डेली पास (₹)",
      weeklyPassPriceLabel: "वीकली पास (₹)",
      adminPinLabel: "एडमिन PIN",
      saveSettingsBtn: "किराया व डिस्पैच सेटिंग्स सेव करें",
      driverGoogleMapsTitle: "राइडर-ओनली Google Maps API Key (वैकल्पिक)",
      driverGoogleMapsHint: "कोटा बचाने के लिए केवल driver.html में राइड स्वीकार होने पर लोड होता है (index.html पर नहीं)। खाली छोड़ने पर फ्री Leaflet + OSRM और फ्री Google Maps एम्बेड चलेगा।",
      saveKeyBtn: "Key सेव करें",
      firebaseSetupTitle: "Firebase रीयल-टाइम क्लाउड सिंक",
      firebaseSetupHint: "सभी 3 पेजों (index.html, driver.html, admin.html) पर ziptoto_rides, ziptoto_drivers, ziptoto_recharges और ziptoto_local_stops लाइव सिंक करने के लिए Firebase Web Config JSON पेस्ट करें।",
      connectFirebaseBtn: "सेव और Firebase कनेक्ट",
      disconnectFirebaseBtn: "ऑफ़लाइन मोड उपयोग करें",
      resetDemoBtn: "डेमो डेटा रीसेट",
      qrModalTitle: "प्रिंटेबल टोटो QR स्टिकर",
      saveStickerPngBtn: "PNG स्टिकर डाउनलोड करें",
      nearbyDriversCount: "{km} km के भीतर {n} {vehicle} राइडर",
      distancePickupBadge: "[[pin]] {km} km दूर • पिकअप चार्ज: ₹{charge}",
      goOnline: "ऑनलाइन हों",
      goOffline: "ऑनलाइन (रोकने हेतु टैप)",
      statusPending: "राइडर खोज रहे हैं",
      statusAccepted: "राइडर आ रहे हैं",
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
      toastRideBooked: "राइड बुक हो गई! पिकअप पर राइडर को OTP {otp} बताएं।",
      toastRideAccepted: "राइड स्वीकार हुई! पिकअप के लिए लाइव नेविगेशन शुरू।",
      toastOtpWrong: "गलत OTP! यात्री से 4-अंक का स्टार्ट OTP पूछें।",
      toastRideStarted: "OTP सत्यापित! ड्रॉप लोकेशन के लिए नेविगेशन शुरू।",
      toastRideCompleted: "राइड पूरी हुई! ₹{fare} ({pay}) प्राप्त करें।",
      toastRideCancelled: "राइड रद्द कर दी गई।",
      toastSettingsSaved: "किराया व डिस्पैच सेटिंग्स सेव हो गईं!",
      toastMapsKeySaved: "राइडर Google Maps API Key सेव हो गई!",
      toastStopAdded: "लोकल गांव / स्टैंड डायरेक्टरी में जुड़ गया!",
      toastStopDeleted: "लोकल स्टॉप हटाया गया।",
      toastDriverRegistered: "30-दिन फ्री ट्रायल के साथ रजिस्ट्रेशन पूरा! एडमिन ऑफिस में अप्रूव करें।",
      toastUtrSubmitted: "UTR सबमिट हुआ! एडमिन जल्द ही आपका पास/वॉलेट अप्रूव करेंगे।",
      toastUtrApproved: "UTR अप्रूव हुआ और पास/वॉलेट एक्टिवेट हो गया!",
      toastDriverApproved: "राइडर अप्रूव हो गया!",
      toastCopied: "एडमिन UPI ID कॉपी हो गई!",
      toastPinWrong: "गलत एडमिन PIN।",
      toastNeedApproval: "आपका राइडर अकाउंट एडमिन अप्रूवल के लिए लंबित है।",
      toastNeedPass: "आपका 30-दिन फ्री ट्रायल समाप्त हो गया। डेली/वीकली पास रिचार्ज करें।",
      toastNeedWallet: "वॉलेट बैलेंस कम है। राइड लेने के लिए UPI से रिचार्ज करें।",
      toastGpsDetected: "GPS लोकेशन अपडेट हो गई।",
      toastGpsFailed: "GPS नहीं मिला। मैप पर टैप करके लोकेशन चुनें।",
      toastFillFields: "कृपया पिकअप, ड्रॉप, अपना नाम और 10 अंकों का फोन नंबर दर्ज करें।",
      toastFirebaseConnected: "Firebase क्लाउड सिंक जुड़ गया!",
      toastFirebaseError: "अमान्य Firebase JSON कॉन्फ़िग।",
      toastOfflineMode: "ऑफ़लाइन LocalStorage डेमो मोड चालू हुआ।",
      toastDemoReset: "डेमो डेटा रीसेट हो गया।",
      soundAlertsOn: "साउंड व अलर्ट: ON",
      soundAlertsOff: "साउंड व अलर्ट: OFF",
      newRideAlertTitle: "[[bell]] नई राइड रिक्वेस्ट!",
      muteStopRingBtn: "म्यूट / रिंग बंद",
      notifNewRideTitle: "नई ZipToto राइड!",
      fullScreenBtn: "[[expand]] फुल स्क्रीन",
      trackRiderBtn: "[[pin]] राइडर ट्रैक करें",
      addMissingPlaceBtn: "[[plus]] नई जगह जोड़ें",
      addMissingPlaceTitle: "नई जगह / दुकान जोड़ें",
      detectingLiveGps: "लाइव GPS खोजा जा रहा है...",
      gpsDetectedAreaStatus: "लाइव GPS मिला: {area}",
      gpsTapMapHint: "GPS नहीं मिला — लोकेशन ऑन करें या मैप पर सही जगह टैप करें।",
      placeAreaLabel: "क्षेत्र और जिला (ऑटो-डिटेक्टेड)",
      placeAreaPlaceholder: "जैसे: बारुईपुर, South 24 Parganas, West Bengal",
      toastAllowGpsOrTapMap: "सबमिट करने से पहले कृपया GPS ऑन करें या मैप पर अपनी सही जगह टैप करें।",
      privacyTermsFooterBtn: "प्राइवेसी पॉलिसी और नियम",
      openFullPolicyLink: "पूरा पेज",
      privacyModalTitle: "ZipToto प्राइवेसी पॉलिसी और नियम",
      openFullPolicyBtn: "पूरा प्राइवेसी पेज खोलें",
      closeBtn: "बंद करें",
      riderAgreeTermsLabel: "मैं ZipToto प्राइवेसी पॉलिसी और राइडर नियमों से सहमत हूं",
      readPolicyLink: "(पढ़ें)",
      toastAgreeTermsRequired: "सबमिट करने से पहले कृपया ZipToto प्राइवेसी पॉलिसी और राइडर नियमों पर सहमति दें।",
      supportContactLabel: "सपोर्ट और शिकायत संपर्क (फोन / व्हाट्सएप / ईमेल)",
      supportContactPlaceholder: "जैसे: फोन/व्हाट्सएप: +91-98300-00000 • ईमेल: support@ziptoto.in",
      toastFaresSavedCloud: "किराया और सेटिंग्स क्लाउड में सेव हो गईं!",
      custWelcomeTitle: "ZipToto में आपका स्वागत है",
      custWelcomeSub: "कुछ सेकंड में लोकल टोटो, बाइक, ऑटो और कार बुक करें। 1 बार क्विक सेटअप।",
      continueBtn: "आगे बढ़ें",
      switchLogoutShort: "बदलें",
      savedHomeLabel: "घर (Home)",
      savedShopLabel: "दुकान (Shop)",
      setHomeShort: "+ घर सेव",
      setShopShort: "+ दुकान सेव",
      whereToPromptLabel: "कहां जाना है? (ड्रॉप लोकेशन लिखें)",
      whereToPlaceholder: "कहां जाना है? बाजार, स्टेशन, अस्पताल खोजें...",
      bestValueBadge: "बेस्ट वैल्यू",
      min2PaxHint: "कम से कम 2 यात्री",
      perPersonSuffix: "/ व्यक्ति",
      bookingForLabel: "किसके लिए बुकिंग",
      forMyselfBtn: "खुद के लिए",
      forSomeoneElseBtn: "किसी और के लिए",
      otherRiderNameLabel: "यात्री का नाम",
      otherRiderNamePlaceholder: "दोस्त या परिवार का नाम",
      otherRiderPhoneLabel: "यात्री का मोबाइल",
      confirmAndBookBtn: "कन्फर्म और बुक करें",
      rideNowBtn: "[[bolt]] अभी राइड करें",
      scheduleLaterBtn: "[[calendar]] बाद के लिए शेड्यूल",
      schedToday: "आज",
      schedTomorrow: "कल",
      schedPickDate: "तारीख चुनें",
      schedDateLabel: "तारीख (7 दिनों तक)",
      schedTimeLabel: "पिकअप समय",
      scheduledBadgePrefix: "[[calendar]] शेड्यूल्ड: ",
      scheduledForLabel: "[[calendar]] शेड्यूल्ड: {time}",
      upcomingScheduledRideTitle: "[[calendar]] आगामी शेड्यूल्ड राइड",
      arrivedAtPickupBtn: "[[pin]] मैं पिकअप पर पहुँच गया हूँ",
      toastScheduleFutureTime: "कृपया अभी से कम से कम 5 मिनट बाद का समय चुनें (7 दिनों के भीतर)।",
      toastScheduledRideBooked: "{time} के लिए शेड्यूल हो गया! स्टार्ट OTP: {otp}",
      toastDriverArrived: "पिकअप पर पहुँचना मार्क हो गया! यात्री से 4-अंकों का OTP लें।",
      riderArrivedShareOtp: "[[pin]] राइडर पिकअप पर पहुँच गए हैं — OTP साझा करें",
      driverPasswordLabel: "पासवर्ड",
      passwordPlaceholder: "पासवर्ड दर्ज करें (6-20 अक्षर)",
      createPasswordLabel: "पासवर्ड बनाएँ (6-20 अक्षर)",
      newPasswordPlaceholder: "अक्षर व अंक (6-20 अक्षर)",
      confirmPasswordPlaceholder: "नया पासवर्ड दोबारा लिखें",
      callAdminResetBtn: "[[phone]] पासवर्ड भूल गए? एडमिन को कॉल करें (9239413517)",
      changePasswordBtn: "[[key]] पासवर्ड बदलें",
      changePasswordTitle: "पासवर्ड बदलें",
      mustChangePwBanner: "एडमिन ने आपका पासवर्ड रीसेट किया है। ऑनलाइन जाने से पहले अपना नया पासवर्ड (6-20 अक्षर) सेट करें।",
      currentPasswordLabel: "वर्तमान पासवर्ड",
      newPasswordLabel: "नया पासवर्ड (6-20 अक्षर)",
      confirmPasswordLabel: "नया पासवर्ड कन्फर्म करें",
      saveNewPasswordBtn: "नया पासवर्ड सेव करें",
      adminPasswordPlaceholder: "एडमिन पासवर्ड दर्ज करें",
      adminPasswordLabel: "नया एडमिन पासवर्ड (6-20 अक्षर)",
      adminNewPasswordPlaceholder: "वर्तमान रखने के लिए खाली छोड़ें",
      adminResetPwBtn: "[[key]] पासवर्ड रीसेट",
      adminResetPwTitle: "राइडर पासवर्ड रीसेट करें",
      tempPasswordLabel: "अस्थायी पासवर्ड (6-20 अक्षर)",
      tempPasswordPlaceholder: "अस्थायी पासवर्ड सेट करें",
      genTempPwBtn: "[[dice]] अस्थायी पासवर्ड बनाएँ",
      tempPasswordHint: "अगले लॉगिन पर राइडर को तुरंत अपना नया व्यक्तिगत पासवर्ड सेट करना होगा।",
      saveTempPwBtn: "अस्थायी पासवर्ड सेट करें",
      phoneHiddenBadge: "[[lock]] नंबर गोपनीय",
      toastWeakPassword: "मजबूत पासवर्ड चुनें (6-20 अक्षर; 1234, 123456, 0000, password से बचें)।",
      toastPwMismatch: "नया पासवर्ड और कन्फर्म पासवर्ड मेल नहीं खाते।",
      toastCurPwWrong: "वर्तमान पासवर्ड गलत है।",
      toastPwUpdated: "पासवर्ड सुरक्षित रूप से अपडेट हो गया!",
      toastTempPwSaved: "अस्थायी पासवर्ड सेट हो गया! राइडर अगले लॉगिन पर इसे बदलेंगे।",
      toastMustChangePwFirst: "ऑनलाइन जाने से पहले कृपया अपना नया पासवर्ड सेट करें।",
      boostFareLabel: "जल्दी राइड चाहिए? किराया बूस्ट करें:",
      toastFareBoosted: "+₹{amt} बूस्ट जोड़ा गया! पास के राइडरों को सूचित किया गया।",
      toastSavedPlace: "आपके {slot} के रूप में सेव हो गया!",
      toastSetPlaceFirst: "पहले '+ घर सेव' या '+ दुकान सेव' टैप करके लोकेशन सेव करें।",
      placeNameLabel: "जगह / दुकान / पाड़ा का नाम",
      placeNamePlaceholder: "जैसे: घोष मेडिकल, पूर्व पाड़ा, नया बाजार",
      placeCategoryLabel: "श्रेणी (Category)",
      catMarket: "बाजार (Market)",
      catShop: "दुकान (Shop)",
      catPara: "पाड़ा / गांव",
      catStand: "स्टैंड (Stand)",
      catLandmark: "लैंडमार्क",
      submitPlaceBtn: "एडमिन अप्रूवल के लिए भेजें",
      toastSubmittedApproval: "धन्यवाद! एडमिन अप्रूवल के लिए सबमिट हो गया।",
      recordRoadBtn: "[[road]] रास्ता रिकॉर्ड",
      stopRoadBtn: "[[stop]] रिकॉर्ड रोकें ({n} pts)",
      toastRoadRecStarted: "रास्ता रिकॉर्डिंग शुरू! सड़क पर चलें, फिर सेव करने के लिए टैप करें।",
      toastRoadTooShort: "रास्ता रिकॉर्ड करने के लिए कम से कम 15m चलें (2+ GPS पॉइंट चाहिए)।",
      promptRoadName: "रास्ते / गली का नाम लिखें (वैकल्पिक):",
      pendingCommunityTitle: "पेंडिंग कम्युनिटी सबमिशन",
      approvedStopsHeading: "अप्रूव्ड लोकल स्टॉप और जगहें",
      approvedRoadsHeading: "अप्रूव्ड गांव के रास्ते",
      noPendingCommunity: "कोई पेंडिंग कम्युनिटी सबमिशन नहीं है।",
      noApprovedRoads: "अभी तक कोई अप्रूव्ड गांव का रास्ता नहीं है।",
      previewOnMapBtn: "प्रीव्यू",
      toastPlaceApproved: "जगह अप्रूव हो गई और मैप पर लाइव है!",
      toastRoadApproved: "गांव का रास्ता अप्रूव हो गया और मैप पर लाइव है!",
      toastRoadDeleted: "रास्ता डिलीट कर दिया गया।",
      liveEtaArrived: "[[pin]] राइडर बिल्कुल पास आ गए हैं",
      liveEtaComing: "[[scooter]] राइडर {dist} दूर है • ~{min} मिनट में पहुंचेगा",
      liveEtaToDrop: "[[flag]] ड्रॉप तक {dist} • ~{min} मिनट बाकी",
      exitFullscreenBtn: "[[close]] बंद",
      rerouteBtn: "री-रूट",
      switchRouteBtn: "रूट बदलें",
      googleMapsShortBtn: "Google Maps",
      callShortBtn: "कॉल",
      toastRerouting: "सबसे छोटा रूट खोजा जा रहा है...",
      toastSwitchedRoute: "वैकल्पिक रूट चुना गया ({km} km)।",
      toastNoAltRoute: "इस सड़क के लिए कोई वैकल्पिक रूट उपलब्ध नहीं है।",
      pendingDebugDistNote: "{n} पेंडिंग राइड मिली ({km} km दूर — लोकेशन गलत हो तो Update GPS टैप करें)",
      pendingDebugDistNotePlural: "{n} पेंडिंग राइड मिलीं ({km} km दूर — लोकेशन गलत हो तो Update GPS टैप करें)",
      pendingDebugVehNote: "{n} पेंडिंग राइड दूसरे वाहन या सीट के लिए मिली ({km} km दूर)",
      pendingDebugVehNotePlural: "{n} पेंडिंग राइड दूसरे वाहन या सीट के लिए मिलीं ({km} km दूर)",
      toastAlertsMuted: "रिंगटोन बंद कर दी गई।",
      editBtn: "एडिट",
      saveProfileBtn: "प्रोफ़ाइल सेव करें (एक बार)",
      passRechargeBtn: "पास व रिचार्ज",
      todayEarningsLabel: "आज की कमाई",
      todayTripsLabel: "आज की ट्रिप्स",
      quickMsgTitle: "राइडर को 1-टैप संदेश भेजें",
      quickMsgToPassTitle: "यात्री को 1-टैप संदेश भेजें",
      qmDrvGate: "मैं आपके गेट पर हूं",
      qmDrv3Min: "3 मिनट में पहुंच रहा हूं",
      qmPassComing: "2 मिनट में आ रहा हूं",
      qmPassMainRoad: "मेन रोड के पास इंतज़ार कर रहा हूं",
      qmCallMe: "कृपया मुझे कॉल करें",
      driverCancelNoShowBtn: "रद्द करें / कस्टमर नहीं मिला",
      selectCancelReasonLabel: "रद्द करने का कारण चुनें (1-टैप):",
      reasonNoShow: "कस्टमर नहीं मिला (No-Show)",
      reasonWrongLoc: "गलत लोकेशन",
      reasonVehicle: "वाहन में खराबी",
      rejectSkipBtn: "रिजेक्ट / स्किप",
      statusCancelledByDriver: "राइडर द्वारा रद्द",
      driverCancelledMsg: "राइडर ने राइड रद्द की — कारण: {reason}",
      quickMsgFromDriver: "[[chat]] राइडर: {msg}",
      quickMsgFromPassenger: "[[chat]] यात्री: {msg}",
      toastQuickMsgSent: "क्विक मैसेज भेजा गया!",
      toastRideSkipped: "राइड स्किप की गई।",
      toastCancelledByDriver: "राइड रद्द ({reason})। अब आप नई राइड ले सकते हैं।",
      toastProfileSaved: "प्रोफ़ाइल सेव हो गई! अगली बार फिर से नहीं लिखना पड़ेगा।",
      driverLoginTab: "राइडर लॉगिन",
      driverRegisterTab: "नया राइडर + KYC",
      driverLoginTitle: "राइडर साइन इन",
      driverLoginHint: "अपना रजिस्टर्ड 10 अंकों का मोबाइल नंबर और 4 अंकों का गुप्त PIN दर्ज करें।",
      driverPinLabel: "4-अंक का गुप्त PIN",
      driverLoginBtn: "राइडर ऐप में लॉगिन करें",
      demoDriverLoginHint: "अपने रजिस्टर्ड 10-अंकों के मोबाइल नंबर और पासवर्ड से लॉगिन करें।",
      createPinLabel: "4-अंक का लॉगिन PIN बनाएं",
      vehicleAndSeatsLabel: "वाहन का प्रकार व सीटें",
      optToto5: "टोटो (5-सीट)",
      optBike1: "बाइक (1-सीट)",
      optAuto4: "ऑटो (4-सीट)",
      optCar4: "कार (4-सीट)",
      optSuv6: "SUV (6-सीट)",
      homeStandLabel: "होम स्टैंड / क्षेत्र",
      homeStandPlaceholder: "जैसे: अमटा बस स्टैंड",
      basicKycHeading: "बेसिक KYC वेरिफिकेशन",
      kycSelfieLabel: "राइडर सेल्फी / प्रोफ़ाइल फ़ोटो",
      kycIdPhotoLabel: "ID / ड्राइविंग लाइसेंस फ़ोटो",
      kycIdNumberLabel: "ID के अंतिम 4 अंक / लाइसेंस नं (वैकल्पिक)",
      kycIdNumberPlaceholder: "जैसे: WB12-202400123 या अंतिम 4: 4821",
      kycPendingTitle: "KYC वेरिफिकेशन जारी — ऑफिस अप्रूवल की प्रतीक्षा",
      kycPendingSub: "एडमिन ऑफिस आपकी प्रोफ़ाइल व ID जांच रहा है। अप्रूव होते ही ऑनलाइन व राइड रिक्वेस्ट खुल जाएंगे।",
      logoutBtn: "लॉगआउट",
      kycZoomTitle: "KYC दस्तावेज़ प्रीव्यू",
      approveKycBtn: "KYC अप्रूव करें",
      rejectSuspendBtn: "रिजेक्ट / सस्पेंड",
      viewSelfieBtn: "सेल्फी",
      viewIdBtn: "ID / लाइसेंस",
      toastLoginSuccess: "स्वागत है, राइडर!",
      toastLoginFailed: "गलत मोबाइल नंबर या 4-अंक का PIN।",
      toastPhoneExists: "यह मोबाइल नंबर पहले से रजिस्टर्ड है। कृपया लॉगिन करें।",
      toastLoggedOut: "सफलतापूर्वक लॉगआउट हो गए।",
      toastKycLocked: "KYC वेरिफिकेशन लंबित है। एडमिन ऑफिस के अप्रूवल की प्रतीक्षा करें।",
      toastPhotoReady: "KYC फ़ोटो कंप्रेस होकर तैयार है।",
      baseKmLabel: "बेस km",
      baseFareLabel: "बेस ₹",
      midKmLabel: "मिड km",
      midFareLabel: "मिड ₹",
      extraPerKmLabel: "अतिरिक्त ₹/km",
      installCustomerTitle: "ZipToto ऐप इंस्टॉल करें",
      installCustomerSub: "होम स्क्रीन से 1-टैप बुकिंग और तेज़ लोकल राइड्स",
      installDriverTitle: "राइडर ऐप इंस्टॉल करें",
      installDriverSub: "तुरंत राइड अलर्ट, लाइव GPS और 1-टैप होम स्क्रीन एक्सेस",
      installNowBtn: "इंस्टॉल करें",
      installManualGuide: "ब्राउज़र मेन्यू (⋮) → Add to Home Screen / Install App टैप करें",
      toastAppInstalled: "ZipToto ऐप होम स्क्रीन पर इंस्टॉल हो गया!",
      radarSearchingTitle: "नज़दीकी राइडर खोजे जा रहे हैं...",
      radarStage1: "सबसे नज़दीकी राइडर खोजे जा रहे हैं (2 km के भीतर)...",
      radarStage2: "खोज 5 km तक बढ़ाई जा रही है...",
      radarStage3: "{km} km दूर तक राइडर देखे जा रहे हैं...",
      toastRideAlreadyTaken: "यह राइड किसी अन्य राइडर ने पहले ही ले ली है।",
      toastGpsEnablePrompt: "कृपया फ़ोन का GPS चालू करें और नज़दीकी राइड पाने हेतु 'मेरा GPS अपडेट करें' टैप करें।",
      syncCloudError: "क्लाउड एरर (Rules जांचें)",
      toastCloudPermError: "Firebase अनुमति अस्वीकृत। Firestore Security Rules जांचें।",
      toastCloudNetError: "Firebase सिंक एरर। इंटरनेट या Firestore Rules जांचें।",
      syncLocal: "लोकल डेमो",
      syncCloud: "Firebase लाइव"
    }
  };

  // ===================== 2. STORAGE KEYS, SEAT CAPACITY RULES & SEED DATA =====================
  const STORAGE_KEYS = {
    LANG: "ziptoto_lang_v1",
    CONFIG: "ziptoto_config_v1",
    DRIVERS: "ziptoto_drivers_v1",
    RIDES: "ziptoto_rides_v1",
    RECHARGES: "ziptoto_recharges_v1",
    LOCAL_STOPS: "ziptoto_local_stops_v1",
    CUSTOM_ROADS: "ziptoto_custom_roads_v1",
    PASSENGER: "ziptoto_passenger_v1",
    LOGGED_DRIVER_ID: "ziptoto_logged_driver_id",
    FIREBASE_CFG: "ziptoto_firebase_cfg_v1",
    DRIVER_ALERTS: "ziptoto_driver_alerts_v1",
    SKIPPED_RIDES: "ziptoto_skipped_rides_v1",
    CUSTOMER_DEVICE_ID: "ziptoto_customer_device_id_v1",
    SAVED_PLACES: "ziptoto_saved_places_v1"
  };

  const DEFAULT_CENTER = { lat: 22.5762, lng: 88.0127 };

  const VEHICLE_MAX_SEATS = {
    bike: 1,
    toto_shared: 4,
    auto: 3,
    toto_reserve: 5,
    car: 6
  };

  function getDefaultSeatsForDriverType(vType) {
    if (vType === "bike") return 1;
    if (vType === "auto") return 4;
    if (vType === "toto") return 5;
    if (vType === "car") return 4;
    return 5;
  }

  function getDefaultConfig() {
    return {
      fares: {
        toto_reserve: { base: 30, baseKm: 3, mid: 38, midKm: 4, perKm: 8 },
        toto_shared: { base: 15, baseKm: 4, mid: 18, midKm: 5, perKm: 3 },
        bike: { base: 20, baseKm: 3, perKm: 6 },
        auto: { base: 40, baseKm: 3, perKm: 10 },
        car: { base: 80, baseKm: 4, perKm: 14 },
        car_6: { base: 120, baseKm: 4, perKm: 18 }
      },
      pickupFreeKm: 1,
      pickupPerKm: 5,
      nightChargeEnabled: true,
      nightChargeAmount: 10,
      dispatchRadiusKm: 8,
      dispatchAutoExpand: true,
      googleMapsApiKey: "",
      billingMode: "pass",
      walletPerRideFee: 3,
      dailyPassPrice: 10,
      weeklyPassPrice: 60,
      adminUpiId: "9239413517-1@nyes",
      supportContact: "Phone / WhatsApp: +91-9239413517 • Email: support@ziptoto.in",
      adminPin: "1234"
    };
  }

  function mergeConfigDefaults(saved) {
    const def = getDefaultConfig();
    const merged = Object.assign({}, def, saved || {});
    merged.fares = Object.assign({}, def.fares, (saved && saved.fares) || {});
    return merged;
  }

  function daysFromNowMs(days) {
    return Date.now() + days * 24 * 60 * 60 * 1000;
  }

  function getSeedDrivers() {
    return [];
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

  function getOrCreateCustomerDeviceId() {
    try {
      let existing = localStorage.getItem(STORAGE_KEYS.CUSTOMER_DEVICE_ID);
      if (existing && existing.trim()) return existing.trim();
      const generated = "cust_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      localStorage.setItem(STORAGE_KEYS.CUSTOMER_DEVICE_ID, generated);
      return generated;
    } catch (_) {
      return "cust_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    }
  }

  const state = {
    customerDeviceId: getOrCreateCustomerDeviceId(),
    role: APP_ROLE,
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || "en",
    adminUnlocked: false,
    adminTab: "rides",
    adminFareFormDirty: false,
    config: mergeConfigDefaults(loadJSON(STORAGE_KEYS.CONFIG, null)),
    drivers: loadJSON(STORAGE_KEYS.DRIVERS, null) || getSeedDrivers(),
    rides: loadJSON(STORAGE_KEYS.RIDES, []),
    recharges: loadJSON(STORAGE_KEYS.RECHARGES, []),
    localStops: loadJSON(STORAGE_KEYS.LOCAL_STOPS, null) || getSeedLocalStops(),
    customRoads: loadJSON(STORAGE_KEYS.CUSTOM_ROADS, []),
    userPickedMapSpot: false,
    pendingPlaceCoords: { lat: DEFAULT_CENTER.lat, lng: DEFAULT_CENTER.lng, isRealGps: false },
    pendingPlaceArea: "",
    roadRecorder: {
      active: false,
      watchId: null,
      coords: [],
      liveLine: null
    },
    passengerCustomRoadLayers: [],
    driverCustomRoadLayers: [],
    adminCustomRoadLayers: [],
    adminPreviewRoadLayer: null,
    loggedDriverId: localStorage.getItem(STORAGE_KEYS.LOGGED_DRIVER_ID) || "",
    driverAuthTab: "login",
    pendingKycSelfie: "",
    pendingKycIdPhoto: "",
    passenger: loadSavedPassengerProfile(),
    editingPassengerProfile: false,
    dropSelected: false,
    bookingFor: "myself",
    savedPlaces: loadJSON(STORAGE_KEYS.SAVED_PLACES, { home: null, shop: null }),
    customerEditedPickup: false,
    customerEditedDrop: false,
    dismissedCancelledRideId: null,
    skippedRideIds: loadJSON(STORAGE_KEYS.SKIPPED_RIDES, {}),
    rechargePanelOpen: false,
    booking: {
      pickup: { lat: 22.5762, lng: 88.0127, label: "Amta Bus Stand" },
      drop: { lat: 22.5818, lng: 88.0109, label: "Amta Railway Station" },
      distanceKm: 1.2,
      etaMin: 6,
      routeSource: "Haversine",
      vehicle: "toto_reserve",
      passengers: 1,
      seats: 1,
      vehicleSeats: 5,
      paymentMethod: "cash",
      emptyPickupKm: 0.4,
      isScheduled: false,
      scheduleDay: "today",
      scheduledDateStr: "",
      scheduledTimeStr: "",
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
    passengerDriverApproachLine: null,
    // Admin mini-map
    adminMap: null,
    adminOsmLayer: null,
    adminSatLayer: null,
    adminMapLayerMode: "osm",
    adminStopMarker: null,
    // Driver Live Navigation + Free Google Maps Embed Mode
    driverNav: {
      engine: null,
      viewMode: "live", // "live" | "google_embed"
      satMode: "osm", // "osm" | "satellite"
      activeRideKey: null,
      gmap: null,
      gDirectionsService: null,
      gDirectionsRenderer: null,
      gArrowMarker: null,
      lmap: null,
      lOsmLayer: null,
      lSatLayer: null,
      lMainRoute: null,
      lAltRoute: null,
      lDestMarker: null,
      lArrowMarker: null,
      lastRouteFetchAt: 0,
      isFullscreen: false,
      routes: [],
      activeRouteIdx: 0,
      usedCyclingShortcut: false
    },
    gpsTracker: {
      watchId: null,
      startedAt: 0,
      lastSyncAt: 0,
      lastSyncedLat: null,
      lastSyncedLng: null,
      timerInterval: null,
      wakeLock: null
    },
    alertEngine: {
      enabled: localStorage.getItem("ziptoto_driver_alerts_v1") !== "false",
      audioCtx: null,
      ringInterval: null,
      timeoutId: null,
      ringingRideId: null,
      seenRideIds: {}
    },
    radarInterval: null,
    firebase: {
      connected: false,
      hasError: false,
      lastErrorToastAt: 0,
      db: null,
      unsubs: [],
      selfDriverUnsub: null,
      selfDriverDoc: null
    }
  };

  if (!localStorage.getItem(STORAGE_KEYS.DRIVERS)) saveJSON(STORAGE_KEYS.DRIVERS, state.drivers);
  if (!localStorage.getItem(STORAGE_KEYS.CONFIG)) saveJSON(STORAGE_KEYS.CONFIG, state.config);
  if (!localStorage.getItem(STORAGE_KEYS.LOCAL_STOPS)) saveJSON(STORAGE_KEYS.LOCAL_STOPS, state.localStops);

  function isOwnCustomerRide(ride) {
    if (!ride) return false;
    if (ride.customerDeviceId && ride.customerDeviceId === state.customerDeviceId) {
      return true;
    }
    if (
      !ride.customerDeviceId &&
      state.passenger &&
      state.passenger.phone &&
      state.passenger.phone.length >= 10 &&
      ride.passengerPhone === state.passenger.phone
    ) {
      return true;
    }
    return false;
  }

  function getActivePassengerRide() {
    return (
      state.rides.find(function (r) {
        if (!isOwnCustomerRide(r)) return false;
        return r.status === "pending" || r.status === "accepted" || r.status === "in_progress";
      }) || null
    );
  }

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

  function loadSavedPassengerProfile() {
    const ls = loadJSON(STORAGE_KEYS.PASSENGER, null);
    if (ls && ls.name && ls.phone && String(ls.phone).length >= 10) {
      return { name: String(ls.name), phone: String(ls.phone).slice(-10) };
    }
    try {
      const m = document.cookie.match(/(?:^|; )zt_cust_profile=([^;]*)/);
      if (m && m[1]) {
        const parsed = JSON.parse(decodeURIComponent(m[1]));
        if (parsed && parsed.name && parsed.phone && String(parsed.phone).length >= 10) {
          saveJSON(STORAGE_KEYS.PASSENGER, parsed);
          return { name: String(parsed.name), phone: String(parsed.phone).slice(-10) };
        }
      }
    } catch (_) {}
    return { name: "", phone: "" };
  }

  function savePassengerProfileCookie(profile) {
    try {
      if (!profile || !profile.name || !profile.phone) return;
      const val = encodeURIComponent(JSON.stringify({ name: profile.name, phone: profile.phone }));
      document.cookie = "zt_cust_profile=" + val + "; max-age=31536000; path=/; SameSite=Lax";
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

  const UI_ICONS = {
    pin: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
    home: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>',
    shop: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/></svg>',
    user: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    users: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 19h5.5a4.5 4.5 0 0 0-3.5-4.3"/></svg>',
    bolt: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',
    calendar: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
    clipboard: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4"/></svg>',
    phone: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    key: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M17 5l2 2M14.5 7.5l2 2"/></svg>',
    lock: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    bell: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>',
    plus: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    expand: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
    eye: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    eyeOff: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.9 17.9A10.6 10.6 0 0 1 12 18c-6.5 0-10-6-10-6a18.5 18.5 0 0 1 5.1-5.1M9.9 4.2A10.7 10.7 0 0 1 12 4c6.5 0 10 6 10 6a18.6 18.6 0 0 1-2.6 3.5"/><path d="M3 3l18 18"/></svg>',
    road: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 20L9 4M18 20L15 4M12 6v2M12 11v2M12 16v3"/></svg>',
    map: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6"/><path d="M9 3v15M15 6v15"/></svg>',
    flag: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 5h12l-2 4 2 4H5"/></svg>',
    chat: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.8-.3-4-.9L3 21l1.4-4.8A8.5 8.5 0 1 1 21 12z"/></svg>',
    dice: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="12" cy="12" r="1"/></svg>',
    stop: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    scooter: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6.5" cy="17" r="2.5"/><circle cx="17.5" cy="17" r="2.5"/><path d="M9 17h5l2-6h3M15 6h3l1 5M5 14h6l2-4"/></svg>',
    toto: '<svg class="ui-icon vehicle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15V8a2 2 0 0 1 2-2h11l3 5v4"/><path d="M4 15h16M11 6v5M4 11h16"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/></svg>',
    auto: '<svg class="ui-icon vehicle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15V9a3 3 0 0 1 3-3h9l4 5v4"/><path d="M4 15h16M13 6v5M4 11h16"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/></svg>',
    car: '<svg class="ui-icon vehicle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 15l1.5-5A2 2 0 0 1 6.4 8.5h11.2a2 2 0 0 1 1.9 1.5L21 15v3h-2M5 18H3v-3h18"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/></svg>',
    settings: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.08a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    shield: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/></svg>',
    logout: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    history: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    qr: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3"/></svg>',
    volume: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg>',
    volumeOff: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    bike: '<svg class="ui-icon vehicle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M8.5 17h4l3-6h2.5M14 7h3l1 4M6 14.5l4-3.5h4"/></svg>',
  };

  function renderWithIcons(str) {
    const escaped = escapeHtml(str == null ? "" : String(str));
    return escaped.replace(/\[\[([a-zA-Z0-9_]+)\]\]\s*/g, function (m, name) {
      return UI_ICONS[name] ? UI_ICONS[name] + " " : "";
    });
  }

  function stripIconTokens(str) {
    return String(str == null ? "" : str)
      .replace(/\[\[([a-zA-Z0-9_]+)\]\]\s*/g, "")
      .trim();
  }


  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.innerHTML = renderWithIcons(msg);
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

  function getVehicleSeatsForBooking(vehicleKey, passengers) {
    const pax = Math.min(6, Math.max(1, Number(passengers) || 1));
    if (vehicleKey === "bike") return 1;
    if (vehicleKey === "auto") return 4;
    if (vehicleKey === "toto_shared") return 4;
    if (vehicleKey === "toto_reserve") return 5;
    if (vehicleKey === "car") return pax >= 5 ? 6 : 4;
    return 5;
  }

  function getVehicleDisplayLabel(vKey, vehicleSeats) {
    if (vKey === "car" && Number(vehicleSeats) >= 6) return t("vCar6");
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

  function formatCapacitySummary(passengers, vehicleKey, vehicleSeats) {
    const pax = Math.max(1, Number(passengers) || 1);
    const seats = Number(vehicleSeats) || getVehicleSeatsForBooking(vehicleKey, pax);
    return t("paxSummaryTemplate", {
      pax: pax,
      paxWord: pax === 1 ? t("paxWordOne") : t("paxWordMany"),
      vehicle: getVehicleDisplayLabel(vehicleKey, seats),
      seats: seats
    });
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
      cancelled_by_driver: "statusCancelledByDriver",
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

  function getLocalDateKey(ts) {
    const d = new Date(ts || Date.now());
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function getDriverTodayStats(driverId) {
    const todayKey = getLocalDateKey(Date.now());
    let trips = 0;
    let earnings = 0;
    state.rides.forEach(function (r) {
      if (r.driverId === driverId && r.status === "completed") {
        const key = getLocalDateKey(r.completedAt || r.createdAt);
        if (key === todayKey) {
          trips += 1;
          earnings += Number(r.fare && r.fare.totalFare) || 0;
        }
      }
    });
    return { trips: trips, earnings: earnings };
  }

  // ===================== v3.3 PASSWORD SECURITY & ARRIVAL ALERT =====================
  const WEAK_PASSWORDS_SET = new Set([
    "1234", "0000", "1111", "2222", "123456", "654321", "111111", "000000",
    "12345678", "123456789", "987654", "password", "pass123", "admin123",
    "ziptoto", "qwerty", "abcdef", "123123"
  ]);

  function validateStrongPassword(pw) {
    const s = String(pw || "").trim();
    if (s.length < 6 || s.length > 20) return false;
    if (WEAK_PASSWORDS_SET.has(s.toLowerCase())) return false;
    if (/^(.)\1+$/.test(s)) return false;
    return true;
  }

  function fallbackSha256Hex(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      if (j >> 8) return "";
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
            w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
        const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  async function hashPasswordSha256(plain) {
    const str = String(plain || "").trim();
    try {
      if (window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined") {
        const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
        const hex = Array.from(new Uint8Array(buf))
          .map(function (b) { return b.toString(16).padStart(2, "0"); })
          .join("");
        return "sha256:" + hex;
      }
    } catch (_) {}
    return "sha256:" + fallbackSha256Hex(unescape(encodeURIComponent(str)));
  }

  async function verifyAccountPassword(entered, storedHash, legacyPin) {
    const clean = String(entered || "").trim();
    if (!clean) return false;
    if (storedHash && String(storedHash).indexOf("sha256:") === 0) {
      const computed = await hashPasswordSha256(clean);
      return computed === storedHash;
    }
    return clean === String(legacyPin || "1234").trim();
  }

  function generateTempPassword() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#";
    let out = "Zt";
    for (let i = 0; i < 6; i++) {
      out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return out;
  }

  function bindPasswordEyeToggles() {
    document.querySelectorAll("[data-toggle-pw]").forEach(function (btn) {
      if (btn.dataset.pwBound === "1") return;
      btn.dataset.pwBound = "1";
      btn.addEventListener("click", function () {
        const input = $(btn.dataset.togglePw);
        if (!input) return;
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        btn.innerHTML = showing ? UI_ICONS.eye : UI_ICONS.eyeOff;
      });
    });
  }

  function openDriverChangePasswordModal(forced) {
    const modal = $("driverChangePwModal");
    if (!modal) return;
    const isForced = Boolean(forced);
    if ($("drvForcePwBanner")) $("drvForcePwBanner").classList.toggle("hidden", !isForced);
    if ($("drvCurPwGroup")) $("drvCurPwGroup").classList.toggle("hidden", isForced);
    if ($("closeChangePwBtn")) $("closeChangePwBtn").classList.toggle("hidden", isForced);
    if ($("drvCurPwInput")) {
      $("drvCurPwInput").required = !isForced;
      $("drvCurPwInput").value = "";
    }
    if ($("drvNewPwInput")) $("drvNewPwInput").value = "";
    if ($("drvConfirmPwInput")) $("drvConfirmPwInput").value = "";
    modal.classList.remove("hidden");
  }


  const callRequestAlertedAt = {};

  function triggerCustomerCallRequestAlert(ride) {
    if (!ride || !ride.callRequestedAt) return;
    const prev = callRequestAlertedAt[ride.id] || 0;
    if (ride.callRequestedAt <= prev) return;
    callRequestAlertedAt[ride.id] = ride.callRequestedAt;
    try {
      const ctx = ensureAudioContext();
      if (ctx) {
        [0, 0.28, 0.56].forEach(function (offset) {
          const now = ctx.currentTime + offset;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(1046.5, now);
          osc.frequency.setValueAtTime(1318.5, now + 0.11);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.38, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.25);
        });
      }
    } catch (_) {}
    try {
      if (navigator.vibrate) navigator.vibrate([250, 120, 250, 120, 350]);
    } catch (_) {}
    showToast(t("callRequestBannerText"));
  }


  function switchAppView(viewName, skipPush) {
    const allowed =
      state.role === "driver"
        ? ["home", "pass", "settings"]
        : state.role === "admin"
        ? ["home", "settings"]
        : ["home", "rides", "settings"];
    const target = allowed.indexOf(viewName) !== -1 ? viewName : "home";
    const prev = state.activeAppView || "home";
    state.activeAppView = target;

    const settingsEl =
      state.role === "driver"
        ? $("driverSettingsView")
        : state.role === "admin"
        ? $("adminSettingsView")
        : $("customerSettingsView");
    const mapViews = {
      home: $("homeView"),
      rides: $("customerRidesView"),
      pass: $("driverPassView"),
      settings: settingsEl
    };
    Object.keys(mapViews).forEach(function (k) {
      if (mapViews[k]) mapViews[k].classList.toggle("hidden", k !== target);
    });
    if (document.body) {
      document.body.classList.toggle("in-subview", target !== "home");
    }

    document.querySelectorAll(".bottom-nav-btn[data-nav-view]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.navView === target);
    });
    if (state.role === "admin") {
      document.querySelectorAll(".bottom-nav-btn[data-admin-nav]").forEach(function (btn) {
        const navKey = btn.dataset.adminNav;
        const isActive =
          target === "settings"
            ? navKey === "settings"
            : navKey === state.adminTab || (navKey === "drivers" && (state.adminTab === "recharges" || state.adminTab === "stops"));
        btn.classList.toggle("active", isActive);
      });
    }

    if (target === "settings") {
      if (state.role === "driver") renderDriverSettingsModal();
      else renderCustomerSettingsModal();
    }
    if (target === "pass" && state.role === "driver") {
      state.rechargePanelOpen = true;
      renderDriverView();
    }
    if (target !== "home") {
      window.scrollTo(0, 0);
    } else {
      setTimeout(function () {
        if (state.map) state.map.invalidateSize();
        if (state.driverMap) state.driverMap.invalidateSize();
        if (state.driverNav && state.driverNav.lmap) state.driverNav.lmap.invalidateSize();
      }, 120);
    }

    if (!skipPush && target !== prev) {
      try {
        if (target !== "home" && prev === "home") {
          history.pushState({ appView: target }, "", "");
        } else if (target !== "home" && prev !== "home") {
          history.replaceState({ appView: target }, "", "");
        }
      } catch (_) {}
    }
  }

  function renderCustomerSettingsModal() {
    const p = state.passenger || {};
    if ($("csProfileName")) $("csProfileName").textContent = p.name || t("settingsNotLoggedIn");
    if ($("csProfilePhone")) $("csProfilePhone").textContent = p.phone ? "+91 " + p.phone : "—";
    const sp = state.savedPlaces || { home: null, shop: null };
    if ($("csSavedHomeText")) $("csSavedHomeText").textContent = (sp.home && sp.home.label) ? sp.home.label : t("settingsNotSaved");
    if ($("csSavedShopText")) $("csSavedShopText").textContent = (sp.shop && sp.shop.label) ? sp.shop.label : t("settingsNotSaved");
  }

  function renderDriverSettingsModal() {
    const drv = getActiveDriver();
    if ($("dsProfileName")) $("dsProfileName").textContent = drv ? drv.name : t("settingsNotLoggedIn");
    if ($("dsProfilePhone")) $("dsProfilePhone").textContent = drv ? "+91 " + drv.phone : "—";
    if ($("dsProfileVehicle")) {
      $("dsProfileVehicle").textContent = drv
        ? getVehicleDisplayName(drv.vehicleType, getDriverSeatCapacity(drv)) + " • " + (drv.vehicleNo || "—") + " (" + getDriverSeatCapacity(drv) + " Seats)"
        : "—";
    }
    if ($("dsProfileKyc")) {
      $("dsProfileKyc").textContent = drv ? (drv.approved ? t("kycApprovedShort") : t("kycPendingShort")) : "—";
    }
    if ($("dsPassStatusText")) {
      const statusEl = $("dPassStatusText");
      $("dsPassStatusText").textContent = drv && statusEl ? statusEl.textContent : t("settingsNotLoggedIn");
    }
    if ($("dsSoundToggleBtn")) {
      const enabled = Boolean(state.alertEngine && state.alertEngine.enabled);
      $("dsSoundToggleBtn").innerHTML = renderWithIcons(enabled ? t("settingsSoundOn") : t("settingsSoundOff"));
    }
  }

  const arrivedAlertedRideIds = {};

  function triggerCustomerArrivedSound(ride) {
    if (!ride || !ride.driverArrived || arrivedAlertedRideIds[ride.id]) return;
    arrivedAlertedRideIds[ride.id] = true;
    try {
      const ctx = ensureAudioContext();
      if (ctx) {
        [0, 0.32, 0.64].forEach(function (offset) {
          const now = ctx.currentTime + offset;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(880, now);
          osc.frequency.setValueAtTime(1174.66, now + 0.14);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.32, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.3);
        });
      }
      if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 400]);
    } catch (_) {}
    showToast(t("riderArrivedShareOtp"));
  }

  function renderQuickMsgBannerEl(el, ride) {
    if (!el) return;
    if (!ride || !ride.lastQuickMsg) {
      el.classList.add("hidden");
      return;
    }
    const key = ride.lastQuickMsgBy === "driver" ? "quickMsgFromDriver" : "quickMsgFromPassenger";
    el.innerHTML = renderWithIcons(t(key, { msg: ride.lastQuickMsg }));
    el.classList.remove("hidden");
  }

  function compressImageFileToJpeg(file, maxWidth, quality) {
    return new Promise(function (resolve) {
      if (!file) {
        resolve("");
        return;
      }
      const reader = new FileReader();
      reader.onload = function (ev) {
        const img = new Image();
        img.onload = function () {
          let w = img.width;
          let h = img.height;
          if (w > maxWidth) {
            h = Math.round((h * maxWidth) / w);
            w = maxWidth;
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          try {
            resolve(canvas.toDataURL("image/jpeg", quality || 0.68));
          } catch (_) {
            resolve("");
          }
        };
        img.onerror = function () { resolve(""); };
        img.src = ev.target.result;
      };
      reader.onerror = function () { resolve(""); };
      reader.readAsDataURL(file);
    });
  }

  function renderAvatarWithSelfie(el, drv) {
    if (!el || !drv) return;
    if (drv.selfieDataUrl) {
      el.innerHTML = '<img src="' + drv.selfieDataUrl + '" alt="' + escapeHtml(drv.name || "Driver") + '" />';
    } else {
      el.textContent = (drv.name || "D").charAt(0).toUpperCase();
    }
  }

  function formatDurationHMS(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return hrs + ":" + mins + ":" + secs;
  }

  // ===================== 5. SMART PASSENGER COUNT, SEAT CAPACITY, FARE & NEARBY DISPATCH ENGINE =====================
  function isVehicleEligibleForPax(vehicleKey, passengers) {
    if (vehicleKey === "toto_shared") {
      return passengers >= 2 && passengers <= 4;
    }
    const maxSeats = VEHICLE_MAX_SEATS[vehicleKey] || 5;
    return passengers <= maxSeats;
  }

  function setPassengerCount(newPax) {
    const pax = Math.min(6, Math.max(1, Number(newPax) || 1));
    state.booking.passengers = pax;
    if (pax <= 4) {
      state.booking.seats = pax;
    }

    // Smart auto-switch if current vehicle is ineligible for selected passenger count
    if (!isVehicleEligibleForPax(state.booking.vehicle, pax)) {
      if (pax === 1) {
        state.booking.vehicle = "bike";
      } else if (pax === 6) {
        state.booking.vehicle = "car";
      } else {
        state.booking.vehicle = "toto_reserve";
      }
    }
    state.booking.vehicleSeats = getVehicleSeatsForBooking(state.booking.vehicle, pax);

    if (!state.booking.manualPickupKm) {
      state.booking.emptyPickupKm = estimateNearestOnlineDriverKm();
      
    }
    renderFareEngine();
  }

  function computeVehicleRideFare(vehicleKey, distanceKm, seats, passengers) {
    const f = state.config.fares;
    const d = Math.max(0, Number(distanceKm) || 0);
    const pax = Math.min(6, Math.max(1, Number(passengers) || 1));
    const qty = Math.min(4, Math.max(1, Number(seats) || pax));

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

    if (vehicleKey === "car" && pax >= 5) {
      const c6 = f.car_6 || { base: 120, baseKm: 4, perKm: 18 };
      if (d <= c6.baseKm) return Math.round(c6.base);
      return Math.round(c6.base + (d - c6.baseKm) * c6.perKm);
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

  function computeFullFareBreakdown(vehicleKey, distanceKm, seats, emptyPickupKm, passengers) {
    const pax = Math.min(6, Math.max(1, Number(passengers) || 1));
    const rideFare = computeVehicleRideFare(vehicleKey, distanceKm, seats, pax);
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

  function getDriverSeatCapacity(drv) {
    return Number(drv && drv.seatCapacity) || getDefaultSeatsForDriverType(drv && drv.vehicleType);
  }

  function getMaxDispatchRadiusKm() {
    return Math.max(8, Number(state.config.dispatchRadiusKm) || 8);
  }

  function getNearbyOnlineDriversForVehicle(pickupLat, pickupLng, rideVehicle, minSeatsNeeded) {
    // Check full max radius (8 km+) on index.html so customers see drivers 4-8 km away
    const radiusKm = getMaxDispatchRadiusKm();
    const targetCat = rideVehicleToDriverCategory(rideVehicle);
    const needed = Math.max(1, Number(minSeatsNeeded) || 1);
    return state.drivers.filter(function (d) {
      if (!d.approved || !d.online) return false;
      if (d.vehicleType !== targetCat) return false;
      if (getDriverSeatCapacity(d) < needed) return false;
      if (typeof d.lat !== "number" || typeof d.lng !== "number") return false;
      return haversineKm(d.lat, d.lng, pickupLat, pickupLng) <= radiusKm;
    });
  }

  function estimateNearestOnlineDriverKm() {
    const p = state.booking.pickup;
    const targetCat = rideVehicleToDriverCategory(state.booking.vehicle);
    const needed = state.booking.passengers || 1;
    const matchingOnline = state.drivers.filter(function (d) {
      return (
        d.approved &&
        d.online &&
        d.vehicleType === targetCat &&
        getDriverSeatCapacity(d) >= needed &&
        typeof d.lat === "number"
      );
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

  function isFutureScheduledRide(ride) {
    return Boolean(
      ride &&
      ride.isScheduled &&
      typeof ride.scheduledAt === "number" &&
      ride.scheduledAt - Date.now() > 30 * 60 * 1000
    );
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function toLocalDateStr(d) {
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function initScheduleDefaults() {
    const now = new Date();
    const plus1h = new Date(now.getTime() + 60 * 60 * 1000);
    const todayStr = toLocalDateStr(now);
    const maxDate = new Date(now.getTime() + 7 * 86400000);
    const maxStr = toLocalDateStr(maxDate);

    if (!state.booking.scheduledDateStr) {
      state.booking.scheduledDateStr = toLocalDateStr(plus1h);
      state.booking.scheduleDay = state.booking.scheduledDateStr === todayStr ? "today" : "tomorrow";
    }
    if (!state.booking.scheduledTimeStr) {
      state.booking.scheduledTimeStr = pad2(plus1h.getHours()) + ":" + pad2(plus1h.getMinutes());
    }

    const dateInput = $("schedDateInput");
    const timeInput = $("schedTimeInput");
    if (dateInput) {
      dateInput.min = todayStr;
      dateInput.max = maxStr;
      if (!dateInput.value) dateInput.value = state.booking.scheduledDateStr;
    }
    if (timeInput && !timeInput.value) {
      timeInput.value = state.booking.scheduledTimeStr;
    }
    syncScheduleSelectorUI();
  }

  function getScheduledDateTimeInfo() {
    const dateVal = ($("schedDateInput") && $("schedDateInput").value) || state.booking.scheduledDateStr;
    const timeVal = ($("schedTimeInput") && $("schedTimeInput").value) || state.booking.scheduledTimeStr;
    if (!dateVal || !timeVal) return null;

    const dParts = dateVal.split("-").map(Number);
    const tParts = timeVal.split(":").map(Number);
    if (dParts.length !== 3 || tParts.length < 2) return null;

    const dt = new Date(dParts[0], dParts[1] - 1, dParts[2], tParts[0], tParts[1], 0, 0);
    const ts = dt.getTime();
    if (!isFinite(ts)) return null;

    const now = new Date();
    const todayStr = toLocalDateStr(now);
    const tomStr = toLocalDateStr(new Date(now.getTime() + 86400000));

    let dayLabel = "";
    if (dateVal === todayStr) {
      dayLabel = "Today";
    } else if (dateVal === tomStr) {
      dayLabel = "Tomorrow";
    } else {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      dayLabel = pad2(dt.getDate()) + " " + months[dt.getMonth()];
    }

    const hrs24 = dt.getHours();
    const ampm = hrs24 >= 12 ? "PM" : "AM";
    const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
    const timeLabel = pad2(hrs12) + ":" + pad2(dt.getMinutes()) + " " + ampm;

    return {
      timestamp: ts,
      dateStr: dateVal,
      timeStr: timeVal,
      label: dayLabel + ", " + timeLabel
    };
  }

  function syncScheduleSelectorUI() {
    const isSched = Boolean(state.booking.isScheduled);
    if ($("schedModeNowBtn")) $("schedModeNowBtn").classList.toggle("active", !isSched);
    if ($("schedModeLaterBtn")) $("schedModeLaterBtn").classList.toggle("active", isSched);
    if ($("schedulePickerBox")) $("schedulePickerBox").classList.toggle("hidden", !isSched);

    const dayMode = state.booking.scheduleDay || "today";
    if ($("schedDayTodayBtn")) $("schedDayTodayBtn").classList.toggle("active", dayMode === "today");
    if ($("schedDayTomorrowBtn")) $("schedDayTomorrowBtn").classList.toggle("active", dayMode === "tomorrow");
    if ($("schedDayCustomBtn")) $("schedDayCustomBtn").classList.toggle("active", dayMode === "custom");

    const info = getScheduledDateTimeInfo();
    if ($("schedPreviewBadge") && info) {
      $("schedPreviewBadge").innerHTML = renderWithIcons(t("scheduledForLabel", { time: info.label }));
    }
  }

  function getActiveDispatchRadiusForRide(ride) {
    const maxRadius = getMaxDispatchRadiusKm();
    if (ride && ride.isScheduled) {
      // Scheduled rides are immediately visible to nearby Riders within 8 km so they can accept in advance
      return { radiusKm: Math.max(8, maxRadius), tier: 3, topN: Infinity, expanded: false };
    }
    if (!state.config.dispatchAutoExpand) {
      return { radiusKm: maxRadius, tier: 3, topN: Infinity, expanded: false };
    }
    const ageSec = Math.max(0, (Date.now() - (ride.createdAt || Date.now())) / 1000);
    if (ageSec < 10) {
      // Tier 1 (0-10s): 2 km, prioritize 2 closest eligible online & approved drivers
      return { radiusKm: 2, tier: 1, topN: 2, expanded: false };
    }
    if (ageSec < 20) {
      // Tier 2 (10-20s): Expand to 5 km for all eligible drivers
      return { radiusKm: 5, tier: 2, topN: Infinity, expanded: true };
    }
    // Tier 3 (20s+): Expand to 8 km (or dispatchRadiusKm if larger)
    return { radiusKm: maxRadius, tier: 3, topN: Infinity, expanded: true };
  }

  function getFilteredNearbyRequestsForDriver(drv) {
    if (!drv || !drv.online || !drv.approved) return [];
    const dLat = typeof drv.lat === "number" ? drv.lat : DEFAULT_CENTER.lat;
    const dLng = typeof drv.lng === "number" ? drv.lng : DEFAULT_CENTER.lng;
    const drvSeats = getDriverSeatCapacity(drv);

    const matched = [];
    state.rides.forEach(function (r) {
      if (r.status !== "pending") return;
      if (state.skippedRideIds[drv.id + "::" + r.id]) return;
      const reqCat = rideVehicleToDriverCategory(r.vehicle);
      if (reqCat !== drv.vehicleType) return;
      const ridePax = Number(r.passengers) || 1;
      if (drvSeats < ridePax) return;

      const distKm = Math.round(haversineKm(dLat, dLng, r.pickup.lat, r.pickup.lng) * 10) / 10;
      const disp = getActiveDispatchRadiusForRide(r);
      if (distKm > disp.radiusKm) return;

      // Tier 1 (0-10s): Prioritize the 2 closest eligible online & approved drivers first
      if (disp.topN < Infinity) {
        const rankedIds = state.drivers
          .filter(function (cand) {
            if (!cand.approved || !cand.online) return false;
            if (cand.vehicleType !== reqCat) return false;
            if (getDriverSeatCapacity(cand) < ridePax) return false;
            const cLat = typeof cand.lat === "number" ? cand.lat : DEFAULT_CENTER.lat;
            const cLng = typeof cand.lng === "number" ? cand.lng : DEFAULT_CENTER.lng;
            return haversineKm(cLat, cLng, r.pickup.lat, r.pickup.lng) <= disp.radiusKm;
          })
          .map(function (cand) {
            const cLat = typeof cand.lat === "number" ? cand.lat : DEFAULT_CENTER.lat;
            const cLng = typeof cand.lng === "number" ? cand.lng : DEFAULT_CENTER.lng;
            return { id: cand.id, d: haversineKm(cLat, cLng, r.pickup.lat, r.pickup.lng) };
          })
          .sort(function (a, b) { return a.d - b.d; })
          .slice(0, disp.topN)
          .map(function (x) { return x.id; });

        if (rankedIds.indexOf(drv.id) === -1) return;
      }

      matched.push({
        ride: r,
        distKm: distKm,
        pickupCharge: computeEmptyPickupCharge(distKm),
        expanded: disp.expanded,
        tier: disp.tier,
        tierRadiusKm: disp.radiusKm
      });
    });

    matched.sort(function (a, b) { return a.distKm - b.distKm; });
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
    saveJSON(STORAGE_KEYS.PASSENGER, state.passenger);
    savePassengerProfileCookie(state.passenger);
    saveJSON(STORAGE_KEYS.CONFIG, state.config);
    saveJSON(STORAGE_KEYS.DRIVERS, state.drivers);
    saveJSON(STORAGE_KEYS.RIDES, state.rides);
    saveJSON(STORAGE_KEYS.RECHARGES, state.recharges);
    saveJSON(STORAGE_KEYS.LOCAL_STOPS, state.localStops);
    saveJSON(STORAGE_KEYS.CUSTOM_ROADS, state.customRoads);
    if (state.loggedDriverId) localStorage.setItem(STORAGE_KEYS.LOGGED_DRIVER_ID, state.loggedDriverId);
    else localStorage.removeItem(STORAGE_KEYS.LOGGED_DRIVER_ID);
  }

  function handleFirebaseError(err) {
    state.firebase.hasError = true;
    updateSyncStatusUI();
    const now = Date.now();
    if (now - (state.firebase.lastErrorToastAt || 0) > 6000) {
      state.firebase.lastErrorToastAt = now;
      const code = (err && (err.code || err.message || "")).toString().toLowerCase();
      if (code.indexOf("permission-denied") !== -1) {
        showToast(t("toastCloudPermError"));
      } else {
        showToast(t("toastCloudNetError"));
      }
    }
  }

  function clearFirebaseError() {
    if (state.firebase.hasError) {
      state.firebase.hasError = false;
      updateSyncStatusUI();
    }
  }

  function syncDocToCloud(collectionName, docId, data) {
    if (!state.firebase.connected || !state.firebase.db) return;
    try {
      state.firebase.db
        .collection(collectionName)
        .doc(String(docId))
        .set(data, { merge: true })
        .then(clearFirebaseError)
        .catch(handleFirebaseError);
    } catch (err) {
      handleFirebaseError(err);
    }
  }

  function deleteDocFromCloud(collectionName, docId) {
    if (!state.firebase.connected || !state.firebase.db) return;
    try {
      state.firebase.db
        .collection(collectionName)
        .doc(String(docId))
        .delete()
        .then(clearFirebaseError)
        .catch(handleFirebaseError);
    } catch (err) {
      handleFirebaseError(err);
    }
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

  function upsertDriverInState(drvData) {
    if (!drvData || !drvData.id) return;
    const idx = state.drivers.findIndex(function (d) { return d.id === drvData.id; });
    if (idx >= 0) state.drivers[idx] = drvData;
    else state.drivers.unshift(drvData);
  }

  function detachLoggedDriverDocListener() {
    if (state.firebase.selfDriverUnsub) {
      try { state.firebase.selfDriverUnsub(); } catch (_) {}
      state.firebase.selfDriverUnsub = null;
    }
    state.firebase.selfDriverDoc = null;
  }

  function attachLoggedDriverDocListener() {
    detachLoggedDriverDocListener();
    if (state.role !== "driver") return;
    if (!state.firebase.connected || !state.firebase.db || !state.loggedDriverId) return;
    state.firebase.selfDriverUnsub = state.firebase.db
      .collection("ziptoto_drivers")
      .doc(String(state.loggedDriverId))
      .onSnapshot(function (doc) {
        clearFirebaseError();
        if (doc.exists) {
          const drvData = doc.data();
          state.firebase.selfDriverDoc = drvData;
          upsertDriverInState(drvData);
          saveJSON(STORAGE_KEYS.DRIVERS, state.drivers);
          renderCurrentRole();
        }
      }, handleFirebaseError);
  }

  function detachFirebaseListeners() {
    detachLoggedDriverDocListener();
    state.firebase.unsubs.forEach(function (fn) {
      try { fn(); } catch (_) {}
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

      // 1. Optimized Role-Isolated Rides Query (No Composite Index Needed)
      // Customer (index.html): query ONLY rides belonging to this device; Driver/Admin: latest 100 / 200 rides
      const ridesQuery =
        state.role === "passenger"
          ? db.collection("ziptoto_rides").where("customerDeviceId", "==", state.customerDeviceId).limit(30)
          : db.collection("ziptoto_rides").orderBy("createdAt", "desc").limit(state.role === "admin" ? 200 : 100);

      const uRides = ridesQuery.onSnapshot(function (snap) {
          clearFirebaseError();
          const list = [];
          snap.forEach(function (doc) { list.push(doc.data()); });
          list.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
          state.rides = list;
          saveJSON(STORAGE_KEYS.RIDES, state.rides);
          renderCurrentRole();
        }, handleFirebaseError);

      // 2. Role-Optimized Drivers Query
      let driversQuery;
      if (state.role === "admin") {
        driversQuery = db.collection("ziptoto_drivers").orderBy("createdAt", "desc").limit(200);
      } else {
        // Customer (index.html) & Driver (driver.html): listen only to online drivers
        driversQuery = db.collection("ziptoto_drivers").where("online", "==", true).limit(200);
      }

      const uDrivers = driversQuery.onSnapshot(function (snap) {
        clearFirebaseError();
        if (snap.empty && state.role === "admin") {
          state.drivers.forEach(function (d) { syncDocToCloud("ziptoto_drivers", d.id, d); });
          return;
        }
        const list = [];
        snap.forEach(function (doc) { list.push(doc.data()); });

        // On driver.html, preserve the logged-in driver's own doc in state even when offline
        if (state.role === "driver" && state.loggedDriverId) {
          const hasSelf = list.some(function (d) { return d.id === state.loggedDriverId; });
          if (!hasSelf) {
            const selfDrv = state.firebase.selfDriverDoc ||
              state.drivers.find(function (d) { return d.id === state.loggedDriverId; });
            if (selfDrv) list.unshift(selfDrv);
          }
        }

        state.drivers = list;
        saveJSON(STORAGE_KEYS.DRIVERS, state.drivers);
        renderCurrentRole();
      }, handleFirebaseError);

      // On driver.html, keep the logged-in driver's own document synced even when offline
      if (state.role === "driver" && state.loggedDriverId) {
        attachLoggedDriverDocListener();
      }

      // 3. Optimized Recharges Query (Latest 50 records)
      const uRecharges = db
        .collection("ziptoto_recharges")
        .orderBy("createdAt", "desc")
        .limit(50)
        .onSnapshot(function (snap) {
          clearFirebaseError();
          const list = [];
          snap.forEach(function (doc) { list.push(doc.data()); });
          list.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
          state.recharges = list;
          saveJSON(STORAGE_KEYS.RECHARGES, state.recharges);
          renderCurrentRole();
        }, handleFirebaseError);

      const uStops = db.collection("ziptoto_local_stops").onSnapshot(function (snap) {
        clearFirebaseError();
        if (snap.empty) {
          state.localStops.forEach(function (st) { syncDocToCloud("ziptoto_local_stops", st.id, st); });
          return;
        }
        const list = [];
        snap.forEach(function (doc) { list.push(doc.data()); });
        state.localStops = list;
        saveJSON(STORAGE_KEYS.LOCAL_STOPS, state.localStops);
        renderCurrentRole();
      }, handleFirebaseError);

      const uConfig = db.collection("ziptoto_config").doc("main").onSnapshot(function (doc) {
        clearFirebaseError();
        if (doc.exists) {
          state.config = mergeConfigDefaults(doc.data());
          saveJSON(STORAGE_KEYS.CONFIG, state.config);
          if (state.role === "passenger") {
            renderFareEngine();
          }
          renderCurrentRole();
        } else {
          syncDocToCloud("ziptoto_config", "main", state.config);
        }
      }, handleFirebaseError);

      const uCustomRoads = db.collection("ziptoto_custom_roads").onSnapshot(function (snap) {
        clearFirebaseError();
        const list = [];
        snap.forEach(function (doc) { list.push(doc.data()); });
        list.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
        state.customRoads = list;
        saveJSON(STORAGE_KEYS.CUSTOM_ROADS, state.customRoads);
        renderCurrentRole();
      }, handleFirebaseError);

      state.firebase.unsubs = [uRides, uDrivers, uRecharges, uStops, uConfig, uCustomRoads];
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
      if (state.firebase.hasError) {
        badge.textContent = t("syncCloudError");
        badge.classList.remove("online", "offline");
        badge.classList.add("error");
      } else {
        badge.textContent = state.firebase.connected ? t("syncCloud") : t("syncLocal");
        badge.classList.remove("error");
        badge.classList.toggle("online", state.firebase.connected);
        badge.classList.toggle("offline", !state.firebase.connected);
      }
    }
    const msg = $("firebaseStatusMsg");
    if (msg) {
      msg.textContent = state.firebase.hasError
        ? "Error: Firebase Cloud Sync failed (Check Firestore Security Rules or Network)"
        : state.firebase.connected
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
    } else if (e.key === STORAGE_KEYS.CUSTOM_ROADS) {
      state.customRoads = loadJSON(STORAGE_KEYS.CUSTOM_ROADS, []);
      renderCurrentRole();
    } else if (e.key === STORAGE_KEYS.CONFIG) {
      state.config = mergeConfigDefaults(loadJSON(STORAGE_KEYS.CONFIG, null));
      renderCurrentRole();
    }
  });

  // ===================== 8. PASSENGER LEAFLET MAP + SATELLITE + LIVE ARROW + 3-LAYER SEARCH =====================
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
    syncApprovedCustomRoadsOnMap(state.map, "passengerCustomRoadLayers");

    autoDetectCustomerPickupGps(true);
  }

  function autoDetectCustomerPickupGps(isAuto) {
    const statusEl = $("pickupGpsStatus");
    const bannerEl = $("gpsOffPromptBanner");
    if (isAuto && (state.customerEditedPickup || getActivePassengerRide())) {
      if (statusEl) statusEl.classList.add("hidden");
      return;
    }
    if (!navigator.geolocation) {
      if (statusEl) statusEl.classList.add("hidden");
      if (bannerEl) bannerEl.classList.remove("hidden");
      if (!isAuto) showToast(t("toastGpsUnavailable"));
      return;
    }
    if (statusEl) statusEl.classList.remove("hidden");
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        if (statusEl) statusEl.classList.add("hidden");
        if (bannerEl) bannerEl.classList.add("hidden");
        if (isAuto && (state.customerEditedPickup || getActivePassengerRide())) return;
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        if (!state.customerEditedDrop && !state.dropSelected && haversineKm(lat, lng, state.booking.drop.lat, state.booking.drop.lng) > 80) {
          setLocationPoint("drop", lat + 0.012, lng + 0.012, null);
          reverseGeocode(lat + 0.012, lng + 0.012, "drop");
        }
        setLocationPoint("pickup", lat, lng, null);
        if (state.map) state.map.setView([lat, lng], 16);
        reverseGeocode(lat, lng, "pickup");
      },
      function () {
        if (statusEl) statusEl.classList.add("hidden");
        if (bannerEl) bannerEl.classList.remove("hidden");
        if (!isAuto) showToast(t("toastGpsUnavailable"));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 15000 }
    );
  }

  function updatePassengerLiveEtaBadge(activeRide, drv) {
    const badge = $("pDriverLiveEtaBadge");
    if (!badge) return;
    if (!activeRide || !drv || typeof drv.lat !== "number" || typeof drv.lng !== "number") {
      badge.classList.add("hidden");
      return;
    }
    const isDropPhase = activeRide.status === "in_progress";
    const target = isDropPhase ? activeRide.drop : activeRide.pickup;
    if (!target || typeof target.lat !== "number" || typeof target.lng !== "number") {
      badge.classList.add("hidden");
      return;
    }

    const straightKm = haversineKm(drv.lat, drv.lng, target.lat, target.lng);
    const roadKm = straightKm * 1.25;
    const roadMeters = Math.round(roadKm * 1000);
    const etaMin = Math.max(1, Math.round((roadKm / 20) * 60));
    const distStr =
      roadKm < 1
        ? Math.max(50, Math.round(roadMeters / 10) * 10) + " m"
        : (Math.round(roadKm * 10) / 10).toFixed(1) + " km";

    badge.classList.remove("hidden");
    if (!isDropPhase && (straightKm * 1000 <= 100 || roadMeters <= 100)) {
      badge.innerHTML = renderWithIcons(t("liveEtaArrived"));
      badge.classList.add("arrived");
    } else if (!isDropPhase) {
      badge.innerHTML = renderWithIcons(t("liveEtaComing", { dist: distStr, min: etaMin }));
      badge.classList.remove("arrived");
    } else {
      badge.innerHTML = renderWithIcons(t("liveEtaToDrop", { dist: distStr, min: etaMin }));
      badge.classList.remove("arrived");
    }
  }

  function handleTrackRiderOnMap() {
    if (state.role !== "passenger" || !state.map || typeof window.L === "undefined") return;
    const activeRide = state.rides.find(function (r) {
      return isOwnCustomerRide(r) && (r.status === "accepted" || r.status === "in_progress") && r.driverId;
    });
    const drv = activeRide
      ? state.drivers.find(function (d) { return d.id === activeRide.driverId; })
      : null;
    const mapEl = $("bookingMap") || $("rideMap");
    if (mapEl && mapEl.scrollIntoView) {
      mapEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (activeRide && drv && typeof drv.lat === "number" && typeof drv.lng === "number") {
      const target = activeRide.status === "in_progress" ? activeRide.drop : activeRide.pickup;
      if (target && typeof target.lat === "number" && typeof target.lng === "number") {
        setTimeout(function () {
          try {
            state.map.invalidateSize();
            state.map.fitBounds(
              [
                [drv.lat, drv.lng],
                [target.lat, target.lng]
              ],
              { padding: [44, 44], maxZoom: 16 }
            );
          } catch (_) {}
        }, 250);
      }
    }
  }

  function syncPassengerMovingDriverArrow() {
    if (state.role !== "passenger" || !state.map || typeof window.L === "undefined") return;
    const activeRide = state.rides.find(function (r) {
      return isOwnCustomerRide(r) && (r.status === "accepted" || r.status === "in_progress") && r.driverId;
    });
    const drv = activeRide
      ? state.drivers.find(function (d) { return d.id === activeRide.driverId; })
      : null;

    if (!drv || typeof drv.lat !== "number" || typeof drv.lng !== "number") {
      if (state.passengerDriverArrowMarker) {
        state.map.removeLayer(state.passengerDriverArrowMarker);
        state.passengerDriverArrowMarker = null;
      }
      if (state.passengerDriverApproachLine) {
        state.map.removeLayer(state.passengerDriverApproachLine);
        state.passengerDriverApproachLine = null;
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

    // While accepted (coming to pickup), draw a clean dashed emerald tracking line from Rider to Pickup pin
    if (
      activeRide.status === "accepted" &&
      activeRide.pickup &&
      typeof activeRide.pickup.lat === "number" &&
      typeof activeRide.pickup.lng === "number"
    ) {
      const lineCoords = [
        [drv.lat, drv.lng],
        [activeRide.pickup.lat, activeRide.pickup.lng]
      ];
      if (!state.passengerDriverApproachLine) {
        state.passengerDriverApproachLine = window.L.polyline(lineCoords, {
          color: "#059669",
          weight: 4,
          opacity: 0.9,
          dashArray: "8, 8"
        }).addTo(state.map);
      } else {
        state.passengerDriverApproachLine.setLatLngs(lineCoords);
      }
    } else if (state.passengerDriverApproachLine) {
      state.map.removeLayer(state.passengerDriverApproachLine);
      state.passengerDriverApproachLine = null;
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
    if (
      Math.abs(cleanLat - DEFAULT_CENTER.lat) > 0.0001 ||
      Math.abs(cleanLng - DEFAULT_CENTER.lng) > 0.0001
    ) {
      state.userPickedMapSpot = true;
    }
    state.booking[type].lat = cleanLat;
    state.booking[type].lng = cleanLng;
    state.booking[type].label = label || cleanLat + ", " + cleanLng;

    if (type === "pickup") {
      if ($("pickupInput")) $("pickupInput").value = state.booking.pickup.label;
      if (state.pickupMarker) state.pickupMarker.setLatLng([cleanLat, cleanLng]);
      if (!state.booking.manualPickupKm) {
        state.booking.emptyPickupKm = estimateNearestOnlineDriverKm();
        
      }
    } else {
      if ($("dropInput")) $("dropInput").value = state.booking.drop.label;
      if (state.dropMarker) state.dropMarker.setLatLng([cleanLat, cleanLng]);
      if (state.bootComplete) {
        state.customerEditedDrop = true;
        state.dropSelected = true;
        if ($("bookingStep2Panel")) $("bookingStep2Panel").classList.remove("hidden");
      }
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

  // ===================== 8B. BENGALI & HINDI -> ENGLISH PHONETIC TRANSLITERATOR =====================
  function hasIndicScript(text) {
    return /[ঀ-৿ऀ-ॿ]/.test(String(text || ""));
  }

  function transliterateIndicToEnglish(text) {
    let s = String(text || "").trim();
    if (!s || !hasIndicScript(s)) return s;

    // 1. Common West Bengal / Indian place names & Bengali/Hindi suffixes (longest-first)
    const phraseMap = [
      ["ডায়মন্ড হারবার", "diamond harbour"],
      ["ডায়মন্ড হারবার", "diamond harbour"],
      ["রেলওয়ে স্টেশন", "railway station"],
      ["রেলওয়ে স্টেশন", "railway station"],
      ["রেল স্টেশন", "railway station"],
      ["রেলস্টেশন", "railway station"],
      ["रेलवे स्टेशन", "railway station"],
      ["रेल स्टेशन", "railway station"],
      ["বাস স্ট্যান্ড", "bus stand"],
      ["বাসস্ট্যান্ড", "bus stand"],
      ["बस स्टैंड", "bus stand"],
      ["বাস স্টপ", "bus stop"],
      ["বাসস্টপ", "bus stop"],
      ["বজ বজ", "budge budge"],
      ["বজবজ", "budge budge"],
      ["बज बज", "budge budge"],
      ["নোদাখালি", "nodakhali"],
      ["নোদাখালী", "nodakhali"],
      ["नोदाखाली", "nodakhali"],
      ["উলুবেড়িয়া", "uluberia"],
      ["উলুবেড়িয়া", "uluberia"],
      ["उलुबेरिया", "uluberia"],
      ["পাঁশকুড়া", "panskura"],
      ["পাঁশকুড়া", "panskura"],
      ["पांशकुड़ा", "panskura"],
      ["মহেশতলা", "maheshtala"],
      ["বারুইপুর", "baruipur"],
      ["বিষ্ণুপুর", "bishnupur"],
      ["শ্যামপুর", "shyampur"],
      ["श्यामपुर", "shyampur"],
      ["হাসপাতাল", "hospital"],
      ["अस्पताल", "hospital"],
      ["কলকাতা", "kolkata"],
      ["कोलकाता", "kolkata"],
      ["বাগনান", "bagnan"],
      ["बागनान", "bagnan"],
      ["রায়পুর", "raypur"],
      ["রায়পুর", "raypur"],
      ["रायपुर", "raypur"],
      ["হাওড়া", "howrah"],
      ["হাওড়া", "howrah"],
      ["हावड़ा", "howrah"],
      ["আমতা", "amta"],
      ["अमटा", "amta"],
      ["পুজালি", "pujali"],
      ["পুজালী", "pujali"],
      ["ফলতা", "falta"],
      ["স্টেশন", "station"],
      ["स्टेशन", "station"],
      ["বাজার", "bazaar"],
      ["बाज़ार", "bazaar"],
      ["बाजार", "bazaar"],
      ["কলেজ", "college"],
      ["कॉलेज", "college"],
      ["স্কুল", "school"],
      ["स्कूल", "school"],
      ["মন্দির", "mandir"],
      ["मंदिर", "mandir"],
      ["মসজিদ", "masjid"],
      ["मस्जिद", "masjid"],
      ["পাড়া", "para"],
      ["পাড়া", "para"],
      ["पाड़ा", "para"],
      ["থানা", "thana"],
      ["थाना", "thana"],
      ["মোড়", "more"],
      ["মোড়", "more"],
      ["मोड़", "more"],
      ["চৌমাথা", "chowmatha"],
      ["চক", "chowk"]
    ];

    phraseMap.forEach(function (pair) {
      s = s.split(pair[0]).join(" " + pair[1] + " ");
    });

    // 2. Character-level phonetic fallback for any remaining Bengali / Devanagari words
    const bnVowels = {
      "অ": "o", "আ": "a", "ই": "i", "ঈ": "i", "উ": "u", "ঊ": "u",
      "ঋ": "ri", "এ": "e", "ঐ": "oi", "ও": "o", "ঔ": "ou"
    };
    const bnMatras = {
      "া": "a", "ি": "i", "ী": "i", "ু": "u", "ূ": "u",
      "ৃ": "ri", "ে": "e", "ৈ": "oi", "ো": "o", "ৌ": "ou"
    };
    const bnCons = {
      "ক": "k", "খ": "kh", "গ": "g", "ঘ": "gh", "ঙ": "ng",
      "চ": "ch", "ছ": "chh", "জ": "j", "ঝ": "jh", "ঞ": "n",
      "ট": "t", "ঠ": "th", "ড": "d", "ঢ": "dh", "ণ": "n",
      "ত": "t", "থ": "th", "দ": "d", "ধ": "dh", "ন": "n",
      "প": "p", "ফ": "ph", "ব": "b", "ভ": "bh", "ম": "m",
      "য": "j", "র": "r", "ল": "l", "শ": "sh", "ষ": "sh",
      "স": "s", "হ": "h", "ড়": "r", "ঢ়": "rh", "য়": "y",
      "ড়": "r", "ঢ়": "rh", "য়": "y", "ৎ": "t", "ং": "ng", "ঃ": "h", "ঁ": "n"
    };

    const hiVowels = {
      "अ": "a", "आ": "a", "इ": "i", "ई": "i", "उ": "u", "ऊ": "u",
      "ऋ": "ri", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au"
    };
    const hiMatras = {
      "ा": "a", "ि": "i", "ी": "i", "ु": "u", "ू": "u",
      "ृ": "ri", "े": "e", "ै": "ai", "ो": "o", "ौ": "au"
    };
    const hiCons = {
      "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "ng",
      "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "n",
      "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n",
      "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
      "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m",
      "य": "y", "र": "r", "ल": "l", "व": "v", "श": "sh", "ष": "sh",
      "स": "s", "ह": "h", "ड़": "r", "ढ़": "rh", "ं": "n", "ँ": "n", "ः": "h"
    };

    let out = "";
    const chars = Array.from(s);
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const next = chars[i + 1] || "";

      if (bnVowels[ch]) {
        out += bnVowels[ch];
      } else if (bnCons[ch]) {
        out += bnCons[ch];
        if (next === "্") {
          i += 1; // conjunct: skip hasanta, no inherent vowel
        } else if (bnMatras[next]) {
          out += bnMatras[next];
          i += 1;
        } else if (bnCons[next] && next !== "ং" && next !== "ঃ" && next !== "ঁ") {
          out += "a";
        }
      } else if (bnMatras[ch]) {
        out += bnMatras[ch];
      } else if (ch === "্" || ch === "়") {
        // skip standalone virama/nukta
      } else if (hiVowels[ch]) {
        out += hiVowels[ch];
      } else if (hiCons[ch]) {
        out += hiCons[ch];
        if (next === "्") {
          i += 1;
        } else if (hiMatras[next]) {
          out += hiMatras[next];
          i += 1;
        } else if (hiCons[next] && next !== "ं" && next !== "ँ" && next !== "ः") {
          out += "a";
        }
      } else if (hiMatras[ch]) {
        out += hiMatras[ch];
      } else if (ch === "्" || ch === "़") {
        // skip standalone virama/nukta
      } else {
        out += ch;
      }
    }

    return out.replace(/\s+/g, " ").trim();
  }

  function isApprovedLocalStop(st) {
    return Boolean(st && st.status !== "pending");
  }

  function normalizeRoadCoords(coords) {
    if (!Array.isArray(coords)) return [];
    return coords
      .map(function (pt) {
        if (Array.isArray(pt) && pt.length >= 2) return [Number(pt[0]), Number(pt[1])];
        if (pt && typeof pt.lat === "number" && typeof pt.lng === "number") return [pt.lat, pt.lng];
        return null;
      })
      .filter(function (x) { return x && !isNaN(x[0]) && !isNaN(x[1]); });
  }

  function syncApprovedCustomRoadsOnMap(mapInstance, layerStateKey) {
    if (!mapInstance || typeof window.L === "undefined") return;
    const prev = state[layerStateKey] || [];
    prev.forEach(function (layer) {
      try { mapInstance.removeLayer(layer); } catch (_) {}
    });
    const next = [];
    const approvedRoads = (state.customRoads || []).filter(function (rd) {
      return rd && rd.status === "approved";
    });
    approvedRoads.forEach(function (rd) {
      const latlngs = normalizeRoadCoords(rd.coords);
      if (latlngs.length < 2) return;
      const poly = window.L.polyline(latlngs, {
        color: "#64748B",
        weight: 4,
        opacity: 0.85
      }).addTo(mapInstance);
      if (rd.name) poly.bindTooltip(rd.name, { sticky: true });
      next.push(poly);
    });
    state[layerStateKey] = next;
  }

  function matchLocalStops(rawQuery, englishQuery) {
    const q1 = (rawQuery || "").toLowerCase().trim();
    const q2 = (englishQuery || "").toLowerCase().trim();
    return state.localStops
      .filter(function (st) {
        if (!isApprovedLocalStop(st)) return false;
        const hay = (
          (st.name || "") + " " + (st.area || "") + " " + (st.subtitle || "") + " " + (st.tag || "")
        ).toLowerCase();
        return (q1 && hay.indexOf(q1) !== -1) || (q2 && hay.indexOf(q2) !== -1);
      })
      .map(function (st) {
        const sub = st.area || st.subtitle || st.tag || "";
        return {
          title: st.name,
          subtitle: sub,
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
        "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=in&bounded=1&limit=8" +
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
    const isIndic = hasIndicScript(q);
    const englishQ = isIndic ? transliterateIndicToEnglish(q) : q;
    const apiQuery = isIndic && englishQ ? englishQ : q;

    // Layer 1: Instant Local Stops Match (raw + transliterated English)
    const localMatches = matchLocalStops(q, englishQ);
    if (localMatches.length) renderSuggestionsDropdown(listEl, localMatches, type);

    // Layer 2: GPS-Biased Photon API (using English phonetic query when Indic)
    let photonMatches = await queryPhotonApi(apiQuery, center);
    if (token !== searchTokens[type]) return;

    // Strict 60 km local area guard for external results
    const filterWithin60Km = function (items) {
      return (items || []).filter(function (item) {
        if (typeof item.lat !== "number" || typeof item.lng !== "number" || isNaN(item.lat) || isNaN(item.lng)) {
          return false;
        }
        return haversineKm(center.lat, center.lng, item.lat, item.lng) <= 60;
      });
    };

    photonMatches = filterWithin60Km(photonMatches);
    let externalMatches = photonMatches.slice();

    // Layer 3: Bounded Viewbox Nominatim Fallback (±0.5° bounded=1)
    if (externalMatches.length < 3) {
      const nomMatches = filterWithin60Km(await queryViewboxNominatim(apiQuery, center));
      if (token !== searchTokens[type]) return;
      externalMatches = externalMatches.concat(nomMatches);
    }

    // If still < 3 results and user typed Indic script, also try raw script query within 60 km
    if (isIndic && externalMatches.length < 3 && apiQuery !== q) {
      const rawPhoton = filterWithin60Km(await queryPhotonApi(q, center));
      if (token !== searchTokens[type]) return;
      externalMatches = externalMatches.concat(rawPhoton);
    }

    // Sort external suggestions closest-first by Haversine distance
    externalMatches.sort(function (a, b) {
      return (
        haversineKm(center.lat, center.lng, a.lat, a.lng) -
        haversineKm(center.lat, center.lng, b.lat, b.lng)
      );
    });

    const combined = localMatches.concat(externalMatches);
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
        (item.isLocalStop ? '<span class="local-stop-badge">' + renderWithIcons(t("localStopBadge")) + "</span>" : "");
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

  async function fetchShortestLocalOsrmRoute(fromLat, fromLng, toLat, toLng, timeoutMs) {
    const straightKm = haversineKm(fromLat, fromLng, toLat, toLng);

    async function queryProfile(profile) {
      try {
        const url =
          "https://router.project-osrm.org/route/v1/" + profile + "/" +
          fromLng + "," + fromLat + ";" + toLng + "," + toLat +
          "?overview=full&geometries=geojson&alternatives=true&steps=true";
        const controller = new AbortController();
        const tid = setTimeout(function () { controller.abort(); }, timeoutMs || 5000);
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(tid);
        if (!res.ok) return null;
        const data = await res.json();
        if (!data.routes || !data.routes.length) return null;
        // Sort alternatives by minimum distance (shortest path first)
        const sorted = data.routes.slice().sort(function (a, b) {
          return (Number(a.distance) || Infinity) - (Number(b.distance) || Infinity);
        });
        return { best: sorted[0], alt: sorted[1] || null, profile: profile };
      } catch (_) {
        return null;
      }
    }

    const drivingRes = await queryProfile("driving");
    const drivingKm = drivingRes && drivingRes.best ? drivingRes.best.distance / 1000 : Infinity;

    // Local Shortcut Fallback (Bike / Toto friendly): if driving detour > 2.2x straight-line distance
    if (straightKm > 0.1 && (!drivingRes || drivingKm > straightKm * 2.2)) {
      const cyclingRes = await queryProfile("cycling");
      if (cyclingRes && cyclingRes.best) {
        const cyclingKm = cyclingRes.best.distance / 1000;
        if (!drivingRes || cyclingKm < drivingKm * 0.85) {
          return {
            best: cyclingRes.best,
            alt: cyclingRes.alt || (drivingRes ? drivingRes.best : null),
            usedCyclingShortcut: true
          };
        }
      }
    }

    if (drivingRes && drivingRes.best) {
      return {
        best: drivingRes.best,
        alt: drivingRes.alt,
        usedCyclingShortcut: false
      };
    }
    return null;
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
      const osrm = await fetchShortestLocalOsrmRoute(p.lat, p.lng, d.lat, d.lng, 4500);
      if (osrm && osrm.best) {
        const r = osrm.best;
        distKm = Math.max(0.2, Math.round((r.distance / 1000) * 10) / 10);
        etaMin = osrm.usedCyclingShortcut
          ? Math.max(2, Math.round((distKm / 20) * 60))
          : Math.max(2, Math.round(r.duration / 60));
        routeCoords = r.geometry.coordinates.map(function (c) { return [c[1], c[0]]; });
        source = osrm.usedCyclingShortcut ? "OSRM Local" : "OSRM";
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
      try { state.gpsTracker.wakeLock.release(); } catch (_) {}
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
      state.gpsTracker.lastSyncAt = 0;
      state.gpsTracker.lastSyncedLat = null;
      state.gpsTracker.lastSyncedLng = null;
      releaseScreenWakeLock();
      if (bar) bar.classList.add("hidden");
      return;
    }

    if (bar) bar.classList.remove("hidden");
    acquireScreenWakeLock();

    if (!state.gpsTracker.startedAt) state.gpsTracker.startedAt = Date.now();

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

          updateDriverNavArrowPosition(drv);

          const now = Date.now();
          const elapsedMs = now - (state.gpsTracker.lastSyncAt || 0);
          const hasPriorSync =
            typeof state.gpsTracker.lastSyncedLat === "number" &&
            typeof state.gpsTracker.lastSyncedLng === "number";
          const movedKm = hasPriorSync
            ? haversineKm(state.gpsTracker.lastSyncedLat, state.gpsTracker.lastSyncedLng, newLat, newLng)
            : Infinity;
          // Smart GPS Write Throttling: sync only if >= 10s elapsed AND moved >= 25 meters (0.025 km)
          if (elapsedMs >= 10000 && movedKm >= 0.025) {
            state.gpsTracker.lastSyncAt = now;
            state.gpsTracker.lastSyncedLat = newLat;
            state.gpsTracker.lastSyncedLng = newLng;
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

  // ===================== 9B. DRIVER NEW-RIDE RINGTONE, VIBRATION & POPUP NOTIFICATION =====================
  function unlockDriverAudioAndNotifications() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        if (!state.alertEngine.audioCtx) {
          state.alertEngine.audioCtx = new AudioCtx();
        }
        if (state.alertEngine.audioCtx.state === "suspended") {
          state.alertEngine.audioCtx.resume();
        }
      }
    } catch (_) {}

    try {
      if ("Notification" in window && window.Notification && window.Notification.permission === "default") {
        window.Notification.requestPermission().catch(function () {});
      }
    } catch (_) {}
  }

  function playZipTotoDualToneChime() {
    if (!state.alertEngine.enabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!state.alertEngine.audioCtx) state.alertEngine.audioCtx = new AudioCtx();
      const ctx = state.alertEngine.audioCtx;
      if (ctx.state === "suspended") ctx.resume();

      const scheduleNotes = function () {
        const now = ctx.currentTime + 0.02;
        const notes = [
          { freq: 880, start: 0, dur: 0.14 },
          { freq: 1174.66, start: 0.16, dur: 0.16 },
          { freq: 1396.91, start: 0.35, dur: 0.24 }
        ];
        notes.forEach(function (n) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(n.freq, now + n.start);
          gain.gain.setValueAtTime(0.001, now + n.start);
          gain.gain.exponentialRampToValueAtTime(0.28, now + n.start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + n.start);
          osc.stop(now + n.start + n.dur + 0.02);
        });
      };

      if (ctx.state === "suspended") {
        ctx.resume().then(scheduleNotes).catch(scheduleNotes);
      } else {
        scheduleNotes();
      }
    } catch (_) {}

    try {
      if (navigator.vibrate) {
        navigator.vibrate([300, 150, 300, 150, 400]);
      }
    } catch (_) {}
  }

  function stopNewRideAlert(hideBanner) {
    if (state.alertEngine.ringInterval) {
      clearInterval(state.alertEngine.ringInterval);
      state.alertEngine.ringInterval = null;
    }
    if (state.alertEngine.timeoutId) {
      clearTimeout(state.alertEngine.timeoutId);
      state.alertEngine.timeoutId = null;
    }
    state.alertEngine.ringingRideId = null;
    try {
      if (navigator.vibrate) navigator.vibrate(0);
    } catch (_) {}
    if (hideBanner !== false && $("driverNewRideBanner")) {
      $("driverNewRideBanner").classList.add("hidden");
    }
  }

  function startNewRideAlert(entry) {
    if (!entry || !entry.ride) return;
    const r = entry.ride;
    if (isFutureScheduledRide(r)) return;
    const totalFare = r.fare.rideFare + entry.pickupCharge + (r.fare.nightCharge || 0);
    const summaryText = r.pickup.label + " → " + r.drop.label + " • ₹" + totalFare;

    if ($("driverNewRideBanner") && $("driverNewRideBannerDetail")) {
      $("driverNewRideBannerDetail").textContent = summaryText;
      $("driverNewRideBanner").classList.remove("hidden");
    }

    stopNewRideAlert(false);
    state.alertEngine.ringingRideId = r.id;

    if (state.alertEngine.enabled) {
      playZipTotoDualToneChime();
      state.alertEngine.ringInterval = setInterval(function () {
        playZipTotoDualToneChime();
      }, 2500);

      // Stop repeating ring after 25s timeout
      state.alertEngine.timeoutId = setTimeout(function () {
        stopNewRideAlert(false);
      }, 25000);

      // Android PWA / Chrome Service Worker System Notification first, with desktop fallback
      try {
        if ("serviceWorker" in navigator && "Notification" in window && Notification.permission === "granted") {
          navigator.serviceWorker.ready.then(function (reg) {
            reg.showNotification(stripIconTokens(t("notifNewRideTitle")), {
              body: stripIconTokens(summaryText),
              vibrate: [300, 150, 300, 150, 400],
              tag: "ziptoto-ride-" + r.id,
              renotify: true,
              requireInteraction: true
            });
          }).catch(function () {});
        } else if ("Notification" in window && window.Notification && window.Notification.permission === "granted") {
          new window.Notification(stripIconTokens(t("notifNewRideTitle")), {
            body: stripIconTokens(summaryText)
          });
        }
      } catch (_) {}
    }
  }

  function updateDriverAlertToggleUI() {
    const btn = $("driverAlertToggleBtn");
    if (!btn) return;
    btn.textContent = state.alertEngine.enabled ? t("soundAlertsOn") : t("soundAlertsOff");
    btn.className = "btn btn-xs " + (state.alertEngine.enabled ? "btn-emerald" : "btn-outline");
  }

  function checkIncomingRideAlerts(drv, activeRide, nearbyRequests) {
    if (!drv || !drv.online || activeRide || !nearbyRequests.length) {
      stopNewRideAlert(true);
      return;
    }
    let newestUnseen = null;
    nearbyRequests.forEach(function (entry) {
      if (!state.alertEngine.seenRideIds[entry.ride.id]) {
        state.alertEngine.seenRideIds[entry.ride.id] = true;
        if (!newestUnseen && !isFutureScheduledRide(entry.ride)) newestUnseen = entry;
      }
    });
    if (newestUnseen) {
      startNewRideAlert(newestUnseen);
    }
  }

  // ===================== 10. DRIVER-ONLY LIVE NAVIGATION + NO-API-KEY FREE GOOGLE MAPS EMBED =====================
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
      icon = "[[flag]]";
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

  function toggleDriverNavFullscreen(forceState) {
    const wrap = $("driverNavMapWrap");
    if (!wrap) return;
    const next = typeof forceState === "boolean" ? forceState : !state.driverNav.isFullscreen;
    state.driverNav.isFullscreen = next;
    wrap.classList.toggle("map-fullscreen", next);
    document.body.style.overflow = next ? "hidden" : "";
    if ($("driverFsTopBar")) $("driverFsTopBar").classList.toggle("hidden", !next);
    if ($("driverFsBottomBar")) $("driverFsBottomBar").classList.toggle("hidden", !next);

    if (next) {
      acquireScreenWakeLock();
    }

    const resizeMaps = function () {
      if (state.driverNav.lmap) {
        try { state.driverNav.lmap.invalidateSize(); } catch (_) {}
      }
      if (state.driverNav.gmap && window.google && window.google.maps && window.google.maps.event) {
        try { window.google.maps.event.trigger(state.driverNav.gmap, "resize"); } catch (_) {}
      }
    };
    resizeMaps();
    setTimeout(resizeMaps, 120);
    setTimeout(resizeMaps, 320);
  }

  function syncDriverFsOverlayInfo(activeRide, turnIcon, turnText, distKm, etaMin) {
    if ($("driverFsTurnIcon") && turnIcon) $("driverFsTurnIcon").innerHTML = renderWithIcons(turnIcon);
    if ($("driverFsTurnText") && turnText) $("driverFsTurnText").textContent = turnText;
    if ($("driverFsEtaText") && typeof distKm === "number" && isFinite(distKm)) {
      const etaVal = typeof etaMin === "number" && isFinite(etaMin) ? Math.max(1, Math.round(etaMin)) : Math.max(1, Math.round((distKm / 20) * 60));
      $("driverFsEtaText").textContent = distKm.toFixed(1) + " km • " + etaVal + " min";
    }
    if (activeRide) {
      const isPhase2 = activeRide.status === "in_progress";
      const dest = isPhase2 ? activeRide.drop : activeRide.pickup;
      if ($("driverFsGmapsBtn") && dest) {
        $("driverFsGmapsBtn").href = "https://www.google.com/maps/dir/?api=1&destination=" + dest.lat + "," + dest.lng;
      }
      // Customer phone hidden from Rider
    }
  }

  function renderSelectedOsrmDriverRoute(activeRide) {
    const routes = state.driverNav.routes || [];
    if (!routes.length || !state.driverNav.lmap || typeof window.L === "undefined") return;
    const idx = state.driverNav.activeRouteIdx % routes.length;
    const mainRoute = routes[idx];
    const altRoute = routes.length > 1 ? routes[(idx + 1) % routes.length] : null;

    if (state.driverNav.lMainRoute) state.driverNav.lmap.removeLayer(state.driverNav.lMainRoute);
    if (state.driverNav.lAltRoute) state.driverNav.lmap.removeLayer(state.driverNav.lAltRoute);

    if (altRoute && altRoute.geometry) {
      const altCoords = altRoute.geometry.coordinates.map(function (c) { return [c[1], c[0]]; });
      state.driverNav.lAltRoute = window.L.polyline(altCoords, {
        color: "#3F3F46",
        weight: 3.5,
        opacity: 0.75,
        dashArray: "8, 8"
      }).addTo(state.driverNav.lmap);
    }

    const mainCoords = mainRoute.geometry.coordinates.map(function (c) { return [c[1], c[0]]; });
    state.driverNav.lMainRoute = window.L.polyline(mainCoords, {
      color: "#059669",
      weight: 5,
      opacity: 0.95
    }).addTo(state.driverNav.lmap);

    try {
      state.driverNav.lmap.fitBounds(state.driverNav.lMainRoute.getBounds(), { padding: [36, 36] });
    } catch (_) {}

    const distKm = Math.max(0.2, Math.round((mainRoute.distance / 1000) * 10) / 10);
    const etaMin = state.driverNav.usedCyclingShortcut && idx === 0
      ? Math.max(2, Math.round((distKm / 20) * 60))
      : Math.max(2, Math.round(mainRoute.duration / 60));

    const steps = mainRoute.legs && mainRoute.legs[0] && mainRoute.legs[0].steps;
    const nextStep = steps && steps.length > 1 ? steps[1] : steps && steps[0];
    const turn = formatStepTurn(nextStep);
    if ($("driverNextTurnIcon")) $("driverNextTurnIcon").innerHTML = renderWithIcons(turn.icon);
    if ($("driverNextTurnText")) $("driverNextTurnText").textContent = turn.text;
    syncDriverFsOverlayInfo(activeRide, turn.icon, turn.text, distKm, etaMin);
  }

  function destroyDriverNavMap() {
    if (state.driverNav.isFullscreen) {
      toggleDriverNavFullscreen(false);
    }
    state.driverNav.routes = [];
    state.driverNav.activeRouteIdx = 0;
    if (state.driverNav.lmap) {
      try { state.driverNav.lmap.remove(); } catch (_) {}
    }
    state.driverNav.lmap = null;
    state.driverNav.lOsmLayer = null;
    state.driverNav.lSatLayer = null;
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

  function toggleDriverNavSatellite() {
    if (state.driverNav.engine !== "leaflet" || !state.driverNav.lmap || !state.driverNav.lOsmLayer || !state.driverNav.lSatLayer) {
      return;
    }
    const btn = $("driverNavSatToggleBtn");
    if (state.driverNav.satMode === "osm") {
      state.driverNav.lmap.removeLayer(state.driverNav.lOsmLayer);
      state.driverNav.lSatLayer.addTo(state.driverNav.lmap);
      state.driverNav.satMode = "satellite";
      if (btn) btn.textContent = t("mapViewBtn");
    } else {
      state.driverNav.lmap.removeLayer(state.driverNav.lSatLayer);
      state.driverNav.lOsmLayer.addTo(state.driverNav.lmap);
      state.driverNav.satMode = "osm";
      if (btn) btn.textContent = t("satelliteViewBtn");
    }
  }

  function updateDriverEmbedViewUI(activeRide) {
    const mapEl = $("driverNavMap");
    const iframe = $("driverGoogleEmbedFrame");
    const toggleBtn = $("driverGoogleEmbedToggleBtn");
    const satBtn = $("driverNavSatToggleBtn");
    const isEmbed = state.driverNav.viewMode === "google_embed";

    if (mapEl) mapEl.classList.toggle("hidden", isEmbed);
    if (iframe) iframe.classList.toggle("hidden", !isEmbed);
    if (satBtn) satBtn.classList.toggle("hidden", isEmbed || state.driverNav.engine === "google");
    if (toggleBtn) {
      toggleBtn.textContent = isEmbed ? t("liveArrowNavBtn") : t("googleEmbedFreeBtn");
    }

    if (isEmbed && iframe && activeRide) {
      const dest = activeRide.status === "in_progress" ? activeRide.drop : activeRide.pickup;
      const targetUrl =
        "https://maps.google.com/maps?q=" +
        encodeURIComponent(dest.lat + "," + dest.lng) +
        "&z=16&output=embed";
      if (iframe.getAttribute("src") !== targetUrl) {
        iframe.setAttribute("src", targetUrl);
      }
      if ($("driverNextTurnIcon")) $("driverNextTurnIcon").innerHTML = UI_ICONS.map;
      if ($("driverNextTurnText")) $("driverNextTurnText").textContent = t("googleEmbedBannerMsg");
      if ($("driverNavEngineBadge")) $("driverNavEngineBadge").textContent = "Google Embed (₹0)";
    } else if (!isEmbed && state.driverNav.lmap) {
      setTimeout(function () {
        if (state.driverNav.lmap) state.driverNav.lmap.invalidateSize();
      }, 120);
    }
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
    syncDriverFsOverlayInfo(activeRide, null, null, null, null);

    // Always sync No-API-Key Free Google Maps Embed toggle state
    updateDriverEmbedViewUI(activeRide);
    if (state.driverNav.viewMode === "google_embed") return;

    const rideKey = activeRide.id + "_" + activeRide.status;
    const apiKey = (state.config.googleMapsApiKey || "").trim();

    if (
      state.driverNav.activeRideKey === rideKey &&
      Date.now() - state.driverNav.lastRouteFetchAt < 15000
    ) {
      updateDriverNavArrowPosition(drv);
      return;
    }
    state.driverNav.activeRideKey = rideKey;
    state.driverNav.lastRouteFetchAt = Date.now();

    // PATH A: Driver-Only Google Maps JS API (when API Key entered in admin.html)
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
          if ($("driverNavSatToggleBtn")) $("driverNavSatToggleBtn").classList.add("hidden");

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
                  const gTurnText = rawInst + (distTxt ? " (" + distTxt + ")" : "");
                  if ($("driverNextTurnIcon")) $("driverNextTurnIcon").textContent = "↱";
                  if ($("driverNextTurnText")) $("driverNextTurnText").textContent = gTurnText;
                  const legKm = leg.distance ? leg.distance.value / 1000 : null;
                  const legMin = leg.duration ? leg.duration.value / 60 : null;
                  syncDriverFsOverlayInfo(activeRide, "↱", gTurnText, legKm, legMin);
                }
              }
            }
          );
          updateDriverNavArrowPosition(drv);
          return;
        }
      } catch (_) {}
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
      const layers = createTileLayers();
      state.driverNav.lOsmLayer = layers.osm;
      state.driverNav.lSatLayer = layers.sat;
      if (state.driverNav.satMode === "satellite") state.driverNav.lSatLayer.addTo(state.driverNav.lmap);
      else state.driverNav.lOsmLayer.addTo(state.driverNav.lmap);
    }
    if ($("driverNavEngineBadge")) $("driverNavEngineBadge").textContent = "OSRM Free Nav";
    if ($("driverNavSatToggleBtn")) $("driverNavSatToggleBtn").classList.remove("hidden");

    const destIcon = window.L.divIcon({
      className: "zt-pin",
      html: '<div style="width:16px;height:16px;border-radius:4px;background:#18181B;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });
    if (state.driverNav.lDestMarker) state.driverNav.lmap.removeLayer(state.driverNav.lDestMarker);
    state.driverNav.lDestMarker = window.L.marker([dest.lat, dest.lng], { icon: destIcon }).addTo(state.driverNav.lmap);

    updateDriverNavArrowPosition(drv);
    syncApprovedCustomRoadsOnMap(state.driverNav.lmap, "driverCustomRoadLayers");

    try {
      const osrm = await fetchShortestLocalOsrmRoute(originLat, originLng, dest.lat, dest.lng, 5500);
      if (osrm && osrm.best) {
        state.driverNav.routes = osrm.alt ? [osrm.best, osrm.alt] : [osrm.best];
        state.driverNav.activeRouteIdx = 0;
        state.driverNav.usedCyclingShortcut = Boolean(osrm.usedCyclingShortcut);
        if (osrm.usedCyclingShortcut && $("driverNavEngineBadge")) {
          $("driverNavEngineBadge").textContent = "OSRM Local Shortcut";
        }
        renderSelectedOsrmDriverRoute(activeRide);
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
      setTimeout(function () { state.adminMap.invalidateSize(); }, 120);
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
      el.innerHTML = renderWithIcons(t(key));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", stripIconTokens(t(key)));
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    if ($("customerSettingsView") && !$("customerSettingsView").classList.contains("hidden")) renderCustomerSettingsModal();
    if ($("driverSettingsView") && !$("driverSettingsView").classList.contains("hidden")) renderDriverSettingsModal();
    if ($("mapLayerToggleBtn")) {
      $("mapLayerToggleBtn").textContent =
        state.mapLayerMode === "satellite" ? t("mapViewBtn") : t("satelliteViewBtn");
    }
    if ($("adminMapLayerToggleBtn")) {
      $("adminMapLayerToggleBtn").textContent =
        state.adminMapLayerMode === "satellite" ? t("mapViewBtn") : t("satelliteViewBtn");
    }
    if ($("driverNavSatToggleBtn")) {
      $("driverNavSatToggleBtn").textContent =
        state.driverNav.satMode === "satellite" ? t("mapViewBtn") : t("satelliteViewBtn");
    }
    if ($("driverGoogleEmbedToggleBtn")) {
      $("driverGoogleEmbedToggleBtn").textContent =
        state.driverNav.viewMode === "google_embed" ? t("liveArrowNavBtn") : t("googleEmbedFreeBtn");
    }
    updateRechargePlanLabels();
    updateDriverAlertToggleUI();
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
    const approvedStops = state.localStops.filter(isApprovedLocalStop);
    if (!approvedStops.length) {
      wrap.classList.add("hidden");
      return;
    }
    wrap.classList.remove("hidden");
    container.innerHTML = "";
    approvedStops.forEach(function (st) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stop-chip";
      btn.innerHTML = renderWithIcons("[[pin]] " + st.name);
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
    const pax = state.booking.passengers || 1;
    const seats = state.booking.vehicle === "toto_shared" ? Math.min(4, pax) : 1;
    state.booking.seats = seats;
    state.booking.vehicleSeats = getVehicleSeatsForBooking(state.booking.vehicle, pax);
    const emptyKm = state.booking.emptyPickupKm;

    // Update Passenger Count pills & summary pill
    document.querySelectorAll(".pax-pill").forEach(function (btn) {
      btn.classList.toggle("active", Number(btn.dataset.pax) === pax);
    });
    if ($("paxCountSelectedPill")) {
      $("paxCountSelectedPill").innerHTML = renderWithIcons(pax === 1 ? t("paxSingular", { n: pax }) : t("paxPlural", { n: pax }));
    }

    // Update Car card dynamic 4-Seater vs 6-Seater Big Car / SUV label & badge
    if ($("nameCarCard")) $("nameCarCard").textContent = pax >= 5 ? t("vCar6") : t("vCar");
    if ($("badgeCar")) $("badgeCar").textContent = pax >= 5 ? t("capCar6") : t("capCar4");

    // Update vehicle prices, per-person fare pills & dynamic "Best Value" badge
    const vFares = {
      toto_reserve: computeVehicleRideFare("toto_reserve", d, 1, pax),
      toto_shared: computeVehicleRideFare("toto_shared", d, Math.min(4, pax), pax),
      bike: computeVehicleRideFare("bike", d, 1, pax),
      auto: computeVehicleRideFare("auto", d, 1, pax),
      car: computeVehicleRideFare("car", d, 1, pax)
    };
    if ($("priceTotoReserve")) $("priceTotoReserve").textContent = "₹" + vFares.toto_reserve;
    if ($("priceTotoShared")) $("priceTotoShared").textContent = "₹" + vFares.toto_shared;
    if ($("priceBike")) $("priceBike").textContent = "₹" + vFares.bike;
    if ($("priceAuto")) $("priceAuto").textContent = "₹" + vFares.auto;
    if ($("priceCar")) $("priceCar").textContent = "₹" + vFares.car;

    const perPaxSuffix = t("perPersonSuffix");
    const perPaxMap = {
      toto_reserve: "perPaxTotoReserve",
      toto_shared: "perPaxTotoShared",
      bike: "perPaxBike",
      auto: "perPaxAuto",
      car: "perPaxCar"
    };
    const bestBadgeMap = {
      toto_reserve: "bestBadgeTotoReserve",
      toto_shared: "bestBadgeTotoShared",
      bike: "bestBadgeBike",
      auto: "bestBadgeAuto",
      car: "bestBadgeCar"
    };
    let bestKey = null;
    let bestPrice = Infinity;
    ["bike", "toto_shared", "toto_reserve", "auto", "car"].forEach(function (vk) {
      const el = $(perPaxMap[vk]);
      if (el) {
        el.textContent = "₹" + Math.max(1, Math.round(vFares[vk] / pax)) + " " + perPaxSuffix;
      }
      if (isVehicleEligibleForPax(vk, pax)) {
        // For Toto Reserve with 1 pax, prefer Bike/Shared as Best Value unless Toto Reserve is strictly cheaper
        const effScore = (vk === "toto_reserve" && pax < 2) ? vFares[vk] + 999 : vFares[vk];
        if (effScore < bestPrice) {
          bestPrice = effScore;
          bestKey = vk;
        }
      }
    });
    Object.keys(bestBadgeMap).forEach(function (vk) {
      const bEl = $(bestBadgeMap[vk]);
      if (bEl) bEl.classList.toggle("hidden", vk !== bestKey);
    });

    // Smart Auto-Filtering & Disabled State with "Max X Seat(s)" notes
    const noteMap = {
      toto_reserve: "noteTotoReserve",
      toto_shared: "noteTotoShared",
      bike: "noteBike",
      auto: "noteAuto",
      car: "noteCar"
    };

    document.querySelectorAll(".vehicle-card").forEach(function (card) {
      const vKey = card.dataset.vehicle;
      const maxS = VEHICLE_MAX_SEATS[vKey] || 5;
      const eligible = isVehicleEligibleForPax(vKey, pax);
      card.disabled = !eligible;
      card.classList.toggle("disabled", !eligible);
      card.classList.toggle("active", eligible && state.booking.vehicle === vKey);

      const noteEl = $(noteMap[vKey]);
      if (noteEl) {
        if (!eligible) {
          noteEl.textContent = (vKey === "toto_shared" && pax < 2)
            ? t("min2PaxNote")
            : (maxS === 1 ? t("maxSeatNote", { n: maxS }) : t("maxSeatsNote", { n: maxS }));
          noteEl.classList.remove("hidden");
        } else {
          noteEl.classList.add("hidden");
        }
      }
    });

    if ($("seatQtyRow")) $("seatQtyRow").classList.toggle("hidden", state.booking.vehicle !== "toto_shared");
    if ($("seatQtyValue")) $("seatQtyValue").textContent = String(seats);

    if ($("emptyPickupKmLabel")) $("emptyPickupKmLabel").textContent = Number(emptyKm).toFixed(1) + " km";
    if ($("emptyPickupHint")) {
      $("emptyPickupHint").textContent = t("emptyPickupAutoHint", {
        km: state.config.pickupFreeKm,
        rate: state.config.pickupPerKm
      });
    }

    // Fare Breakdown & Exact Passenger Count / Vehicle Seats Pill
    if ($("fbCapacitySummary")) {
      $("fbCapacitySummary").innerHTML = renderWithIcons(formatCapacitySummary(pax, state.booking.vehicle, state.booking.vehicleSeats));
    }

    const fb = computeFullFareBreakdown(state.booking.vehicle, d, seats, emptyKm, pax);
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

    const radiusKm = getMaxDispatchRadiusKm();
    const nearby = getNearbyOnlineDriversForVehicle(
      state.booking.pickup.lat,
      state.booking.pickup.lng,
      state.booking.vehicle,
      pax
    );
    if ($("onlineDriversCountBadge")) {
      $("onlineDriversCountBadge").textContent = t("nearbyDriversCount", {
        n: nearby.length,
        vehicle: getShortVehicleGroupLabel(state.booking.vehicle),
        km: radiusKm
      });
    }
  }

  function updateSearchingRadarUI(pendingRide) {
    if (!pendingRide || pendingRide.status !== "pending") {
      if (state.radarInterval) {
        clearInterval(state.radarInterval);
        state.radarInterval = null;
      }
      return;
    }

    function tickRadar() {
      const elapsedSec = Math.max(0, Math.floor((Date.now() - (pendingRide.createdAt || Date.now())) / 1000));
      const mm = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
      const ss = String(elapsedSec % 60).padStart(2, "0");
      if ($("pRadarTimerBadge")) $("pRadarTimerBadge").textContent = mm + ":" + ss;

      const stageEl = $("pRadarStageText");
      if (stageEl) {
        if (elapsedSec < 10) {
          stageEl.textContent = t("radarStage1");
        } else if (elapsedSec < 20) {
          stageEl.textContent = t("radarStage2");
        } else {
          stageEl.textContent = t("radarStage3", { km: getMaxDispatchRadiusKm() });
        }
      }
    }

    tickRadar();
    if (!state.radarInterval) {
      state.radarInterval = setInterval(function () {
        const cur = state.rides.find(function (r) { return isOwnCustomerRide(r) && r.id === pendingRide.id && r.status === "pending"; });
        if (!cur) {
          clearInterval(state.radarInterval);
          state.radarInterval = null;
          return;
        }
        tickRadar();
      }, 1000);
    }
  }

  function renderPassengerView() {
    renderFareEngine();
    renderQuickLocalStopsChips();
    syncPassengerMovingDriverArrow();
    syncApprovedCustomRoadsOnMap(state.map, "passengerCustomRoadLayers");

    // 1-Time Customer Login Gate vs Logged-In Workspace
    const hasSavedProfile = Boolean(
      state.passenger && state.passenger.name && state.passenger.phone && state.passenger.phone.length >= 10
    );
    const showGate = !hasSavedProfile || state.editingPassengerProfile;
    if ($("customerLoginGate") && $("viewPassenger")) {
      $("customerLoginGate").classList.toggle("hidden", !showGate);
      $("viewPassenger").classList.toggle("hidden", showGate);
    }

    if ($("customerHeaderChip")) {
      $("customerHeaderChip").classList.toggle("hidden", showGate);
      if ($("customerHeaderName") && hasSavedProfile) {
        $("customerHeaderName").innerHTML = renderWithIcons("[[user]] " + state.passenger.name);
      }
    }
    if ($("passengerNameInput") && hasSavedProfile) $("passengerNameInput").value = state.passenger.name;
    if ($("passengerPhoneInput") && hasSavedProfile) $("passengerPhoneInput").value = state.passenger.phone;

    const activeRide = state.rides.find(function (r) {
      if (!isOwnCustomerRide(r)) return false;
      if (r.status === "pending" || r.status === "accepted" || r.status === "in_progress") return true;
      if (
        r.status === "cancelled_by_driver" &&
        r.id !== state.dismissedCancelledRideId &&
        Date.now() - (r.cancelledAt || r.createdAt || 0) < 300000
      ) {
        return true;
      }
      return false;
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
        if ($("pRideCapacityPill")) {
          $("pRideCapacityPill").innerHTML = renderWithIcons(formatCapacitySummary(
            activeRide.passengers || 1,
            activeRide.vehicle,
            activeRide.vehicleSeats
          ));
        }
        const isUpcomingSched = Boolean(activeRide.isScheduled && activeRide.status !== "in_progress" && activeRide.status !== "cancelled_by_driver");
        if ($("pRideHeading")) {
          $("pRideHeading").innerHTML = renderWithIcons(isUpcomingSched ? t("upcomingScheduledRideTitle") : t("activeRideTitle"));
        }
        if ($("pScheduledRideBanner")) {
          if (activeRide.isScheduled && activeRide.scheduledLabel) {
            $("pScheduledRideBanner").innerHTML = renderWithIcons(t("scheduledForLabel", { time: activeRide.scheduledLabel }));
            $("pScheduledRideBanner").classList.remove("hidden");
          } else {
            $("pScheduledRideBanner").classList.add("hidden");
          }
        }
        if ($("pRidePickupText")) $("pRidePickupText").textContent = activeRide.pickup.label;
        if ($("pRideLandmarkText")) {
          $("pRideLandmarkText").textContent = activeRide.landmark ? "Landmark: " + activeRide.landmark : "";
        }
        if ($("pRideDropText")) $("pRideDropText").textContent = activeRide.drop.label;
        if ($("pRideVehicleLabel")) {
          $("pRideVehicleLabel").textContent =
            getVehicleDisplayLabel(activeRide.vehicle, activeRide.vehicleSeats) +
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
            if ($("pDriverAvatar")) renderAvatarWithSelfie($("pDriverAvatar"), drv);
            if ($("pDriverName")) $("pDriverName").textContent = drv.name;
            if ($("pDriverVehicle")) {
              $("pDriverVehicle").textContent =
                getVehicleDisplayLabel(drv.vehicleType, drv.seatCapacity) +
                " (" + getDriverSeatCapacity(drv) + " Seats) • " + drv.vehicleNo;
            }
            if ($("pCallDriverBtn")) $("pCallDriverBtn").href = "tel:" + drv.phone;
            updatePassengerLiveEtaBadge(activeRide, drv);
            if (activeRide.status === "accepted" && activeRide.driverArrived) {
              if ($("pDriverLiveEtaBadge")) $("pDriverLiveEtaBadge").innerHTML = renderWithIcons(t("riderArrivedShareOtp"));
              triggerCustomerArrivedSound(activeRide);
            }
            const showCallReq = Boolean(activeRide.status === "accepted" && activeRide.callRequestedAt);
            if ($("pCallRequestBanner")) $("pCallRequestBanner").classList.toggle("hidden", !showCallReq);
            if (showCallReq) triggerCustomerCallRequestAlert(activeRide);
          }
        } else {
          if ($("pCallRequestBanner")) $("pCallRequestBanner").classList.add("hidden");
          if ($("pAssignedDriverBox")) $("pAssignedDriverBox").classList.add("hidden");
          if ($("pWaitingDriverNotice")) $("pWaitingDriverNotice").classList.remove("hidden");
        }

        const isDriverCancelled = activeRide.status === "cancelled_by_driver";
        if ($("pCancelReasonBanner")) {
          if (isDriverCancelled) {
            $("pCancelReasonBanner").textContent = t("driverCancelledMsg", { reason: activeRide.cancelReason || "—" });
            $("pCancelReasonBanner").classList.remove("hidden");
          } else {
            $("pCancelReasonBanner").classList.add("hidden");
          }
        }
        if ($("passengerQuickMsgBox")) {
          const showQmsg = activeRide.status === "accepted" || activeRide.status === "in_progress";
          $("passengerQuickMsgBox").classList.toggle("hidden", !showQmsg);
          if (showQmsg) renderQuickMsgBannerEl($("pLastQuickMsgBanner"), activeRide);
        }
        if ($("pWaitingDriverNotice") && isDriverCancelled) {
          $("pWaitingDriverNotice").classList.add("hidden");
        }
        if ($("pCancelRideBtn")) {
          $("pCancelRideBtn").classList.toggle("hidden", activeRide.status === "in_progress" || isDriverCancelled);
        }
        if ($("pNewRideBtn")) {
          $("pNewRideBtn").classList.toggle("hidden", !isDriverCancelled);
        }
        updateSearchingRadarUI(activeRide.status === "pending" ? activeRide : null);
        // Step 3 Active Ride Focus: collapse booking sheet & Step 2 while keeping live map available
        if ($("bookingBottomSheet")) $("bookingBottomSheet").classList.add("hidden");
        if ($("bookingStep2Panel")) $("bookingStep2Panel").classList.add("hidden");
        if ($("passengerHistoryCard")) $("passengerHistoryCard").classList.add("hidden");
      } else {
        activeCard.classList.add("hidden");
        updateSearchingRadarUI(null);
        if ($("bookingBottomSheet")) $("bookingBottomSheet").classList.remove("hidden");
        const hasValidPickup = Boolean(state.booking.pickup && typeof state.booking.pickup.lat === "number" && typeof state.booking.pickup.lng === "number");
        const hasValidDrop = Boolean(state.booking.drop && typeof state.booking.drop.lat === "number" && typeof state.booking.drop.lng === "number");
        const hasDropText = Boolean($("dropInput") && $("dropInput").value.trim().length > 0);
        const showStep2 = Boolean(state.dropSelected || (hasValidPickup && hasValidDrop && hasDropText));
        if ($("bookingStep2Panel")) $("bookingStep2Panel").classList.toggle("hidden", !showStep2);
        if ($("passengerHistoryCard")) $("passengerHistoryCard").classList.remove("hidden");
      }
    }

    const histEl = $("passengerHistoryList");
    if (histEl) {
      const recent = state.rides.filter(isOwnCustomerRide).slice(0, 6);
      if (!recent.length) {
        histEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noRidesYet")) + "</div>";
      } else {
        histEl.innerHTML = recent
          .map(function (r) {
            return (
              '<div class="list-item">' +
              '<div class="list-item-top">' +
              '<div><div class="list-item-title">' +
              renderWithIcons(formatCapacitySummary(r.passengers || 1, r.vehicle, r.vehicleSeats)) +
              " • ₹" + r.fare.totalFare + "</div>" +
              '<div class="list-item-sub">' + escapeHtml(r.pickup.label) + " → " + escapeHtml(r.drop.label) + " (" + r.distanceKm + " km)</div>" +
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
    if (!state.loggedDriverId) return null;
    return state.drivers.find(function (d) { return d.id === state.loggedDriverId; }) || null;
  }

  function renderDriverView() {
    const authCard = $("driverAuthCard");
    const workspace = $("driverWorkspace");
    const drv = getActiveDriver();

    if (authCard && workspace) {
      const loggedIn = Boolean(drv);
      authCard.classList.toggle("hidden", loggedIn);
      workspace.classList.toggle("hidden", !loggedIn);

      if (!loggedIn) {
        if ($("authTabLogin")) $("authTabLogin").classList.toggle("active", state.driverAuthTab === "login");
        if ($("authTabRegister")) $("authTabRegister").classList.toggle("active", state.driverAuthTab === "register");
        if ($("driverLoginForm")) $("driverLoginForm").classList.toggle("hidden", state.driverAuthTab !== "login");
        if ($("driverRegForm")) $("driverRegForm").classList.toggle("hidden", state.driverAuthTab !== "register");
        stopNewRideAlert(true);
        syncDriverLiveGpsSession();
        return;
      }
    }
    if (!drv) return;

    const drvSeats = getDriverSeatCapacity(drv);
    if ($("dProfileAvatar")) renderAvatarWithSelfie($("dProfileAvatar"), drv);
    if ($("dProfileName")) $("dProfileName").textContent = drv.name;
    if ($("dProfileMeta")) {
      $("dProfileMeta").textContent =
        getVehicleDisplayLabel(drv.vehicleType, drvSeats) + " (" + drvSeats + " Seats) • " + drv.vehicleNo +
        (drv.stand ? " • " + drv.stand : "");
    }

    const isKycApproved = Boolean(drv.approved);
    if ($("driverKycPendingBanner")) {
      $("driverKycPendingBanner").classList.toggle("hidden", isKycApproved);
    }

    const appBadge = $("dApprovalBadge");
    if (appBadge) {
      appBadge.className = "status-pill " + (isKycApproved ? "approved" : (drv.kycStatus === "rejected" ? "rejected" : "pending"));
      appBadge.textContent = isKycApproved ? t("statusApproved") : (drv.kycStatus === "rejected" ? t("statusRejected") : t("statusPendingApproval"));
    }

    const toggleBtn = $("driverOnlineToggleBtn");
    if (toggleBtn) {
      toggleBtn.disabled = !isKycApproved;
      if (!isKycApproved) drv.online = false;
      toggleBtn.textContent = drv.online ? t("goOffline") : t("goOnline");
      toggleBtn.className = "btn btn-sm " + (drv.online ? "btn-emerald" : "btn-charcoal");
    }

    const access = getDriverAccessState(drv);
    if ($("dPassStatusText")) $("dPassStatusText").textContent = access.headline;
    if ($("dPassBadge")) {
      $("dPassBadge").textContent = access.badge;
      $("dPassBadge").style.backgroundColor = access.canAccept ? "#059669" : "#DC2626";
    }

    const todayStats = getDriverTodayStats(drv.id);
    if ($("dTodayEarningsVal")) $("dTodayEarningsVal").textContent = "₹" + todayStats.earnings;
    if ($("dTodayTripsVal")) $("dTodayTripsVal").textContent = String(todayStats.trips);
    if ($("dCompletedCountVal")) $("dCompletedCountVal").textContent = String(drv.completedRides || 0);
    if ($("dWalletVal")) $("dWalletVal").textContent = "₹" + (drv.walletBalance || 0);
    if ($("driverRechargeCard")) {
      const showRecharge = state.activeAppView === "pass" || state.rechargePanelOpen || !access.canAccept;
      $("driverRechargeCard").classList.toggle("hidden", !showRecharge);
    }
    if ($("driverAdminUpiText")) $("driverAdminUpiText").textContent = state.config.adminUpiId || "Set UPI in Admin";
    updateUpiPayLink();

    syncDriverLiveGpsSession();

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
        if ($("dRideCapacityPill")) {
          $("dRideCapacityPill").innerHTML = renderWithIcons(formatCapacitySummary(
            activeRide.passengers || 1,
            activeRide.vehicle,
            activeRide.vehicleSeats
          ));
        }
        const isDrvUpcomingSched = Boolean(activeRide.isScheduled && activeRide.status === "accepted" && !activeRide.driverArrived);
        if ($("dRideHeading")) {
          $("dRideHeading").innerHTML = renderWithIcons(isDrvUpcomingSched ? t("upcomingScheduledRideTitle") : t("driverCurrentRideTitle"));
        }
        if ($("dScheduledRideBanner")) {
          if (activeRide.isScheduled && activeRide.scheduledLabel) {
            $("dScheduledRideBanner").innerHTML = renderWithIcons(t("scheduledForLabel", { time: activeRide.scheduledLabel }));
            $("dScheduledRideBanner").classList.remove("hidden");
          } else {
            $("dScheduledRideBanner").classList.add("hidden");
          }
        }
        if ($("dRidePickup")) $("dRidePickup").textContent = activeRide.pickup.label;
        if ($("dRideLandmark")) {
          $("dRideLandmark").textContent = activeRide.landmark ? "Landmark: " + activeRide.landmark : "";
        }
        if ($("dRideDrop")) $("dRideDrop").textContent = activeRide.drop.label;
        if ($("dRidePassengerName")) {
          $("dRidePassengerName").textContent = activeRide.passengerName;
        }
        if ($("dRideFareMeta")) {
          $("dRideFareMeta").textContent =
            activeRide.distanceKm + " km • Total ₹" + activeRide.fare.totalFare +
            " (Ride ₹" + activeRide.fare.rideFare + " + Pickup ₹" + activeRide.fare.pickupCharge + ")" +
            " • " + activeRide.paymentMethod.toUpperCase();
        }
        // Customer phone hidden from Rider
        if ($("dNavPickupBtn")) {
          $("dNavPickupBtn").href =
            "https://www.google.com/maps/dir/?api=1&destination=" + activeRide.pickup.lat + "," + activeRide.pickup.lng;
        }
        if ($("dNavDropBtn")) {
          $("dNavDropBtn").href =
            "https://www.google.com/maps/dir/?api=1&destination=" + activeRide.drop.lat + "," + activeRide.drop.lng;
        }
        const canTapArrived = Boolean(activeRide.status === "accepted" && !activeRide.driverArrived);
        const gateOtpForSched = Boolean(activeRide.isScheduled && activeRide.status === "accepted" && !activeRide.driverArrived);
        if ($("dRequestCallBox")) $("dRequestCallBox").classList.toggle("hidden", activeRide.status !== "accepted");
        if ($("dArrivedAtPickupBox")) $("dArrivedAtPickupBox").classList.toggle("hidden", !canTapArrived);
        if ($("dOtpVerifyBox")) $("dOtpVerifyBox").classList.toggle("hidden", activeRide.status !== "accepted" || gateOtpForSched);
        if ($("dCancelRideWrap")) $("dCancelRideWrap").classList.toggle("hidden", activeRide.status !== "accepted");
        if ($("dCompleteRideBox")) $("dCompleteRideBox").classList.toggle("hidden", activeRide.status !== "in_progress");
        renderQuickMsgBannerEl($("dLastQuickMsgBanner"), activeRide);

        renderDriverLiveNavigation(activeRide, drv);
      } else {
        activeCard.classList.add("hidden");
        destroyDriverNavMap();
      }
    }

    const radiusKm = getMaxDispatchRadiusKm();
    if ($("driverDispatchRadiusHint")) {
      $("driverDispatchRadiusHint").textContent = t("dispatchRadiusHint", {
        vehicle: getShortVehicleGroupLabel(drv.vehicleType),
        seats: drvSeats,
        km: radiusKm
      });
    }

    const nearbyRequests = getFilteredNearbyRequestsForDriver(drv);
    if ($("incomingCountBadge")) $("incomingCountBadge").textContent = String(nearbyRequests.length);
    checkIncomingRideAlerts(drv, activeRide, nearbyRequests);

    const reqList = $("driverRequestsList");
    if (reqList) {
      if (!drv.online) {
        reqList.innerHTML = '<div class="empty-state">' + escapeHtml(t("goOnlineToSee")) + "</div>";
      } else if (!nearbyRequests.length) {
        const dLat = typeof drv.lat === "number" ? drv.lat : DEFAULT_CENTER.lat;
        const dLng = typeof drv.lng === "number" ? drv.lng : DEFAULT_CENTER.lng;
        const drvSeats = getDriverSeatCapacity(drv);
        const unmatchedPending = state.rides.filter(function (r) {
          return r.status === "pending" && !state.skippedRideIds[drv.id + "::" + r.id];
        });
        let debugHtml = "";
        if (unmatchedPending.length > 0) {
          const vehMatched = unmatchedPending.filter(function (r) {
            return rideVehicleToDriverCategory(r.vehicle) === drv.vehicleType && drvSeats >= (Number(r.passengers) || 1);
          });
          const pool = vehMatched.length > 0 ? vehMatched : unmatchedPending;
          let minDist = Infinity;
          pool.forEach(function (r) {
            if (r.pickup && typeof r.pickup.lat === "number" && typeof r.pickup.lng === "number") {
              const dk = haversineKm(dLat, dLng, r.pickup.lat, r.pickup.lng);
              if (dk < minDist) minDist = dk;
            }
          });
          const kmText = isFinite(minDist) ? (Math.round(minDist * 10) / 10).toFixed(1) : "--";
          const count = pool.length;
          const noteKey = vehMatched.length > 0
            ? (count === 1 ? "pendingDebugDistNote" : "pendingDebugDistNotePlural")
            : (count === 1 ? "pendingDebugVehNote" : "pendingDebugVehNotePlural");
          debugHtml =
            '<div class="helper-text mt-4">' +
            escapeHtml(t(noteKey, { n: count, km: kmText })) +
            "</div>";
        }
        reqList.innerHTML =
          '<div class="empty-state">' +
          escapeHtml(t("noRequestsOnline", { km: radiusKm })) +
          debugHtml +
          "</div>";
      } else {
        reqList.innerHTML = nearbyRequests
          .map(function (entry) {
            const r = entry.ride;
            const totalWithActualPickup =
              r.fare.rideFare + entry.pickupCharge + (r.fare.nightCharge || 0);
            const schedBadgeHtml = (r.isScheduled && r.scheduledLabel)
              ? '<div class="sched-ride-badge">' + renderWithIcons(t("scheduledForLabel", { time: r.scheduledLabel })) + "</div>"
              : "";
            return (
              '<div class="list-item">' +
              schedBadgeHtml +
              '<div class="list-item-top">' +
              '<div><div class="list-item-title">₹' + totalWithActualPickup + " (" + r.distanceKm + " km) • " + r.paymentMethod.toUpperCase() + "</div>" +
              '<div class="capacity-summary-pill">' +
              renderWithIcons(formatCapacitySummary(r.passengers || 1, r.vehicle, r.vehicleSeats)) +
              "</div>" +
              '<div class="distance-badge">' +
              renderWithIcons(t("distancePickupBadge", { km: entry.distKm.toFixed(1), charge: entry.pickupCharge })) +
              (entry.expanded ? " • 2x" : "") +
              "</div>" +
              '<div class="list-item-sub mt-4"><strong>Pickup:</strong> ' + escapeHtml(r.pickup.label) + "</div>" +
              (r.landmark ? '<div class="route-landmark">Landmark: ' + escapeHtml(r.landmark) + "</div>" : "") +
              '<div class="list-item-sub"><strong>Drop:</strong> ' + escapeHtml(r.drop.label) + "</div>" +
              '<div class="list-item-sub">Ride ₹' + r.fare.rideFare + " + Pickup ₹" + entry.pickupCharge +
              (r.fare.nightCharge ? " + Night ₹" + r.fare.nightCharge : "") + "</div></div>" +
              "</div>" +
              '<div class="list-item-actions">' +
              '<button type="button" class="btn btn-emerald btn-sm" data-action="accept-ride" data-id="' +
              escapeHtml(r.id) + '">' + escapeHtml(t("acceptRideBtn")) + "</button>" +
              '<button type="button" class="btn btn-outline-danger btn-sm" data-action="reject-ride" data-id="' +
              escapeHtml(r.id) + '">' + escapeHtml(t("rejectSkipBtn")) + "</button>" +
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
    const rawUpi = (state.config.adminUpiId || "").trim();
    if (!rawUpi) { link.href = "#"; return; }
    const upi = encodeURIComponent(rawUpi);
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

    if ($("adminDefaultPwReminder")) {
      const usingDefaultPw = !state.config.adminPasswordHash && (!state.config.adminPin || state.config.adminPin === "1234");
      $("adminDefaultPwReminder").classList.toggle("hidden", !usingDefaultPw);
    }
    if ($("adminKpiRides")) $("adminKpiRides").textContent = String(state.rides.length);
    if ($("adminKpiActive")) $("adminKpiActive").textContent = String(activeCount);
    if ($("adminKpiDrivers")) $("adminKpiDrivers").textContent = String(state.drivers.length);
    if ($("adminKpiUtr")) $("adminKpiUtr").textContent = String(pendingUtr);

    document.querySelectorAll(".sub-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.adminTab === state.adminTab);
    });
    document.querySelectorAll(".bottom-nav-btn[data-admin-nav]").forEach(function (btn) {
      const navKey = btn.dataset.adminNav;
      const isActive =
        state.activeAppView === "settings"
          ? navKey === "settings"
          : navKey === state.adminTab || (navKey === "drivers" && (state.adminTab === "recharges" || state.adminTab === "stops"));
      btn.classList.toggle("active", isActive);
    });

    const panes = {
      rides: "adminPaneRides",
      drivers: "adminPaneDrivers",
      recharges: "adminPaneRecharges",
      stops: "adminPaneStops",
      fares: "adminPaneFares"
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
              '<div class="capacity-summary-pill">' +
              renderWithIcons(formatCapacitySummary(r.passengers || 1, r.vehicle, r.vehicleSeats)) +
              "</div>" +
              '<div class="list-item-sub mt-4">' + r.distanceKm + " km • OTP: <strong>" + escapeHtml(r.otp) + "</strong> • " + r.paymentMethod.toUpperCase() + "</div>" +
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
          const dSeats = getDriverSeatCapacity(d);
          const statusCls = d.approved ? "approved" : (d.kycStatus === "rejected" ? "rejected" : "pending");
          const statusTxt = d.approved ? t("statusApproved") : (d.kycStatus === "rejected" ? t("statusRejected") : t("statusPendingApproval"));
          const thumbsHtml =
            (d.selfieDataUrl || d.idPhotoDataUrl)
              ? '<div class="admin-kyc-thumbs">' +
                (d.selfieDataUrl
                  ? '<button type="button" class="admin-kyc-thumb-btn" data-action="zoom-kyc" data-id="' + escapeHtml(d.id) + '" data-kind="selfie"><img class="admin-kyc-thumb" src="' + d.selfieDataUrl + '" alt="Selfie" /><span>' + escapeHtml(t("viewSelfieBtn")) + "</span></button>"
                  : "") +
                (d.idPhotoDataUrl
                  ? '<button type="button" class="admin-kyc-thumb-btn" data-action="zoom-kyc" data-id="' + escapeHtml(d.id) + '" data-kind="id"><img class="admin-kyc-thumb" src="' + d.idPhotoDataUrl + '" alt="ID" /><span>' + escapeHtml(t("viewIdBtn")) + "</span></button>"
                  : "") +
                "</div>"
              : "";
          return (
            '<div class="list-item">' +
            '<div class="list-item-top">' +
            '<div><div class="list-item-title">' + escapeHtml(d.name) + " (" + escapeHtml(d.vehicleNo) + ")</div>" +
            '<div class="list-item-sub">' + escapeHtml(getVehicleDisplayLabel(d.vehicleType, dSeats)) + " • <strong>" + dSeats + " Seats</strong> • " + escapeHtml(d.phone) + "</div>" +
            '<div class="list-item-sub">' + (d.stand ? "Stand: <strong>" + escapeHtml(d.stand) + "</strong> • " : "") + (d.idNumber ? "ID/DL: <strong>" + escapeHtml(d.idNumber) + "</strong>" : "ID: —") + "</div>" +
            '<div class="list-item-sub">' + escapeHtml(access.headline) + " • Earnings: ₹" + (d.earnings || 0) + " • Wallet: ₹" + (d.walletBalance || 0) + "</div>" +
            thumbsHtml + "</div>" +
            '<span class="status-pill ' + statusCls + '">' + escapeHtml(statusTxt) + "</span>" +
            "</div>" +
            '<div class="list-item-actions">' +
            (!d.approved
              ? '<button type="button" class="btn btn-emerald btn-xs" data-action="approve-driver" data-id="' + escapeHtml(d.id) + '">' + escapeHtml(t("approveKycBtn")) + "</button>"
              : '<button type="button" class="btn btn-outline-danger btn-xs" data-action="suspend-driver" data-id="' + escapeHtml(d.id) + '">' + escapeHtml(t("rejectSuspendBtn")) + "</button>") +
            '<button type="button" class="btn btn-outline btn-xs" data-action="grant-day-pass" data-id="' + escapeHtml(d.id) + '">+1 Day Pass</button>' +
            '<button type="button" class="btn btn-charcoal btn-xs" data-action="reset-driver-pw" data-id="' + escapeHtml(d.id) + '">' + renderWithIcons(t("adminResetPwBtn")) + "</button>" +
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

    const pendingStops = state.localStops.filter(function (st) { return st && st.status === "pending"; });
    const approvedStops = state.localStops.filter(isApprovedLocalStop);
    const pendingRoads = (state.customRoads || []).filter(function (rd) { return rd && rd.status === "pending"; });
    const approvedRoads = (state.customRoads || []).filter(function (rd) { return rd && rd.status === "approved"; });

    if (state.adminMap) {
      syncApprovedCustomRoadsOnMap(state.adminMap, "adminCustomRoadLayers");
    }

    const totalPendingCommunity = pendingStops.length + pendingRoads.length;
    if ($("adminPendingCommunityBadge")) {
      $("adminPendingCommunityBadge").textContent = String(totalPendingCommunity);
    }
    const pendingCommEl = $("adminPendingCommunityList");
    if (pendingCommEl) {
      if (!totalPendingCommunity) {
        pendingCommEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noPendingCommunity")) + "</div>";
      } else {
        const stopCards = pendingStops.map(function (st) {
          return (
            '<div class="list-item">' +
            '<div class="list-item-top">' +
            '<div><div class="list-item-title">' + UI_ICONS.pin + " " + escapeHtml(st.name) + " (" + escapeHtml(st.category || st.tag || "Place") + ")</div>" +
            ((st.area || st.subtitle) ? '<div class="list-item-sub"><strong>' + escapeHtml(st.area || st.subtitle) + "</strong></div>" : "") +
            '<div class="list-item-sub">' + Number(st.lat).toFixed(5) + ", " + Number(st.lng).toFixed(5) +
            (st.submittedBy ? " • By: " + escapeHtml(st.submittedBy) : "") + "</div></div>" +
            '<span class="status-pill pending">Pending</span>' +
            "</div>" +
            '<div class="list-item-actions mt-8">' +
            '<button type="button" class="btn btn-outline btn-xs" data-action="preview-stop" data-id="' + escapeHtml(st.id) + '">' + escapeHtml(t("previewOnMapBtn")) + "</button>" +
            '<button type="button" class="btn btn-emerald btn-xs" data-action="approve-stop" data-id="' + escapeHtml(st.id) + '">' + escapeHtml(t("approveBtn")) + "</button>" +
            '<button type="button" class="btn btn-outline-danger btn-xs" data-action="delete-stop" data-id="' + escapeHtml(st.id) + '">' + escapeHtml(t("deleteBtn")) + "</button>" +
            "</div></div>"
          );
        });
        const roadCards = pendingRoads.map(function (rd) {
          const pts = normalizeRoadCoords(rd.coords);
          return (
            '<div class="list-item">' +
            '<div class="list-item-top">' +
            '<div><div class="list-item-title">' + UI_ICONS.road + " " + escapeHtml(rd.name || "Village Road") + " (" + pts.length + " GPS pts)</div>" +
            '<div class="list-item-sub">' + (rd.submittedBy ? "By: " + escapeHtml(rd.submittedBy) : "Community Rider") + "</div></div>" +
            '<span class="status-pill pending">Pending</span>' +
            "</div>" +
            '<div class="list-item-actions mt-8">' +
            '<button type="button" class="btn btn-outline btn-xs" data-action="preview-road" data-id="' + escapeHtml(rd.id) + '">' + escapeHtml(t("previewOnMapBtn")) + "</button>" +
            '<button type="button" class="btn btn-emerald btn-xs" data-action="approve-road" data-id="' + escapeHtml(rd.id) + '">' + escapeHtml(t("approveBtn")) + "</button>" +
            '<button type="button" class="btn btn-outline-danger btn-xs" data-action="delete-road" data-id="' + escapeHtml(rd.id) + '">' + escapeHtml(t("deleteBtn")) + "</button>" +
            "</div></div>"
          );
        });
        pendingCommEl.innerHTML = stopCards.concat(roadCards).join("");
      }
    }

    if ($("adminStopsCountBadge")) $("adminStopsCountBadge").textContent = String(approvedStops.length + totalPendingCommunity);
    const stopsEl = $("adminLocalStopsList");
    if (stopsEl) {
      if (!approvedStops.length) {
        stopsEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noStopsYet")) + "</div>";
      } else {
        stopsEl.innerHTML = approvedStops
          .map(function (st) {
            return (
              '<div class="list-item">' +
              '<div class="list-item-top">' +
              '<div><div class="list-item-title">' + UI_ICONS.pin + " " + escapeHtml(st.name) + "</div>" +
              ((st.area || st.subtitle) ? '<div class="list-item-sub"><strong>' + escapeHtml(st.area || st.subtitle) + "</strong></div>" : "") +
              '<div class="list-item-sub">' + (st.tag ? escapeHtml(st.tag) + " • " : "") +
              Number(st.lat).toFixed(5) + ", " + Number(st.lng).toFixed(5) + "</div></div>" +
              '<button type="button" class="btn btn-outline-danger btn-xs" data-action="delete-stop" data-id="' + escapeHtml(st.id) + '">' + escapeHtml(t("deleteBtn")) + "</button>" +
              "</div></div>"
            );
          })
          .join("");
      }
    }

    const roadsEl = $("adminApprovedRoadsList");
    if (roadsEl) {
      if (!approvedRoads.length) {
        roadsEl.innerHTML = '<div class="empty-state">' + escapeHtml(t("noApprovedRoads")) + "</div>";
      } else {
        roadsEl.innerHTML = approvedRoads
          .map(function (rd) {
            const pts = normalizeRoadCoords(rd.coords);
            return (
              '<div class="list-item">' +
              '<div class="list-item-top">' +
              '<div><div class="list-item-title">' + UI_ICONS.road + " " + escapeHtml(rd.name || "Village Road") + "</div>" +
              '<div class="list-item-sub">' + pts.length + " GPS points" + (rd.submittedBy ? " • By: " + escapeHtml(rd.submittedBy) : "") + "</div></div>" +
              '<div class="inline-actions">' +
              '<button type="button" class="btn btn-outline btn-xs" data-action="preview-road" data-id="' + escapeHtml(rd.id) + '">' + escapeHtml(t("previewOnMapBtn")) + "</button>" +
              '<button type="button" class="btn btn-outline-danger btn-xs" data-action="delete-road" data-id="' + escapeHtml(rd.id) + '">' + escapeHtml(t("deleteBtn")) + "</button>" +
              "</div></div></div>"
            );
          })
          .join("");
      }
    }

    populateAdminFareForm();
  }

  function populateAdminFareForm() {
    if ($("cfgGoogleMapsKey") && document.activeElement !== $("cfgGoogleMapsKey")) {
      $("cfgGoogleMapsKey").value = state.config.googleMapsApiKey || "";
    }
    const fareForm = $("adminFareForm");
    if (!fareForm || !$("cfgTotoResBase")) return;
    if (
      state.adminFareFormDirty ||
      (document.activeElement && fareForm.contains(document.activeElement))
    ) {
      return;
    }
    const f = state.config.fares;
    const c6 = f.car_6 || { base: 120, baseKm: 4, perKm: 18 };
    if ($("cfgDispatchRadiusKm")) $("cfgDispatchRadiusKm").value = state.config.dispatchRadiusKm || 3;
    if ($("cfgDispatchAutoExpand")) $("cfgDispatchAutoExpand").value = String(Boolean(state.config.dispatchAutoExpand));
    if ($("cfgTotoResBaseKm")) $("cfgTotoResBaseKm").value = f.toto_reserve.baseKm;
    $("cfgTotoResBase").value = f.toto_reserve.base;
    if ($("cfgTotoResMidKm")) $("cfgTotoResMidKm").value = f.toto_reserve.midKm;
    $("cfgTotoResMid").value = f.toto_reserve.mid;
    $("cfgTotoResPerKm").value = f.toto_reserve.perKm;

    if ($("cfgTotoShBaseKm")) $("cfgTotoShBaseKm").value = f.toto_shared.baseKm;
    $("cfgTotoShBase").value = f.toto_shared.base;
    if ($("cfgTotoShMidKm")) $("cfgTotoShMidKm").value = f.toto_shared.midKm;
    $("cfgTotoShMid").value = f.toto_shared.mid;
    $("cfgTotoShPerKm").value = f.toto_shared.perKm;

    if ($("cfgBikeBaseKm")) $("cfgBikeBaseKm").value = f.bike.baseKm;
    $("cfgBikeBase").value = f.bike.base;
    $("cfgBikePerKm").value = f.bike.perKm;

    if ($("cfgAutoBaseKm")) $("cfgAutoBaseKm").value = f.auto.baseKm;
    $("cfgAutoBase").value = f.auto.base;
    $("cfgAutoPerKm").value = f.auto.perKm;

    if ($("cfgCarBaseKm")) $("cfgCarBaseKm").value = f.car.baseKm;
    $("cfgCarBase").value = f.car.base;
    $("cfgCarPerKm").value = f.car.perKm;

    if ($("cfgCar6BaseKm")) $("cfgCar6BaseKm").value = c6.baseKm;
    if ($("cfgCar6Base")) $("cfgCar6Base").value = c6.base;
    if ($("cfgCar6PerKm")) $("cfgCar6PerKm").value = c6.perKm;
    $("cfgPickupFreeKm").value = state.config.pickupFreeKm;
    $("cfgPickupPerKm").value = state.config.pickupPerKm;
    $("cfgNightEnabled").value = String(Boolean(state.config.nightChargeEnabled));
    $("cfgNightAmount").value = state.config.nightChargeAmount;
    $("cfgBillingMode").value = state.config.billingMode;
    $("cfgWalletPerRide").value = state.config.walletPerRideFee;
    $("cfgDailyPass").value = state.config.dailyPassPrice;
    $("cfgWeeklyPass").value = state.config.weeklyPassPrice;
    $("cfgAdminUpi").value = state.config.adminUpiId;
    if ($("cfgSupportContact")) $("cfgSupportContact").value = state.config.supportContact || "";
    $("cfgAdminPin").value = "";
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

    function drawRoundedRectPath(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.lineTo(x + w - r, y);
      c.quadraticCurveTo(x + w, y, x + w, y + r);
      c.lineTo(x + w, y + h - r);
      c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      c.lineTo(x + r, y + h);
      c.quadraticCurveTo(x, y + h, x, y + h - r);
      c.lineTo(x, y + r);
      c.quadraticCurveTo(x, y, x + r, y);
      c.closePath();
    }

    // Top Header Band with Branded Green ZT Rounded-Square Logo
    ctx.fillStyle = "#059669";
    ctx.fillRect(25, 25, W - 50, 155);

    // Rounded White-Bordered Emerald ZT Logo Box beside ZipToto Header
    drawRoundedRectPath(ctx, 215, 52, 86, 86, 18);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    drawRoundedRectPath(ctx, 221, 58, 74, 74, 14);
    ctx.fillStyle = "#059669";
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.font = '700 36px Inter, Arial, sans-serif';
    ctx.fillText("ZT", 258, 108);

    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "left";
    ctx.font = '700 66px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
    ctx.fillText("ZipToto", 322, 112);

    ctx.textAlign = "center";
    ctx.font = '600 24px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
    ctx.fillStyle = "#ECFDF5";
    ctx.fillText(t("brandSubtitle"), W / 2, 162);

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
        // High error-correction ("H" = 30%) so centered ZT badge scans 100% reliably
        const qr = window.qrcode(0, "H");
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

        // Centered Crisp Green ZT Badge over QR Code with Clean White Border
        const badgeSize = 96;
        const bx = qrX + (qrBoxSize - badgeSize) / 2;
        const by = qrY + (qrBoxSize - badgeSize) / 2;
        drawRoundedRectPath(ctx, bx - 10, by - 10, badgeSize + 20, badgeSize + 20, 22);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        drawRoundedRectPath(ctx, bx, by, badgeSize, badgeSize, 18);
        ctx.fillStyle = "#059669";
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.font = '700 44px Inter, Arial, sans-serif';
        ctx.fillText("ZT", bx + badgeSize / 2, by + 63);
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

  // ===================== 13B. DUAL PWA INSTALL BANNER CONTROLLER =====================
  let deferredInstallPrompt = null;

  function isRunningStandalone() {
    return (
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true
    );
  }

  function initPwaInstallBanner() {
    const banner = $("pwaInstallBanner");
    if (!banner) return;
    if (isRunningStandalone() || sessionStorage.getItem("ziptoto_install_dismissed") === "1") {
      banner.classList.add("hidden");
      return;
    }

    // Show automatically on first open when not in standalone mode
    banner.classList.remove("hidden");

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (sessionStorage.getItem("ziptoto_install_dismissed") !== "1") {
        banner.classList.remove("hidden");
      }
    });

    window.addEventListener("appinstalled", function () {
      deferredInstallPrompt = null;
      banner.classList.add("hidden");
      showToast(t("toastAppInstalled"));
    });

    if ($("pwaInstallNowBtn")) {
      $("pwaInstallNowBtn").addEventListener("click", async function () {
        if (deferredInstallPrompt) {
          try {
            deferredInstallPrompt.prompt();
            const choice = await deferredInstallPrompt.userChoice;
            deferredInstallPrompt = null;
            if (choice && choice.outcome === "accepted") {
              banner.classList.add("hidden");
            }
          } catch (_) {}
        } else {
          if ($("pwaInstallGuideText")) $("pwaInstallGuideText").classList.remove("hidden");
          showToast(t("installManualGuide"));
        }
      });
    }

    if ($("pwaInstallDismissBtn")) {
      $("pwaInstallDismissBtn").addEventListener("click", function () {
        sessionStorage.setItem("ziptoto_install_dismissed", "1");
        banner.classList.add("hidden");
      });
    }
  }

  // ===================== 14. ACTION HANDLERS & ROLE-SAFE EVENT BINDING =====================
  function sendQuickMessage(byRole, i18nKey) {
    const activeRide =
      byRole === "driver"
        ? state.rides.find(function (r) {
            const drv = getActiveDriver();
            return drv && r.driverId === drv.id && (r.status === "accepted" || r.status === "in_progress");
          })
        : state.rides.find(function (r) {
            return isOwnCustomerRide(r) && (r.status === "accepted" || r.status === "in_progress");
          });
    if (!activeRide) return;
    activeRide.lastQuickMsg = t(i18nKey);
    activeRide.lastQuickMsgBy = byRole;
    activeRide.lastQuickMsgAt = Date.now();
    persistAllLocal();
    syncDocToCloud("ziptoto_rides", activeRide.id, activeRide);
    renderCurrentRole();
    showToast(t("toastQuickMsgSent"));
  }

  function handleDriverCancelActiveRide(reasonKey) {
    const drv = getActiveDriver();
    if (!drv) return;
    const ride = state.rides.find(function (r) {
      return r.driverId === drv.id && r.status === "accepted";
    });
    if (!ride) return;
    const reasonText = t(reasonKey);
    ride.status = "cancelled_by_driver";
    ride.cancelReason = reasonText;
    ride.cancelledAt = Date.now();
    destroyDriverNavMap();
    if ($("dCancelReasonBox")) $("dCancelReasonBox").classList.add("hidden");
    persistAllLocal();
    syncDocToCloud("ziptoto_rides", ride.id, ride);
    renderCurrentRole();
    showToast(t("toastCancelledByDriver", { reason: reasonText }));
  }

  function handleDriverRejectSkipRide(rideId) {
    const drv = getActiveDriver();
    if (!drv) return;
    stopNewRideAlert(true);
    state.skippedRideIds[drv.id + "::" + rideId] = true;
    saveJSON(STORAGE_KEYS.SKIPPED_RIDES, state.skippedRideIds);
    renderDriverView();
    showToast(t("toastRideSkipped"));
  }

  function handleBookRide() {
    const baseName = (state.passenger.name || ($("passengerNameInput") && $("passengerNameInput").value) || "").trim();
    const basePhone = (state.passenger.phone || ($("passengerPhoneInput") && $("passengerPhoneInput").value) || "").trim();
    const isOther = state.bookingFor === "other";
    const otherName = ($("otherRiderNameInput") && $("otherRiderNameInput").value || "").trim();
    const otherPhone = ($("otherRiderPhoneInput") && $("otherRiderPhoneInput").value || "").trim();
    const pName = (isOther && otherName) ? otherName : baseName;
    const pPhone = (isOther && otherPhone.length >= 10) ? otherPhone : basePhone;
    const landmark = ($("landmarkInput").value || "").trim();
    const pickupText = ($("pickupInput").value || "").trim();
    const dropText = ($("dropInput").value || "").trim();

    if (!pName || pPhone.length < 10 || !pickupText || !dropText) {
      showToast(t("toastFillFields"));
      return;
    }

    const pax = state.booking.passengers || 1;
    if (!isVehicleEligibleForPax(state.booking.vehicle, pax)) {
      setPassengerCount(pax);
    }

    if (!isOther) {
      state.passenger.name = pName;
      state.passenger.phone = pPhone;
    }
    state.editingPassengerProfile = false;
    state.booking.pickup.label = pickupText;
    state.booking.drop.label = dropText;

    let isScheduled = Boolean(state.booking.isScheduled);
    let scheduledAt = null;
    let scheduledLabel = "";
    if (isScheduled) {
      const schedInfo = getScheduledDateTimeInfo();
      const nowMs = Date.now();
      if (!schedInfo || schedInfo.timestamp < nowMs + 5 * 60 * 1000 || schedInfo.timestamp > nowMs + 8 * 86400000) {
        showToast(t("toastScheduleFutureTime"));
        return;
      }
      scheduledAt = schedInfo.timestamp;
      scheduledLabel = schedInfo.label;
    }

    const vehicleSeats = getVehicleSeatsForBooking(state.booking.vehicle, pax);
    const fare = computeFullFareBreakdown(
      state.booking.vehicle,
      state.booking.distanceKm,
      state.booking.seats,
      state.booking.emptyPickupKm,
      pax
    );

    const ride = {
      id: generateId("ride"),
      customerDeviceId: state.customerDeviceId,
      passengerName: pName,
      passengerPhone: pPhone,
      pickup: Object.assign({}, state.booking.pickup),
      drop: Object.assign({}, state.booking.drop),
      landmark: landmark,
      distanceKm: state.booking.distanceKm,
      etaMin: state.booking.etaMin,
      emptyPickupKm: state.booking.emptyPickupKm,
      vehicle: state.booking.vehicle,
      passengers: pax,
      seats: state.booking.vehicle === "toto_shared" ? Math.min(4, pax) : 1,
      vehicleSeats: vehicleSeats,
      paymentMethod: state.booking.paymentMethod,
      fare: fare,
      otp: generateOtp(),
      status: "pending",
      driverId: null,
      isScheduled: isScheduled,
      scheduledAt: scheduledAt,
      scheduledLabel: scheduledLabel,
      driverArrived: false,
      createdAt: Date.now()
    };

    state.rides.unshift(ride);
    state.booking.isScheduled = false;
    syncScheduleSelectorUI();
    persistAllLocal();
    syncDocToCloud("ziptoto_rides", ride.id, ride);
    renderCurrentRole();
    showToast(
      isScheduled
        ? t("toastScheduledRideBooked", { time: scheduledLabel, otp: ride.otp })
        : t("toastRideBooked", { otp: ride.otp })
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleWhatsappSos() {
    const activeRide = state.rides.find(function (r) {
      return isOwnCustomerRide(r) && (r.status === "pending" || r.status === "accepted" || r.status === "in_progress");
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
        drv ? "Rider: " + drv.name + " (" + drv.vehicleNo + ", Ph: " + drv.phone + ")" : ""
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

  async function handleDriverAcceptRide(rideId) {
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
    if (!ride) {
      stopNewRideAlert(true);
      showToast(t("toastRideAlreadyTaken"));
      renderCurrentRole();
      return;
    }

    stopNewRideAlert(true);
    const acceptedAt = Date.now();
    let actualEmptyKm = ride.emptyPickupKm || 0;
    let updatedFare = ride.fare;

    if (typeof drv.lat === "number" && typeof drv.lng === "number") {
      actualEmptyKm = Math.round(haversineKm(drv.lat, drv.lng, ride.pickup.lat, ride.pickup.lng) * 10) / 10;
      updatedFare = computeFullFareBreakdown(
        ride.vehicle,
        ride.distanceKm,
        ride.seats,
        actualEmptyKm,
        ride.passengers || 1
      );
    }

    // Use Firestore Transaction to prevent double-booking when cloud sync is connected
    if (state.firebase.connected && state.firebase.db) {
      const rideRef = state.firebase.db.collection("ziptoto_rides").doc(String(ride.id));
      try {
        await state.firebase.db.runTransaction(async function (tx) {
          const snap = await tx.get(rideRef);
          if (!snap.exists || snap.data().status !== "pending") {
            throw new Error("ALREADY_TAKEN");
          }
          tx.update(rideRef, {
            status: "accepted",
            driverId: drv.id,
            driverName: drv.name,
            driverPhone: drv.phone,
            vehicleNo: drv.vehicleNo,
            acceptedAt: acceptedAt,
            emptyPickupKm: actualEmptyKm,
            fare: updatedFare
          });
        });
        clearFirebaseError();
      } catch (err) {
        if (err && err.message === "ALREADY_TAKEN") {
          showToast(t("toastRideAlreadyTaken"));
          renderCurrentRole();
          return;
        }
        handleFirebaseError(err);
        return;
      }
    }

    ride.status = "accepted";
    ride.driverId = drv.id;
    ride.driverName = drv.name;
    ride.driverPhone = drv.phone;
    ride.vehicleNo = drv.vehicleNo;
    ride.acceptedAt = acceptedAt;
    ride.emptyPickupKm = actualEmptyKm;
    ride.fare = updatedFare;

    persistAllLocal();
    if (!state.firebase.connected) {
      syncDocToCloud("ziptoto_rides", ride.id, ride);
    }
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
    state.driverNav.lastRouteFetchAt = 0;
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
    bindPasswordEyeToggles();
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

  function renderRateCardModal() {
    const body = $("rateCardBody");
    if (!body) return;
    const f = state.config.fares;
    const rows = [
      {
        title: t("vBike") + " (1 Pax)",
        detail: t("rateBaseUpTo", { base: f.bike.base, km: f.bike.baseKm }) + " • " + t("rateThenPerKm", { per: f.bike.perKm }),
        price: "₹" + f.bike.base + "+"
      },
      {
        title: t("vTotoShared") + " (2-4 Pax / " + t("min2PaxNote") + ")",
        detail: t("rateMidDetail", { base: f.toto_shared.base, km1: f.toto_shared.baseKm, mid: f.toto_shared.mid, km2: f.toto_shared.midKm, per: f.toto_shared.perKm }),
        price: "₹" + f.toto_shared.base + "/pax"
      },
      {
        title: t("vTotoReserve") + " (1-5 Pax)",
        detail: t("rateMidDetail", { base: f.toto_reserve.base, km1: f.toto_reserve.baseKm, mid: f.toto_reserve.mid, km2: f.toto_reserve.midKm, per: f.toto_reserve.perKm }),
        price: "₹" + f.toto_reserve.base + "+"
      },
      {
        title: t("vAuto") + " (1-3 Pax)",
        detail: t("rateBaseUpTo", { base: f.auto.base, km: f.auto.baseKm }) + " • " + t("rateThenPerKm", { per: f.auto.perKm }),
        price: "₹" + f.auto.base + "+"
      },
      {
        title: t("vCar") + " (4-Seater)",
        detail: t("rateBaseUpTo", { base: f.car.base, km: f.car.baseKm }) + " • " + t("rateThenPerKm", { per: f.car.perKm }),
        price: "₹" + f.car.base + "+"
      },
      {
        title: t("vCar6") + " (6-Seater SUV)",
        detail: t("rateBaseUpTo", { base: f.car_6.base, km: f.car_6.baseKm }) + " • " + t("rateThenPerKm", { per: f.car_6.perKm }),
        price: "₹" + f.car_6.base + "+"
      }
    ];
    const extrasHtml =
      '<div class="rate-card-extras">' +
      '<div>' + escapeHtml(t("ratePickupExtra", { free: state.config.pickupFreeKm, per: state.config.pickupPerKm })) + '</div>' +
      '<div>' + escapeHtml(t("rateNightExtra", { amt: state.config.nightChargeAmount, status: state.config.nightChargeEnabled ? t("rateNightOn") : t("rateNightOff") })) + '</div>' +
      '</div>';

    body.innerHTML = rows.map(function (r) {
      return (
        '<div class="rate-card-row">' +
        '<div><div class="rate-card-veh">' + escapeHtml(r.title) + '</div>' +
        '<div class="rate-card-meta">' + escapeHtml(r.detail) + '</div></div>' +
        '<div class="rate-card-price">' + escapeHtml(r.price) + '</div>' +
        '</div>'
      );
    }).join("") + extrasHtml;
  }

  function bindPassengerEvents() {
    if ($("openRateCardBtn") && $("rateCardModal")) {
      $("openRateCardBtn").addEventListener("click", function () {
        renderRateCardModal();
        $("rateCardModal").classList.remove("hidden");
      });
    }
    ["closeRateCardBtn", "closeRateCardBottomBtn"].forEach(function (id) {
      if ($(id) && $("rateCardModal")) {
        $(id).addEventListener("click", function () { $("rateCardModal").classList.add("hidden"); });
      }
    });
    if ($("rateCardModal")) {
      $("rateCardModal").addEventListener("click", function (e) {
        if (e.target === $("rateCardModal")) $("rateCardModal").classList.add("hidden");
      });
    }
    document.querySelectorAll("[data-sched-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.booking.isScheduled = btn.dataset.schedMode === "later";
        if (state.booking.isScheduled) {
          initScheduleDefaults();
        }
        syncScheduleSelectorUI();
      });
    });

    document.querySelectorAll("[data-sched-day]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const day = btn.dataset.schedDay;
        state.booking.scheduleDay = day;
        const now = new Date();
        if (day === "today") {
          state.booking.scheduledDateStr = toLocalDateStr(now);
          if ($("schedDateInput")) $("schedDateInput").value = state.booking.scheduledDateStr;
        } else if (day === "tomorrow") {
          state.booking.scheduledDateStr = toLocalDateStr(new Date(now.getTime() + 86400000));
          if ($("schedDateInput")) $("schedDateInput").value = state.booking.scheduledDateStr;
        } else if ($("schedDateInput")) {
          $("schedDateInput").focus();
          if (typeof $("schedDateInput").showPicker === "function") {
            try { $("schedDateInput").showPicker(); } catch (_) {}
          }
        }
        syncScheduleSelectorUI();
      });
    });

    if ($("schedDateInput")) {
      $("schedDateInput").addEventListener("change", function () {
        const val = $("schedDateInput").value;
        state.booking.scheduledDateStr = val;
        const now = new Date();
        const todayStr = toLocalDateStr(now);
        const tomStr = toLocalDateStr(new Date(now.getTime() + 86400000));
        state.booking.scheduleDay = val === todayStr ? "today" : (val === tomStr ? "tomorrow" : "custom");
        syncScheduleSelectorUI();
      });
    }

    if ($("schedTimeInput")) {
      $("schedTimeInput").addEventListener("change", function () {
        state.booking.scheduledTimeStr = $("schedTimeInput").value;
        syncScheduleSelectorUI();
      });
    }

    initScheduleDefaults();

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
        autoDetectCustomerPickupGps(false);
      });
    }
    if ($("gpsRetryDetectBtn")) {
      $("gpsRetryDetectBtn").addEventListener("click", function () {
        autoDetectCustomerPickupGps(false);
      });
    }
    if ($("gpsBannerDismissBtn") && $("gpsOffPromptBanner")) {
      $("gpsBannerDismissBtn").addEventListener("click", function () {
        $("gpsOffPromptBanner").classList.add("hidden");
      });
    }

    if ($("pickupInput")) {
      $("pickupInput").addEventListener("input", function (e) { state.customerEditedPickup = true; scheduleSearch(e.target.value, "pickup"); });
      $("pickupInput").addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          runHyperLocalSearch($("pickupInput").value, "pickup");
        }
      });
    }
    if ($("dropInput")) {
      $("dropInput").addEventListener("input", function (e) { state.customerEditedDrop = true; scheduleSearch(e.target.value, "drop"); });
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

    // Smart Passenger Count (1-6) Pill Selector
    document.querySelectorAll(".pax-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setPassengerCount(Number(btn.dataset.pax));
      });
    });

    // Vehicle Cards (respecting capacity eligibility)
    document.querySelectorAll(".vehicle-card").forEach(function (card) {
      card.addEventListener("click", function () {
        const vKey = card.dataset.vehicle;
        if (!isVehicleEligibleForPax(vKey, state.booking.passengers)) return;
        state.booking.vehicle = vKey;
        state.booking.vehicleSeats = getVehicleSeatsForBooking(vKey, state.booking.passengers);
        if (!state.booking.manualPickupKm) {
          state.booking.emptyPickupKm = estimateNearestOnlineDriverKm();
          
        }
        renderFareEngine();
      });
    });

    // Shared Seat Stepper synced directly with passenger count (1-4)
    if ($("seatMinusBtn")) {
      $("seatMinusBtn").addEventListener("click", function () {
        setPassengerCount(Math.max(1, state.booking.passengers - 1));
      });
    }
    if ($("seatPlusBtn")) {
      $("seatPlusBtn").addEventListener("click", function () {
        setPassengerCount(Math.min(4, state.booking.passengers + 1));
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

    // 1-Time Customer Login Gate Submit & Header Switch/Logout Chip
    if ($("customerGateForm")) {
      $("customerGateForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const name = ($("custGateNameInput").value || "").trim();
        const phone = ($("custGatePhoneInput").value || "").trim().replace(/\D/g, "");
        if (!name || phone.length < 10) {
          showToast(t("toastFillFields"));
          return;
        }
        state.passenger = { name: name, phone: phone.slice(-10) };
        state.editingPassengerProfile = false;
        saveJSON(STORAGE_KEYS.PASSENGER, state.passenger);
        savePassengerProfileCookie(state.passenger);
        persistAllLocal();
        renderPassengerView();
        setTimeout(function () {
          if (state.map) state.map.invalidateSize();
          autoDetectCustomerPickupGps(true);
        }, 180);
        showToast(t("toastProfileSaved"));
      });
    }

    // Customer Settings View (v4.6)
    if ($("openCustomerSettingsBtn")) {
      $("openCustomerSettingsBtn").addEventListener("click", function () {
        switchAppView("settings");
      });
    }
    if ($("csEditProfileBtn")) {
      $("csEditProfileBtn").addEventListener("click", function () {
        switchAppView("home");
        if ($("custGateNameInput")) $("custGateNameInput").value = state.passenger.name || "";
        if ($("custGatePhoneInput")) $("custGatePhoneInput").value = state.passenger.phone || "";
        state.editingPassengerProfile = true;
        renderPassengerView();
      });
    }
    if ($("csLogoutBtn")) {
      $("csLogoutBtn").addEventListener("click", function () {
        switchAppView("home");
        state.passenger = { name: "", phone: "" };
        try { localStorage.removeItem(STORAGE_KEYS.PASSENGER); } catch (_) {}
        try { document.cookie = "zt_cust_profile=; max-age=0; path=/; SameSite=Lax"; } catch (_) {}
        state.editingPassengerProfile = true;
        if ($("custGateNameInput")) $("custGateNameInput").value = "";
        if ($("custGatePhoneInput")) $("custGatePhoneInput").value = "";
        renderPassengerView();
        showToast(t("toastCustomerLoggedOut"));
      });
    }
    if ($("csClearHomeBtn")) {
      $("csClearHomeBtn").addEventListener("click", function () {
        if (!state.savedPlaces) state.savedPlaces = { home: null, shop: null };
        state.savedPlaces.home = null;
        saveJSON(STORAGE_KEYS.SAVED_PLACES, state.savedPlaces);
        renderCustomerSettingsModal();
        showToast(t("toastSavedPlaceCleared"));
      });
    }
    if ($("csClearShopBtn")) {
      $("csClearShopBtn").addEventListener("click", function () {
        if (!state.savedPlaces) state.savedPlaces = { home: null, shop: null };
        state.savedPlaces.shop = null;
        saveJSON(STORAGE_KEYS.SAVED_PLACES, state.savedPlaces);
        renderCustomerSettingsModal();
        showToast(t("toastSavedPlaceCleared"));
      });
    }
    if ($("csOpenRateCardBtn")) {
      $("csOpenRateCardBtn").addEventListener("click", function () {
        if ($("openRateCardBtn")) $("openRateCardBtn").click();
      });
    }
    if ($("csRecentRidesBtn")) {
      $("csRecentRidesBtn").addEventListener("click", function () {
        switchAppView("rides");
      });
    }
    if ($("csOpenPrivacyBtn")) {
      $("csOpenPrivacyBtn").addEventListener("click", function () {
        openPrivacyModal();
      });
    }

    if ($("customerHeaderChip")) {
      $("customerHeaderChip").addEventListener("click", function () {
        if ($("custGateNameInput")) $("custGateNameInput").value = state.passenger.name || "";
        if ($("custGatePhoneInput")) $("custGatePhoneInput").value = state.passenger.phone || "";
        state.editingPassengerProfile = true;
        renderPassengerView();
      });
    }

    // Saved Places (Home / Shop) Quick Chips
    function applySavedPlace(slot) {
      const saved = state.savedPlaces && state.savedPlaces[slot];
      if (!saved || typeof saved.lat !== "number") {
        showToast(t("toastSetPlaceFirst"));
        return;
      }
      setLocationPoint("drop", saved.lat, saved.lng, saved.label);
      if (state.map) state.map.setView([saved.lat, saved.lng], 15);
    }

    function saveCurrentAsPlace(slot) {
      const src = state.booking.pickup;
      if (!src || typeof src.lat !== "number") return;
      state.savedPlaces[slot] = { lat: src.lat, lng: src.lng, label: src.label || (slot === "home" ? "Home" : "Shop") };
      saveJSON(STORAGE_KEYS.SAVED_PLACES, state.savedPlaces);
      showToast(t("toastSavedPlace", { slot: slot === "home" ? t("savedHomeLabel") : t("savedShopLabel") }));
    }

    if ($("savedPlaceHomeBtn")) $("savedPlaceHomeBtn").addEventListener("click", function () { applySavedPlace("home"); });
    if ($("savedPlaceShopBtn")) $("savedPlaceShopBtn").addEventListener("click", function () { applySavedPlace("shop"); });
    if ($("saveCurrentHomeBtn")) $("saveCurrentHomeBtn").addEventListener("click", function () { saveCurrentAsPlace("home"); });
    if ($("saveCurrentShopBtn")) $("saveCurrentShopBtn").addEventListener("click", function () { saveCurrentAsPlace("shop"); });

    // For Myself / Someone Else Toggle
    document.querySelectorAll("[data-book-for]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.bookingFor = btn.dataset.bookFor === "other" ? "other" : "myself";
        document.querySelectorAll("[data-book-for]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        if ($("bookForOtherFields")) {
          $("bookForOtherFields").classList.toggle("hidden", state.bookingFor !== "other");
        }
      });
    });

    // Live Searching Radar Fare Boost (+₹10 / +₹20)
    ["boostRide10Btn", "boostRide20Btn"].forEach(function (btnId) {
      if ($(btnId)) {
        $(btnId).addEventListener("click", function () {
          const amt = Number($(btnId).dataset.boost) || 10;
          const activeRide = state.rides.find(function (r) {
            return isOwnCustomerRide(r) && r.status === "pending";
          });
          if (!activeRide || !activeRide.fare) return;
          activeRide.fare.boostAmount = (Number(activeRide.fare.boostAmount) || 0) + amt;
          activeRide.fare.rideFare = (Number(activeRide.fare.rideFare) || 0) + amt;
          activeRide.fare.totalFare = (Number(activeRide.fare.totalFare) || 0) + amt;
          persistAllLocal();
          syncDocToCloud("ziptoto_rides", activeRide.id, activeRide);
          renderPassengerView();
          showToast(t("toastFareBoosted", { amt: amt }));
        });
      }
    });
    if ($("pTrackDriverBtn")) $("pTrackDriverBtn").addEventListener("click", handleTrackRiderOnMap);

    if ($("pCancelRideBtn")) {
      $("pCancelRideBtn").addEventListener("click", function () {
        const activeRide = state.rides.find(function (r) {
          return isOwnCustomerRide(r) && (r.status === "pending" || r.status === "accepted");
        });
        if (!activeRide) return;
        activeRide.status = "cancelled";
        activeRide.cancelledAt = Date.now();
        activeRide.cancelledBy = "passenger";
        persistAllLocal();
        syncDocToCloud("ziptoto_rides", activeRide.id, activeRide);
        renderCurrentRole();
        showToast(t("toastRideCancelled"));
      });
    }

    if ($("pNewRideBtn")) {
      $("pNewRideBtn").addEventListener("click", function () {
        const cancelled = state.rides.find(function (r) { return isOwnCustomerRide(r) && r.status === "cancelled_by_driver"; });
        if (cancelled) state.dismissedCancelledRideId = cancelled.id;
        renderPassengerView();
      });
    }

    if ($("editPassengerProfileBtn")) {
      $("editPassengerProfileBtn").addEventListener("click", function () {
        state.editingPassengerProfile = true;
        renderPassengerView();
      });
    }

    if ($("savePassengerProfileBtn")) {
      $("savePassengerProfileBtn").addEventListener("click", function () {
        const name = ($("passengerNameInput").value || "").trim();
        const phone = ($("passengerPhoneInput").value || "").trim();
        if (!name || phone.length < 10) {
          showToast(t("toastFillFields"));
          return;
        }
        state.passenger.name = name;
        state.passenger.phone = phone;
        state.editingPassengerProfile = false;
        persistAllLocal();
        renderPassengerView();
        showToast(t("toastProfileSaved"));
      });
    }

    document.querySelectorAll("[data-p-qmsg]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        sendQuickMessage("passenger", btn.dataset.pQmsg);
      });
    });

    if ($("sosWhatsappBtn")) $("sosWhatsappBtn").addEventListener("click", handleWhatsappSos);
  }

  function bindDriverEvents() {
    // Auth Tabs (Login vs New Rider + KYC)
    document.querySelectorAll("[data-auth-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.driverAuthTab = btn.dataset.authTab;
        renderDriverView();
      });
    });

    // Secure Rider Login (10-digit Mobile + SHA-256 Password with backward-compatible legacy PIN support)
    if ($("driverLoginForm")) {
      $("driverLoginForm").addEventListener("submit", async function (e) {
        e.preventDefault();
        const phone = ($("loginDriverPhone").value || "").trim();
        const enteredPw = ($("loginDriverPin").value || "").trim();
        let candidate = state.drivers.find(function (d) {
          return String(d.phone || "").trim() === phone;
        });

        if (!candidate && state.firebase.connected && state.firebase.db && phone) {
          try {
            const qSnap = await state.firebase.db
              .collection("ziptoto_drivers")
              .where("phone", "==", phone)
              .limit(1)
              .get();
            if (!qSnap.empty) {
              candidate = qSnap.docs[0].data();
              if (candidate) {
                state.firebase.selfDriverDoc = candidate;
                upsertDriverInState(candidate);
              }
            }
          } catch (err) {
            handleFirebaseError(err);
          }
        }

        const ok = candidate ? await verifyAccountPassword(enteredPw, candidate.passwordHash, candidate.pin) : false;
        if (!candidate || !ok) {
          showToast(t("toastLoginFailed"));
          return;
        }
        state.loggedDriverId = candidate.id;
        state.firebase.selfDriverDoc = candidate;
        $("driverLoginForm").reset();
        persistAllLocal();
        attachLoggedDriverDocListener();
        renderCurrentRole();
        showToast(t("toastLoginSuccess"));
        if (candidate.mustChangePassword) {
          openDriverChangePasswordModal(true);
        }
      });
    }

    // In-Browser KYC Photo Compression (~40-60 KB JPEG)
    if ($("regDriverSelfieInput")) {
      $("regDriverSelfieInput").addEventListener("change", async function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const dataUrl = await compressImageFileToJpeg(file, 360, 0.68);
        state.pendingKycSelfie = dataUrl;
        if ($("regSelfiePreview") && dataUrl) {
          $("regSelfiePreview").src = dataUrl;
          $("regSelfiePreview").classList.remove("hidden");
          showToast(t("toastPhotoReady"));
        }
      });
    }

    if ($("regDriverIdPhotoInput")) {
      $("regDriverIdPhotoInput").addEventListener("change", async function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const dataUrl = await compressImageFileToJpeg(file, 600, 0.65);
        state.pendingKycIdPhoto = dataUrl;
        if ($("regIdPhotoPreview") && dataUrl) {
          $("regIdPhotoPreview").src = dataUrl;
          $("regIdPhotoPreview").classList.remove("hidden");
          showToast(t("toastPhotoReady"));
        }
      });
    }

    // New Rider Registration + Basic KYC
    if ($("driverRegForm")) {
      $("driverRegForm").addEventListener("submit", async function (e) {
        e.preventDefault();
        if ($("regAgreeTermsCheck") && !$("regAgreeTermsCheck").checked) {
          showToast(t("toastAgreeTermsRequired"));
          return;
        }
        const phone = ($("regDriverPhone").value || "").trim();
        const rawPw = ($("regDriverPin").value || "").trim();
        if (phone.length < 10) {
          showToast(t("toastLoginFailed"));
          return;
        }
        if (!validateStrongPassword(rawPw)) {
          showToast(t("toastWeakPassword"));
          return;
        }
        const pwHash = await hashPasswordSha256(rawPw);
        let exists = state.drivers.some(function (d) { return String(d.phone || "").trim() === phone; });
        if (!exists && state.firebase.connected && state.firebase.db) {
          try {
            const dupSnap = await state.firebase.db
              .collection("ziptoto_drivers")
              .where("phone", "==", phone)
              .limit(1)
              .get();
            if (!dupSnap.empty) exists = true;
          } catch (err) {
            handleFirebaseError(err);
          }
        }
        if (exists) {
          showToast(t("toastPhoneExists"));
          return;
        }
        const combo = ($("regDriverVehicleCombo").value || "toto:5").split(":");
        const vType = combo[0] || "toto";
        const seatCap = Number(combo[1]) || getDefaultSeatsForDriverType(vType);

        const newDrv = {
          id: generateId("drv"),
          name: ($("regDriverName").value || "").trim(),
          phone: phone,
          pin: "",
          passwordHash: pwHash,
          mustChangePassword: false,
          vehicleType: vType,
          seatCapacity: seatCap,
          vehicleNo: ($("regDriverVehicleNo").value || "").trim().toUpperCase(),
          stand: ($("regDriverStand").value || "").trim(),
          idNumber: ($("regDriverIdNumber").value || "").trim(),
          selfieDataUrl: state.pendingKycSelfie || "",
          idPhotoDataUrl: state.pendingKycIdPhoto || "",
          kycStatus: "pending",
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
        state.loggedDriverId = newDrv.id;
        state.pendingKycSelfie = "";
        state.pendingKycIdPhoto = "";
        $("driverRegForm").reset();
        if ($("regSelfiePreview")) $("regSelfiePreview").classList.add("hidden");
        if ($("regIdPhotoPreview")) $("regIdPhotoPreview").classList.add("hidden");
        state.firebase.selfDriverDoc = newDrv;
        persistAllLocal();
        syncDocToCloud("ziptoto_drivers", newDrv.id, newDrv);
        attachLoggedDriverDocListener();
        renderCurrentRole();
        showToast(t("toastDriverRegistered"));
      });
    }

    // Driver Logout Button
    if ($("driverLogoutBtn")) {
      $("driverLogoutBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        if (drv && drv.online) {
          drv.online = false;
          syncDocToCloud("ziptoto_drivers", drv.id, drv);
        }
        stopNewRideAlert(true);
        destroyDriverNavMap();
        detachLoggedDriverDocListener();
        state.loggedDriverId = "";
        state.driverAuthTab = "login";
        persistAllLocal();
        syncDriverLiveGpsSession();
        renderDriverView();
        showToast(t("toastLoggedOut"));
      });
    }

    if ($("driverOnlineToggleBtn")) {
      $("driverOnlineToggleBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        if (!drv) return;
        if (drv.mustChangePassword) {
          showToast(t("toastMustChangePwFirst"));
          openDriverChangePasswordModal(true);
          return;
        }
        if (!drv.approved) {
          showToast(t("toastNeedApproval"));
          return;
        }
        drv.online = !drv.online;
        if (drv.online) {
          unlockDriverAudioAndNotifications();
          // Immediately fetch high-accuracy GPS when driver goes online
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              function (pos) {
                drv.lat = Number(pos.coords.latitude.toFixed(5));
                drv.lng = Number(pos.coords.longitude.toFixed(5));
                if (typeof pos.coords.heading === "number" && !isNaN(pos.coords.heading)) {
                  drv.heading = Math.round(pos.coords.heading);
                }
                state.gpsTracker.lastSyncAt = Date.now();
                state.gpsTracker.lastSyncedLat = drv.lat;
                state.gpsTracker.lastSyncedLng = drv.lng;
                persistAllLocal();
                syncDocToCloud("ziptoto_drivers", drv.id, drv);
                renderCurrentRole();
                showToast(t("toastGpsDetected"));
              },
              function () {
                showToast(t("toastGpsEnablePrompt"));
              },
              { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
            );
          } else {
            showToast(t("toastGpsEnablePrompt"));
          }
        } else {
          stopNewRideAlert(true);
        }
        persistAllLocal();
        syncDocToCloud("ziptoto_drivers", drv.id, drv);
        renderCurrentRole();
      });
    }

    if ($("driverAlertToggleBtn")) {
      $("driverAlertToggleBtn").addEventListener("click", function () {
        state.alertEngine.enabled = !state.alertEngine.enabled;
        localStorage.setItem(STORAGE_KEYS.DRIVER_ALERTS, String(state.alertEngine.enabled));
        if (state.alertEngine.enabled) {
          unlockDriverAudioAndNotifications();
        } else {
          stopNewRideAlert(true);
        }
        updateDriverAlertToggleUI();
      });
    }

    if ($("driverMuteRingBtn")) {
      $("driverMuteRingBtn").addEventListener("click", function () {
        stopNewRideAlert(true);
        showToast(t("toastAlertsMuted"));
      });
    }

    if ($("driverUpdateGpsBtn")) {
      $("driverUpdateGpsBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        if (!drv) return;
        detectUserGps(function (lat, lng) {
          drv.lat = Number(lat.toFixed(5));
          drv.lng = Number(lng.toFixed(5));
          state.gpsTracker.lastSyncAt = Date.now();
          state.gpsTracker.lastSyncedLat = drv.lat;
          state.gpsTracker.lastSyncedLng = drv.lng;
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

    // Driver Nav Satellite & Free Google Maps Embed Toggle
    if ($("driverNavFullscreenBtn")) {
      $("driverNavFullscreenBtn").addEventListener("click", function () {
        toggleDriverNavFullscreen(true);
      });
    }
    if ($("driverFsExitBtn")) {
      $("driverFsExitBtn").addEventListener("click", function () {
        toggleDriverNavFullscreen(false);
      });
    }
    if ($("driverFsRerouteBtn")) {
      $("driverFsRerouteBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        if (!drv) return;
        const activeRide = state.rides.find(function (r) {
          return r.driverId === drv.id && (r.status === "accepted" || r.status === "in_progress");
        });
        if (!activeRide) return;
        state.driverNav.lastRouteFetchAt = 0;
        renderDriverLiveNavigation(activeRide, drv);
        showToast(t("toastRerouting"));
      });
    }
    if ($("driverFsSwitchRouteBtn")) {
      $("driverFsSwitchRouteBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        const activeRide = drv
          ? state.rides.find(function (r) {
              return r.driverId === drv.id && (r.status === "accepted" || r.status === "in_progress");
            })
          : null;
        if (!state.driverNav.routes || state.driverNav.routes.length < 2) {
          showToast(t("toastNoAltRoute"));
          return;
        }
        state.driverNav.activeRouteIdx = (state.driverNav.activeRouteIdx + 1) % state.driverNav.routes.length;
        renderSelectedOsrmDriverRoute(activeRide);
        const sel = state.driverNav.routes[state.driverNav.activeRouteIdx];
        const km = sel ? (Math.round((sel.distance / 1000) * 10) / 10).toFixed(1) : "--";
        showToast(t("toastSwitchedRoute", { km: km }));
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.driverNav.isFullscreen) {
        toggleDriverNavFullscreen(false);
      }
    });
    if ($("driverNavSatToggleBtn")) {
      $("driverNavSatToggleBtn").addEventListener("click", toggleDriverNavSatellite);
    }
    if ($("driverGoogleEmbedToggleBtn")) {
      $("driverGoogleEmbedToggleBtn").addEventListener("click", function () {
        state.driverNav.viewMode =
          state.driverNav.viewMode === "live" ? "google_embed" : "live";
        state.driverNav.lastRouteFetchAt = 0;
        renderDriverView();
      });
    }

    if ($("driverToggleRechargeBtn")) {
      $("driverToggleRechargeBtn").addEventListener("click", function () {
        switchAppView("pass");
      });
    }

    if ($("closeDriverRechargeBtn")) {
      $("closeDriverRechargeBtn").addEventListener("click", function () {
        state.rechargePanelOpen = false;
        switchAppView("home");
      });
    }

    if ($("dCancelRideToggleBtn")) {
      $("dCancelRideToggleBtn").addEventListener("click", function () {
        if ($("dCancelReasonBox")) $("dCancelReasonBox").classList.toggle("hidden");
      });
    }

    document.querySelectorAll("[data-cancel-reason]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleDriverCancelActiveRide(btn.dataset.cancelReason);
      });
    });

    document.querySelectorAll("[data-d-qmsg]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        sendQuickMessage("driver", btn.dataset.dQmsg);
      });
    });

    if ($("driverRequestsList")) {
      $("driverRequestsList").addEventListener("click", function (e) {
        const acceptBtn = e.target.closest('[data-action="accept-ride"]');
        if (acceptBtn) {
          handleDriverAcceptRide(acceptBtn.dataset.id);
          return;
        }
        const rejectBtn = e.target.closest('[data-action="reject-ride"]');
        if (rejectBtn) {
          handleDriverRejectSkipRide(rejectBtn.dataset.id);
        }
      });
    }


    // Rider Request Customer Call (v4.3 — keeps customer phone private)
    if ($("dRequestCallBtn")) {
      $("dRequestCallBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        if (!drv) return;
        const activeRide = state.rides.find(function (r) {
          return r.driverId === drv.id && r.status === "accepted";
        });
        if (!activeRide) return;
        activeRide.callRequestedAt = Date.now();
        persistAllLocal();
        syncDocToCloud("ziptoto_rides", activeRide.id, activeRide);
        showToast(t("toastCallRequestSent"));
      });
    }

    // Rider Settings View (v4.6)
    if ($("openDriverSettingsBtn")) {
      $("openDriverSettingsBtn").addEventListener("click", function () {
        switchAppView("settings");
      });
    }
    if ($("dsChangePwBtn")) {
      $("dsChangePwBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        if (drv) openDriverChangePasswordModal(Boolean(drv.mustChangePassword));
      });
    }
    if ($("dsLogoutBtn")) {
      $("dsLogoutBtn").addEventListener("click", function () {
        switchAppView("home");
        if ($("driverLogoutBtn")) $("driverLogoutBtn").click();
      });
    }
    if ($("dsRechargeShortcutBtn")) {
      $("dsRechargeShortcutBtn").addEventListener("click", function () {
        switchAppView("pass");
      });
    }
    if ($("dsSoundToggleBtn")) {
      $("dsSoundToggleBtn").addEventListener("click", function () {
        state.alertEngine.enabled = !state.alertEngine.enabled;
        localStorage.setItem(STORAGE_KEYS.DRIVER_ALERTS, String(state.alertEngine.enabled));
        if (state.alertEngine.enabled) {
          unlockDriverAudioAndNotifications();
        } else {
          stopNewRideAlert(true);
        }
        updateDriverAlertToggleUI();
        renderDriverSettingsModal();
      });
    }
    if ($("dsQrStickerBtn")) {
      $("dsQrStickerBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        openQrStickerModal(drv ? drv.name : "", drv ? drv.vehicleNo : "");
      });
    }
    if ($("dsAddPlaceBtn")) {
      $("dsAddPlaceBtn").addEventListener("click", function () {
        switchAppView("home");
        if ($("openAddPlaceBtn")) $("openAddPlaceBtn").click();
      });
    }
    if ($("dsRecordRoadBtn")) {
      $("dsRecordRoadBtn").addEventListener("click", function () {
        switchAppView("home");
        if ($("driverRecordRoadBtn")) $("driverRecordRoadBtn").click();
      });
    }
    if ($("dsOpenPrivacyBtn")) {
      $("dsOpenPrivacyBtn").addEventListener("click", function () {
        openPrivacyModal();
      });
    }

    if ($("dArrivedAtPickupBtn")) {
      $("dArrivedAtPickupBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        if (!drv) return;
        const activeRide = state.rides.find(function (r) {
          return r.driverId === drv.id && r.status === "accepted";
        });
        if (!activeRide) return;
        activeRide.driverArrived = true;
        activeRide.arrivedAt = Date.now();
        persistAllLocal();
        syncDocToCloud("ziptoto_rides", activeRide.id, activeRide);
        renderCurrentRole();
        showToast(t("toastDriverArrived"));
      });
    }

    if ($("driverChangePwBtn")) {
      $("driverChangePwBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        openDriverChangePasswordModal(Boolean(drv && drv.mustChangePassword));
      });
    }
    if ($("closeChangePwBtn") && $("driverChangePwModal")) {
      $("closeChangePwBtn").addEventListener("click", function () {
        const drv = getActiveDriver();
        if (drv && drv.mustChangePassword) {
          showToast(t("toastMustChangePwFirst"));
          return;
        }
        $("driverChangePwModal").classList.add("hidden");
      });
    }
    if ($("driverChangePwForm")) {
      $("driverChangePwForm").addEventListener("submit", async function (e) {
        e.preventDefault();
        const drv = getActiveDriver();
        if (!drv) return;
        const curPw = ($("drvCurPwInput") && $("drvCurPwInput").value || "").trim();
        const newPw = ($("drvNewPwInput") && $("drvNewPwInput").value || "").trim();
        const confPw = ($("drvConfirmPwInput") && $("drvConfirmPwInput").value || "").trim();

        if (!drv.mustChangePassword) {
          const curOk = await verifyAccountPassword(curPw, drv.passwordHash, drv.pin);
          if (!curOk) {
            showToast(t("toastCurPwWrong"));
            return;
          }
        }
        if (!validateStrongPassword(newPw)) {
          showToast(t("toastWeakPassword"));
          return;
        }
        if (newPw !== confPw) {
          showToast(t("toastPwMismatch"));
          return;
        }
        drv.passwordHash = await hashPasswordSha256(newPw);
        drv.pin = "";
        drv.mustChangePassword = false;
        persistAllLocal();
        syncDocToCloud("ziptoto_drivers", drv.id, drv);
        if ($("driverChangePwModal")) $("driverChangePwModal").classList.add("hidden");
        showToast(t("toastPwUpdated"));
      });
    }

    if ($("dVerifyOtpBtn")) $("dVerifyOtpBtn").addEventListener("click", handleVerifyOtp);
    if ($("dCompleteRideBtn")) $("dCompleteRideBtn").addEventListener("click", handleCompleteRide);

    if ($("copyUpiBtn")) {
      $("copyUpiBtn").addEventListener("click", function () {
        const upi = (state.config.adminUpiId || "").trim();
        if (!upi) { showToast("Set UPI in Admin"); return; }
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

    setInterval(function () {
      const hasPending = state.rides.some(function (r) { return r.status === "pending"; });
      if (hasPending) renderDriverView();
    }, 2000);
  }

  function bindAdminEvents() {
    if ($("applyRecommendedFaresBtn")) {
      $("applyRecommendedFaresBtn").addEventListener("click", function () {
        const defaults = getDefaultConfig();
        state.config.fares = JSON.parse(JSON.stringify(defaults.fares));
        state.config.pickupFreeKm = defaults.pickupFreeKm;
        state.config.pickupPerKm = defaults.pickupPerKm;
        state.config.nightChargeEnabled = defaults.nightChargeEnabled;
        state.config.nightChargeAmount = defaults.nightChargeAmount;
        state.adminFareFormDirty = false;
        persistAllLocal();
        syncDocToCloud("ziptoto_config", "main", state.config);
        populateAdminFareForm();
        renderCurrentRole();
        showToast(t("toastRecommendedFaresApplied"));
      });
    }

    // Admin Header Settings, Save Security & Bottom Nav (v4.7)
    if ($("openAdminSettingsBtn")) {
      $("openAdminSettingsBtn").addEventListener("click", function () {
        if (!state.adminUnlocked) {
          showToast(t("adminLockTitle"));
          return;
        }
        switchAppView("settings");
      });
    }
    if ($("saveAdminSettingsBtn") && $("adminFareForm")) {
      $("saveAdminSettingsBtn").addEventListener("click", function () {
        if (typeof $("adminFareForm").requestSubmit === "function") {
          $("adminFareForm").requestSubmit();
        } else {
          $("adminFareForm").dispatchEvent(new Event("submit", { cancelable: true }));
        }
      });
    }
    document.querySelectorAll(".bottom-nav-btn[data-admin-nav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nav = btn.dataset.adminNav;
        if (nav === "settings") {
          if (!state.adminUnlocked) {
            showToast(t("adminLockTitle"));
            return;
          }
          switchAppView("settings");
          return;
        }
        state.adminTab = nav;
        switchAppView("home");
        renderAdminView();
      });
    });

    if ($("adminPinForm")) {
      $("adminPinForm").addEventListener("submit", async function (e) {
        e.preventDefault();
        const entered = ($("adminPinInput").value || "").trim();
        const ok = await verifyAccountPassword(entered, state.config.adminPasswordHash, state.config.adminPin);
        if (ok) {
          state.adminUnlocked = true;
          $("adminPinInput").value = "";
          renderAdminView();
        } else {
          showToast(t("toastPinWrong"));
        }
      });
    }

    if ($("closeAdminResetPwBtn") && $("adminResetPwModal")) {
      $("closeAdminResetPwBtn").addEventListener("click", function () {
        $("adminResetPwModal").classList.add("hidden");
      });
    }
    if ($("adminResetPwModal")) {
      $("adminResetPwModal").addEventListener("click", function (e) {
        if (e.target === $("adminResetPwModal")) $("adminResetPwModal").classList.add("hidden");
      });
    }
    if ($("adminGenTempPwBtn") && $("adminTempPwInput")) {
      $("adminGenTempPwBtn").addEventListener("click", function () {
        $("adminTempPwInput").value = generateTempPassword();
        $("adminTempPwInput").type = "text";
      });
    }
    if ($("adminResetPwForm")) {
      $("adminResetPwForm").addEventListener("submit", async function (e) {
        e.preventDefault();
        const drvId = ($("adminResetDriverId") && $("adminResetDriverId").value) || "";
        const tempPw = ($("adminTempPwInput") && $("adminTempPwInput").value || "").trim();
        const drv = state.drivers.find(function (d) { return d.id === drvId; });
        if (!drv) return;
        if (!validateStrongPassword(tempPw)) {
          showToast(t("toastWeakPassword"));
          return;
        }
        drv.passwordHash = await hashPasswordSha256(tempPw);
        drv.pin = "";
        drv.mustChangePassword = true;
        drv.online = false;
        persistAllLocal();
        syncDocToCloud("ziptoto_drivers", drv.id, drv);
        if ($("adminResetPwModal")) $("adminResetPwModal").classList.add("hidden");
        renderCurrentRole();
        showToast(t("toastTempPwSaved"));
      });
    }

    if ($("closeKycZoomBtn")) {
      $("closeKycZoomBtn").addEventListener("click", function () { $("kycZoomModal").classList.add("hidden"); });
    }
    if ($("kycZoomModal")) {
      $("kycZoomModal").addEventListener("click", function (e) {
        if (e.target === $("kycZoomModal")) $("kycZoomModal").classList.add("hidden");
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
        if (btn.dataset.action === "zoom-kyc") {
          const src = btn.dataset.kind === "selfie" ? drv.selfieDataUrl : drv.idPhotoDataUrl;
          if (src && $("kycZoomModal") && $("kycZoomImg")) {
            $("kycZoomImg").src = src;
            $("kycZoomModal").classList.remove("hidden");
          }
          return;
        }
        if (btn.dataset.action === "approve-driver") {
          drv.approved = true;
          drv.kycStatus = "approved";
          drv.trialEndAt = daysFromNowMs(30);
          showToast(t("toastDriverApproved"));
        } else if (btn.dataset.action === "suspend-driver") {
          drv.approved = false;
          drv.kycStatus = "rejected";
          drv.online = false;
        } else if (btn.dataset.action === "grant-day-pass") {
          const baseTime = Math.max(Date.now(), drv.passExpiryAt || 0);
          drv.passExpiryAt = baseTime + 86400000;
          showToast(t("toastUtrApproved"));
        } else if (btn.dataset.action === "reset-driver-pw") {
          if ($("adminResetDriverId")) $("adminResetDriverId").value = drv.id;
          if ($("adminResetTargetInfo")) $("adminResetTargetInfo").textContent = drv.name + " • " + drv.phone;
          if ($("adminTempPwInput")) $("adminTempPwInput").value = "";
          if ($("adminResetPwModal")) $("adminResetPwModal").classList.remove("hidden");
          return;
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
          lng: Number(lng.toFixed(5)),
          status: "approved",
          submittedBy: "Admin",
          createdAt: Date.now()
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
    function handleAdminCommunityAction(e) {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      if (action === "approve-stop") {
        const st = state.localStops.find(function (s) { return s.id === id; });
        if (!st) return;
        st.status = "approved";
        persistAllLocal();
        syncDocToCloud("ziptoto_local_stops", st.id, st);
        renderAdminView();
        showToast(t("toastPlaceApproved"));
      } else if (action === "delete-stop") {
        state.localStops = state.localStops.filter(function (s) { return s.id !== id; });
        persistAllLocal();
        deleteDocFromCloud("ziptoto_local_stops", id);
        renderAdminView();
        showToast(t("toastStopDeleted"));
      } else if (action === "preview-stop") {
        const st = state.localStops.find(function (s) { return s.id === id; });
        if (!st) return;
        ensureAdminStopMap();
        if (state.adminMap && state.adminStopMarker) {
          state.adminStopMarker.setLatLng([Number(st.lat), Number(st.lng)]);
          state.adminMap.setView([Number(st.lat), Number(st.lng)], 16);
          if ($("adminStopMap")) $("adminStopMap").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } else if (action === "approve-road") {
        const rd = state.customRoads.find(function (r) { return r.id === id; });
        if (!rd) return;
        rd.status = "approved";
        if (state.adminMap && state.adminPreviewRoadLayer) {
          state.adminMap.removeLayer(state.adminPreviewRoadLayer);
          state.adminPreviewRoadLayer = null;
        }
        persistAllLocal();
        syncDocToCloud("ziptoto_custom_roads", rd.id, rd);
        renderAdminView();
        showToast(t("toastRoadApproved"));
      } else if (action === "delete-road") {
        state.customRoads = state.customRoads.filter(function (r) { return r.id !== id; });
        if (state.adminMap && state.adminPreviewRoadLayer) {
          state.adminMap.removeLayer(state.adminPreviewRoadLayer);
          state.adminPreviewRoadLayer = null;
        }
        persistAllLocal();
        deleteDocFromCloud("ziptoto_custom_roads", id);
        renderAdminView();
        showToast(t("toastRoadDeleted"));
      } else if (action === "preview-road") {
        const rd = state.customRoads.find(function (r) { return r.id === id; });
        if (!rd) return;
        const pts = normalizeRoadCoords(rd.coords);
        if (pts.length < 2) return;
        ensureAdminStopMap();
        if (state.adminMap && typeof window.L !== "undefined") {
          if (state.adminPreviewRoadLayer) {
            state.adminMap.removeLayer(state.adminPreviewRoadLayer);
          }
          state.adminPreviewRoadLayer = window.L.polyline(pts, {
            color: "#059669",
            weight: 5,
            opacity: 0.95,
            dashArray: "8, 6"
          }).addTo(state.adminMap);
          try {
            state.adminMap.fitBounds(state.adminPreviewRoadLayer.getBounds(), { padding: [30, 30] });
          } catch (_) {}
          if ($("adminStopMap")) $("adminStopMap").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }

    if ($("adminLocalStopsList")) $("adminLocalStopsList").addEventListener("click", handleAdminCommunityAction);
    if ($("adminPendingCommunityList")) $("adminPendingCommunityList").addEventListener("click", handleAdminCommunityAction);
    if ($("adminApprovedRoadsList")) $("adminApprovedRoadsList").addEventListener("click", handleAdminCommunityAction);

    if ($("adminFareForm")) {
      const markFareDirty = function () { state.adminFareFormDirty = true; };
      $("adminFareForm").addEventListener("input", markFareDirty);
      $("adminFareForm").addEventListener("change", markFareDirty);
      $("adminFareForm").addEventListener("submit", async function (e) {
        e.preventDefault();
        const f = state.config.fares;
        state.config.dispatchRadiusKm = Math.max(0.5, Number($("cfgDispatchRadiusKm").value) || 3);
        state.config.dispatchAutoExpand = $("cfgDispatchAutoExpand").value === "true";

        f.toto_reserve.baseKm = Math.max(0.5, Number($("cfgTotoResBaseKm").value) || 2);
        f.toto_reserve.base = Number($("cfgTotoResBase").value) || 0;
        f.toto_reserve.midKm = Math.max(f.toto_reserve.baseKm, Number($("cfgTotoResMidKm").value) || 4);
        f.toto_reserve.mid = Number($("cfgTotoResMid").value) || 0;
        f.toto_reserve.perKm = Number($("cfgTotoResPerKm").value) || 0;

        f.toto_shared.baseKm = Math.max(0.5, Number($("cfgTotoShBaseKm").value) || 3);
        f.toto_shared.base = Number($("cfgTotoShBase").value) || 0;
        f.toto_shared.midKm = Math.max(f.toto_shared.baseKm, Number($("cfgTotoShMidKm").value) || 5);
        f.toto_shared.mid = Number($("cfgTotoShMid").value) || 0;
        f.toto_shared.perKm = Number($("cfgTotoShPerKm").value) || 0;

        f.bike.baseKm = Math.max(0.5, Number($("cfgBikeBaseKm").value) || 3);
        f.bike.base = Number($("cfgBikeBase").value) || 0;
        f.bike.perKm = Number($("cfgBikePerKm").value) || 0;

        f.auto.baseKm = Math.max(0.5, Number($("cfgAutoBaseKm").value) || 3);
        f.auto.base = Number($("cfgAutoBase").value) || 0;
        f.auto.perKm = Number($("cfgAutoPerKm").value) || 0;

        f.car.baseKm = Math.max(0.5, Number($("cfgCarBaseKm").value) || 4);
        f.car.base = Number($("cfgCarBase").value) || 0;
        f.car.perKm = Number($("cfgCarPerKm").value) || 0;

        if (!f.car_6) f.car_6 = { base: 120, baseKm: 4, perKm: 18 };
        if ($("cfgCar6BaseKm")) f.car_6.baseKm = Math.max(0.5, Number($("cfgCar6BaseKm").value) || 4);
        if ($("cfgCar6Base")) f.car_6.base = Number($("cfgCar6Base").value) || 0;
        if ($("cfgCar6PerKm")) f.car_6.perKm = Number($("cfgCar6PerKm").value) || 0;

        state.config.pickupFreeKm = Number($("cfgPickupFreeKm").value) || 0;
        state.config.pickupPerKm = Number($("cfgPickupPerKm").value) || 0;
        state.config.nightChargeEnabled = $("cfgNightEnabled").value === "true";
        state.config.nightChargeAmount = Number($("cfgNightAmount").value) || 0;
        state.config.billingMode = $("cfgBillingMode").value;
        state.config.walletPerRideFee = Number($("cfgWalletPerRide").value) || 0;
        state.config.dailyPassPrice = Number($("cfgDailyPass").value) || 0;
        state.config.weeklyPassPrice = Number($("cfgWeeklyPass").value) || 0;
        state.config.adminUpiId = ($("cfgAdminUpi").value || "").trim();
        if ($("cfgSupportContact")) state.config.supportContact = ($("cfgSupportContact").value || "").trim();
        const newAdminPw = ($("cfgAdminPin").value || "").trim();
        if (newAdminPw) {
          if (!validateStrongPassword(newAdminPw)) {
            showToast(t("toastWeakPassword"));
            return;
          }
          state.config.adminPasswordHash = await hashPasswordSha256(newAdminPw);
          state.config.adminPin = "";
          $("cfgAdminPin").value = "";
        }

        state.adminFareFormDirty = false;
        persistAllLocal();
        syncDocToCloud("ziptoto_config", "main", state.config);
        renderCurrentRole();
        showToast(t("toastFaresSavedCloud"));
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
        state.loggedDriverId = "";
        persistAllLocal();
        renderCurrentRole();
        showToast(t("toastDemoReset"));
      });
    }
  }

  // ===================== 15. ROLE-AWARE BOOTSTRAP =====================
  function boot() {
    bindCommonEvents();
    initPwaInstallBanner();

    if (state.role === "passenger") {
      // 80 km Local Pin Guard: prevent stale cross-state pins on boot
      const bootDistKm = haversineKm(
        state.booking.pickup.lat,
        state.booking.pickup.lng,
        state.booking.drop.lat,
        state.booking.drop.lng
      );
      if (isNaN(bootDistKm) || bootDistKm > 80) {
        state.booking.pickup = { lat: DEFAULT_CENTER.lat, lng: DEFAULT_CENTER.lng, label: "Amta Bus Stand" };
        state.booking.drop = { lat: DEFAULT_CENTER.lat + 0.0056, lng: DEFAULT_CENTER.lng - 0.0018, label: "Amta Railway Station" };
      }
      if ($("pickupInput")) $("pickupInput").value = state.booking.pickup.label;
      if ($("dropInput")) $("dropInput").value = state.booking.drop.label;
      if ($("passengerNameInput")) $("passengerNameInput").value = state.passenger.name || "";
      if ($("passengerPhoneInput")) $("passengerPhoneInput").value = state.passenger.phone || "";
      state.booking.emptyPickupKm = estimateNearestOnlineDriverKm();
      
  
    // Multi-view SPA bottom-nav, back buttons & Android hardware back (v4.6)
    document.querySelectorAll(".bottom-nav-btn[data-nav-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchAppView(btn.dataset.navView);
      });
    });
    document.querySelectorAll("[data-nav-back]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (state.activeAppView && state.activeAppView !== "home") {
          try {
            if (history.state && history.state.appView && history.state.appView !== "home") {
              history.back();
              return;
            }
          } catch (_) {}
        }
        switchAppView(btn.dataset.navBack || "home", true);
      });
    });
    window.addEventListener("popstate", function (ev) {
      const v = ev && ev.state && ev.state.appView ? ev.state.appView : "home";
      switchAppView(v, true);
    });

    bindPassengerEvents();
      renderCurrentRole();
      initPassengerMap();
      state.bootComplete = true;

      // Auto-GPS is handled exclusively by autoDetectCustomerPickupGps() inside initPassengerMap()
    } else if (state.role === "driver") {
      bindDriverEvents();
      renderCurrentRole();
    } else if (state.role === "admin") {
      bindAdminEvents();
      renderCurrentRole();
    }

    bindCommunityContributionEvents();
    bindPrivacyModalEvents();

    const savedFb = loadJSON(STORAGE_KEYS.FIREBASE_CFG, null) || EMBEDDED_FIREBASE_CONFIG;
    if (savedFb) {
      if ($("firebaseConfigInput")) {
        $("firebaseConfigInput").value = JSON.stringify(savedFb, null, 2);
      }
      initFirebaseFromConfig(savedFb, true);
    }
  }

  // ===================== 15. COMMUNITY MAP CONTRIBUTIONS (PLACES & VILLAGE ROADS) =====================
  async function reverseGeocodePlaceArea(lat, lng) {
    try {
      const url =
        "https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&lat=" +
        encodeURIComponent(lat) +
        "&lon=" +
        encodeURIComponent(lng);
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) return "";
      const data = await res.json();
      const addr = (data && data.address) || {};
      const localPart =
        addr.village ||
        addr.hamlet ||
        addr.suburb ||
        addr.neighbourhood ||
        addr.town ||
        addr.city ||
        "";
      const districtPart = addr.state_district || addr.county || "";
      const statePart = addr.state || "";
      const parts = [];
      [localPart, districtPart, statePart].forEach(function (part) {
        const clean = String(part || "").trim();
        if (clean && parts.indexOf(clean) === -1) parts.push(clean);
      });
      const areaText = parts.join(", ");
      state.pendingPlaceArea = areaText;
      if ($("addPlaceAreaInput") && areaText) {
        $("addPlaceAreaInput").value = areaText;
      }
      if ($("addPlaceGpsStatus") && areaText) {
        $("addPlaceGpsStatus").textContent = t("gpsDetectedAreaStatus", { area: areaText });
      }
      return areaText;
    } catch (_) {
      return "";
    }
  }

  function updateAddPlaceCoordsUI(lat, lng, isRealGps) {
    state.pendingPlaceCoords = {
      lat: Number(Number(lat).toFixed(5)),
      lng: Number(Number(lng).toFixed(5)),
      isRealGps: Boolean(isRealGps)
    };
    if ($("addPlaceCoordsText")) {
      $("addPlaceCoordsText").innerHTML =
        renderWithIcons("[[pin]] " + state.pendingPlaceCoords.lat.toFixed(5) + ", " + state.pendingPlaceCoords.lng.toFixed(5));
    }
    reverseGeocodePlaceArea(state.pendingPlaceCoords.lat, state.pendingPlaceCoords.lng);
  }

  function isAtDefaultCenter(lat, lng) {
    return (
      Math.abs(Number(lat) - DEFAULT_CENTER.lat) < 0.0001 &&
      Math.abs(Number(lng) - DEFAULT_CENTER.lng) < 0.0001
    );
  }

  function openAddPlaceModal() {
    const modal = $("addPlaceModal");
    if (!modal) return;
    let initLat = DEFAULT_CENTER.lat;
    let initLng = DEFAULT_CENTER.lng;
    let initReal = false;
    if (state.role === "passenger" && state.booking && state.booking.pickup) {
      initLat = state.booking.pickup.lat;
      initLng = state.booking.pickup.lng;
      initReal = state.userPickedMapSpot && !isAtDefaultCenter(initLat, initLng);
    } else if (state.role === "driver") {
      const drv = getActiveDriver();
      if (drv && typeof drv.lat === "number" && typeof drv.lng === "number") {
        initLat = drv.lat;
        initLng = drv.lng;
        initReal = !isAtDefaultCenter(initLat, initLng);
      }
    }
    state.pendingPlaceArea = "";
    if ($("addPlaceAreaInput")) $("addPlaceAreaInput").value = "";
    state.pendingPlaceCoords = {
      lat: Number(Number(initLat).toFixed(5)),
      lng: Number(Number(initLng).toFixed(5)),
      isRealGps: initReal
    };
    if ($("addPlaceCoordsText")) {
      $("addPlaceCoordsText").innerHTML =
        renderWithIcons("[[pin]] " + state.pendingPlaceCoords.lat.toFixed(5) + ", " + state.pendingPlaceCoords.lng.toFixed(5));
    }
    if ($("addPlaceGpsStatus")) {
      $("addPlaceGpsStatus").textContent = t("detectingLiveGps");
    }
    modal.classList.remove("hidden");
    if ($("addPlaceNameInput")) $("addPlaceNameInput").focus();

    // Auto-fetch high-accuracy live GPS on modal open
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          const lat = Number(pos.coords.latitude.toFixed(5));
          const lng = Number(pos.coords.longitude.toFixed(5));
          updateAddPlaceCoordsUI(lat, lng, true);
        },
        function () {
          if (!isAtDefaultCenter(initLat, initLng)) {
            reverseGeocodePlaceArea(initLat, initLng);
          } else if ($("addPlaceGpsStatus")) {
            $("addPlaceGpsStatus").textContent = t("gpsTapMapHint");
          }
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else if (!isAtDefaultCenter(initLat, initLng)) {
      reverseGeocodePlaceArea(initLat, initLng);
    } else if ($("addPlaceGpsStatus")) {
      $("addPlaceGpsStatus").textContent = t("gpsTapMapHint");
    }
  }

  function closeAddPlaceModal() {
    if ($("addPlaceModal")) $("addPlaceModal").classList.add("hidden");
  }

  function updateRoadRecordBtnUI() {
    const btn = $("driverRecordRoadBtn");
    if (!btn) return;
    if (state.roadRecorder.active) {
      btn.classList.add("btn-recording-road");
      btn.innerHTML = renderWithIcons(t("stopRoadBtn", { n: state.roadRecorder.coords.length }));
    } else {
      btn.classList.remove("btn-recording-road");
      btn.innerHTML = renderWithIcons(t("recordRoadBtn"));
    }
  }

  function toggleRiderRoadRecording() {
    if (state.role !== "driver") return;
    const rec = state.roadRecorder;
    if (!rec.active) {
      if (!navigator.geolocation) {
        showToast(t("toastGpsFailed"));
        return;
      }
      rec.active = true;
      rec.coords = [];
      updateRoadRecordBtnUI();
      showToast(t("toastRoadRecStarted"));
      rec.watchId = navigator.geolocation.watchPosition(
        function (pos) {
          if (!rec.active) return;
          const lat = Number(pos.coords.latitude.toFixed(5));
          const lng = Number(pos.coords.longitude.toFixed(5));
          const last = rec.coords.length ? rec.coords[rec.coords.length - 1] : null;
          // Record every 15 meters (0.015 km)
          if (!last || haversineKm(last.lat, last.lng, lat, lng) >= 0.015) {
            rec.coords.push({ lat: lat, lng: lng });
            updateRoadRecordBtnUI();
            if (state.driverNav.lmap && typeof window.L !== "undefined" && rec.coords.length >= 2) {
              const latlngs = rec.coords.map(function (c) { return [c.lat, c.lng]; });
              if (!rec.liveLine) {
                rec.liveLine = window.L.polyline(latlngs, {
                  color: "#DC2626",
                  weight: 4,
                  opacity: 0.9,
                  dashArray: "6, 6"
                }).addTo(state.driverNav.lmap);
              } else {
                rec.liveLine.setLatLngs(latlngs);
              }
            }
          }
        },
        function () {},
        { enableHighAccuracy: true, maximumAge: 2000, timeout: 15000 }
      );
      return;
    }

    // Stop recording & save pending road
    rec.active = false;
    if (rec.watchId !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(rec.watchId);
      rec.watchId = null;
    }
    if (rec.liveLine && state.driverNav.lmap) {
      try { state.driverNav.lmap.removeLayer(rec.liveLine); } catch (_) {}
      rec.liveLine = null;
    }
    const recorded = rec.coords.slice();
    rec.coords = [];
    updateRoadRecordBtnUI();

    if (recorded.length < 2) {
      showToast(t("toastRoadTooShort"));
      return;
    }

    const inputName = window.prompt(t("promptRoadName"), "");
    const roadName =
      (inputName && inputName.trim()) ||
      "Village Road " + new Date().toISOString().slice(0, 10);
    const drv = getActiveDriver();
    const newRoad = {
      id: generateId("road"),
      name: roadName,
      coords: recorded,
      status: "pending",
      submittedBy: drv ? drv.name + " (" + drv.phone + ")" : "Rider",
      createdAt: Date.now()
    };
    state.customRoads.unshift(newRoad);
    persistAllLocal();
    syncDocToCloud("ziptoto_custom_roads", newRoad.id, newRoad);
    showToast(t("toastSubmittedApproval"));
  }

  function bindCommunityContributionEvents() {
    if ($("openAddPlaceBtn")) {
      $("openAddPlaceBtn").addEventListener("click", openAddPlaceModal);
    }
    if ($("closeAddPlaceModalBtn")) {
      $("closeAddPlaceModalBtn").addEventListener("click", closeAddPlaceModal);
    }
    if ($("addPlaceModal")) {
      $("addPlaceModal").addEventListener("click", function (e) {
        if (e.target === $("addPlaceModal")) closeAddPlaceModal();
      });
    }
    if ($("addPlaceUseGpsBtn")) {
      $("addPlaceUseGpsBtn").addEventListener("click", function () {
        if ($("addPlaceGpsStatus")) $("addPlaceGpsStatus").textContent = t("detectingLiveGps");
        detectUserGps(function (lat, lng) {
          updateAddPlaceCoordsUI(lat, lng, true);
        });
      });
    }
    if ($("addPlaceForm")) {
      $("addPlaceForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const name = ($("addPlaceNameInput").value || "").trim();
        const category = ($("addPlaceCategorySelect").value || "Landmark").trim();
        const areaText = (($("addPlaceAreaInput") && $("addPlaceAreaInput").value) || state.pendingPlaceArea || "").trim();
        if (!name) return;

        // Guard against submitting unverified DEFAULT_CENTER coordinates
        if (
          isAtDefaultCenter(state.pendingPlaceCoords.lat, state.pendingPlaceCoords.lng) &&
          !state.pendingPlaceCoords.isRealGps &&
          !state.userPickedMapSpot
        ) {
          showToast(t("toastAllowGpsOrTapMap"));
          return;
        }

        let submittedBy = "Customer";
        if (state.role === "driver") {
          const drv = getActiveDriver();
          submittedBy = drv ? "Rider: " + drv.name + " (" + drv.phone + ")" : "Rider";
        } else if (state.passenger && (state.passenger.name || state.passenger.phone)) {
          submittedBy = "Customer: " + (state.passenger.name || "User") + (state.passenger.phone ? " (" + state.passenger.phone + ")" : "");
        }
        const stop = {
          id: generateId("stop"),
          name: name,
          tag: areaText ? category + " • " + areaText : category,
          category: category,
          area: areaText,
          subtitle: areaText,
          lat: state.pendingPlaceCoords.lat,
          lng: state.pendingPlaceCoords.lng,
          status: "pending",
          submittedBy: submittedBy,
          createdAt: Date.now()
        };
        state.localStops.unshift(stop);
        persistAllLocal();
        syncDocToCloud("ziptoto_local_stops", stop.id, stop);
        $("addPlaceForm").reset();
        closeAddPlaceModal();
        showToast(t("toastSubmittedApproval"));
      });
    }
    if ($("driverRecordRoadBtn")) {
      $("driverRecordRoadBtn").addEventListener("click", toggleRiderRoadRecording);
    }
  }

  // ===================== 16. ORIGINAL ZIPTOTO PRIVACY POLICY & TERMS (EN / BN / HI) =====================
  const ZIPTOTO_LEGAL = {
    en: {
      updated: "Effective Date: 2026 • ZipToto Local Ride Platform",
      sections: [
        {
          title: "1. Information We Collect",
          body: "For Customers: Name, 10-digit mobile number, pickup and drop locations, live GPS coordinates during booking, and saved or community-submitted local places. For Riders: Name, mobile number, vehicle type/number, seat capacity, KYC selfie and ID photo, and live GPS location collected strictly when Go Online or an active trip is turned on."
        },
        {
          title: "2. How We Use Information",
          body: "We use your information strictly to match nearby riders, calculate transparent local fares and shortest routes, enable live trip tracking, power emergency SOS sharing, prevent fraud, and verify community-submitted local places and village roads. ZipToto does NOT sell your personal data to anyone and does NOT use your data for targeted advertising."
        },
        {
          title: "3. Information Sharing & Storage",
          body: "Only during an active ride, ZipToto shares the Customer's pickup point, drop point, and contact number with the assigned Rider, and shares the Rider's name, vehicle details, and live location with the Customer. Ride and profile data are stored securely using Google Firebase, while maps and local route calculations use OpenStreetMap and OSRM. Information may be disclosed only when legally required by Indian law or government authorities."
        },
        {
          title: "4. Rider & Customer Terms",
          body: "ZipToto is a local ride-booking technology platform operating on a 0% commission model. Riders operate independently and are solely responsible for holding valid driving licenses, vehicle documents, insurance, and following all local traffic rules. Users must be 18 years or older, or accompanied by an adult. Rider daily or weekly 0% pass recharges are verified via UTR, apply only to the registered Rider account, and are non-transferable once activated."
        },
        {
          title: "5. Data Retention, Account Deletion & User Rights",
          body: "We retain ride and KYC records only as long as necessary to operate the service and meet safety or legal obligations. Customers and Riders may request correction or complete deletion of their account, profile, or KYC data, or withdraw consent at any time by contacting ZipToto Support."
        },
        {
          title: "6. Support & Grievance Contact",
          body: "For account deletion, privacy questions, trip disputes, or grievance redressal, please reach our ZipToto Support & Grievance Desk:"
        }
      ]
    },
    bn: {
      updated: "কার্যকর তারিখ: 2026 • ZipToto লোকাল রাইড প্ল্যাটফর্ম",
      sections: [
        {
          title: "1. আমরা কী তথ্য সংগ্রহ করি",
          body: "কাস্টমারদের জন্য: নাম, 10 সংখ্যার মোবাইল নম্বর, পিকআপ ও ড্রপ লোকেশন, বুকিংয়ের সময় লাইভ GPS এবং সেভ করা বা কমিউনিটি থেকে পাঠানো লোকাল জায়গা। রাইডারদের জন্য: নাম, মোবাইল নম্বর, গাড়ির ধরন ও নম্বর, সিট সংখ্যা, KYC সেলফি ও আইডি ফটো এবং শুধুমাত্র Go Online বা অ্যাক্টিভ ট্রিপ চালু থাকলে লাইভ GPS লোকেশন।"
        },
        {
          title: "2. আমরা কীভাবে তথ্য ব্যবহার করি",
          body: "কাছাকাছি রাইডার ম্যাচ করা, স্বচ্ছ ভাড়া ও সবচেয়ে ছোট রুট নির্ণয়, লাইভ ট্রিপ ট্র্যাকিং, জরুরি SOS শেয়ারিং, প্রতারণা প্রতিরোধ এবং লোকাল জায়গা ও গ্রামের রাস্তা যাচাই করার জন্যই এই তথ্য ব্যবহার করা হয়। ZipToto কখনোই ইউজারের ব্যক্তিগত তথ্য বিক্রি করে না এবং টার্গেটেড বিজ্ঞাপনের জন্য ব্যবহার করে না।"
        },
        {
          title: "3. তথ্য শেয়ারিং ও সংরক্ষণ",
          body: "শুধুমাত্র অ্যাক্টিভ রাইড চলাকালীন কাস্টমারের পিকআপ/ড্রপ ও ফোন নম্বর নির্ধারিত রাইডারের সাথে এবং রাইডারের নাম, গাড়ির তথ্য ও লাইভ লোকেশন কাস্টমারের সাথে শেয়ার করা হয়। তথ্য নিরাপদে Google Firebase-এ সংরক্ষিত হয় এবং ম্যাপ ও রুটের জন্য OpenStreetMap ও OSRM ব্যবহৃত হয়। ভারতীয় আইন বা সরকারি কর্তৃপক্ষের বৈধ নির্দেশ ছাড়া কোনো তথ্য তৃতীয় পক্ষকে দেওয়া হয় না।"
        },
        {
          title: "4. রাইডার ও কাস্টমার শর্তাবলী",
          body: "ZipToto একটি 0% কমিশন লোকাল রাইড-বুকিং প্রযুক্তি প্ল্যাটফর্ম। বৈধ ড্রাইভিং লাইসেন্স, গাড়ির কাগজপত্র, ইনস্যুরেন্স এবং ট্রাফিক আইন মেনে চলার সম্পূর্ণ দায়িত্ব রাইডারের। ইউজারদের বয়স 18 বছর বা তার বেশি হতে হবে, অথবা অভিভাবকের সাথে থাকতে হবে। রাইডারদের দৈনিক বা সাপ্তাহিক 0% পাস রিচার্জ UTR যাচাইয়ের পর চালু হয় এবং তা অন্য অ্যাকাউন্টে হস্তান্তরযোগ্য নয়।"
        },
        {
          title: "5. তথ্য সংরক্ষণ, অ্যাকাউন্ট ডিলিট ও ইউজারের অধিকার",
          body: "সার্ভিস পরিচালনা ও নিরাপত্তার প্রয়োজনেই কেবল রাইড ও KYC তথ্য সংরক্ষণ করা হয়। যেকোনো কাস্টমার বা রাইডার যেকোনো সময় ZipToto সাপোর্টে যোগাযোগ করে নিজের অ্যাকাউন্ট বা KYC তথ্য মুছে ফেলা, সংশোধন করা বা সম্মতি প্রত্যাহার করার অনুরোধ করতে পারেন।"
        },
        {
          title: "6. সাপোর্ট ও অভিযোগ যোগাযোগ",
          body: "অ্যাকাউন্ট ডিলিট, প্রাইভেসি সংক্রান্ত প্রশ্ন বা যেকোনো অভিযোগের জন্য ZipToto সাপোর্ট ও গ্রিভান্স ডেস্কে যোগাযোগ করুন:"
        }
      ]
    },
    hi: {
      updated: "प्रभावी तिथि: 2026 • ZipToto लोकल राइड प्लेटफॉर्म",
      sections: [
        {
          title: "1. हम कौन सी जानकारी एकत्र करते हैं",
          body: "ग्राहकों के लिए: नाम, 10 अंकों का मोबाइल नंबर, पिकअप और ड्रॉप लोकेशन, बुकिंग के दौरान लाइव GPS, और सेव या सबमिट की गई लोकल जगहें। राइडरों के लिए: नाम, मोबाइल नंबर, वाहन का प्रकार और नंबर, सीट क्षमता, KYC सेल्फी और आईडी फोटो, तथा केवल Go Online या एक्टिव ट्रिप चालू होने पर लाइव GPS लोकेशन।"
        },
        {
          title: "2. हम जानकारी का उपयोग कैसे करते हैं",
          body: "जानकारी का उपयोग केवल पास के राइडर से मैच करने, सही किराया और सबसे छोटा रूट निकालने, लाइव ट्रिप ट्रैकिंग, आपातकालीन SOS शेयरिंग, धोखाधड़ी रोकने और लोकल जगहों व गांव के रास्तों को सत्यापित करने के लिए किया जाता है। ZipToto आपका व्यक्तिगत डेटा कभी नहीं बेचता और न ही टारगेटेड विज्ञापनों के लिए उपयोग करता है।"
        },
        {
          title: "3. जानकारी साझा करना और स्टोरेज",
          body: "केवल एक्टिव राइड के दौरान ग्राहक का पिकअप/ड्रॉप और मोबाइल नंबर असाइन किए गए राइडर के साथ, और राइडर का नाम, वाहन विवरण व लाइव लोकेशन ग्राहक के साथ साझा किया जाता है। डेटा सुरक्षित रूप से Google Firebase में स्टोर होता है तथा मैप व रूटिंग के लिए OpenStreetMap और OSRM का उपयोग होता है। भारतीय कानून या सरकारी आदेश के अलावा कोई जानकारी साझा नहीं की जाती।"
        },
        {
          title: "4. राइडर और ग्राहक नियम",
          body: "ZipToto 0% कमीशन मॉडल पर आधारित एक लोकल राइड-बुकिंग टेक्नोलॉजी प्लेटफॉर्म है। वैध ड्राइविंग लाइसेंस, वाहन के कागजात, बीमा और ट्रैफिक नियमों का पालन करने की पूरी जिम्मेदारी राइडर की है। उपयोगकर्ता की आयु 18 वर्ष या उससे अधिक होनी चाहिए, या वयस्क के साथ होना चाहिए। राइडर के दैनिक/साप्ताहिक 0% पास रिचार्ज UTR सत्यापन के बाद सक्रिय होते हैं और गैर-हस्तांतरणीय हैं।"
        },
        {
          title: "5. डेटा रिटेंशन, अकाउंट डिलीट और यूजर अधिकार",
          body: "हम राइड और KYC रिकॉर्ड केवल सेवा संचालन और सुरक्षा आवश्यकताओं के लिए रखते हैं। कोई भी ग्राहक या राइडर किसी भी समय ZipToto सपोर्ट से संपर्क करके अपना अकाउंट या KYC डेटा हटाने, सुधारने या सहमति वापस लेने का अनुरोध कर सकता है।"
        },
        {
          title: "6. सपोर्ट और शिकायत संपर्क",
          body: "अकाउंट डिलीट करने, प्राइवेसी से जुड़े सवालों या किसी भी शिकायत के लिए कृपया ZipToto सपोर्ट और शिकायत डेस्क से संपर्क करें:"
        }
      ]
    }
  };

  function renderPrivacyModalContent() {
    const bodyEl = $("privacyModalBody");
    if (!bodyEl) return;
    const langKey = ZIPTOTO_LEGAL[state.lang] ? state.lang : "en";
    const doc = ZIPTOTO_LEGAL[langKey];
    const contactVal = (state.config && state.config.supportContact) || "Phone / WhatsApp: +91-9239413517 • Email: support@ziptoto.in";
    bodyEl.innerHTML =
      '<div class="helper-text mb-8">' + escapeHtml(doc.updated) + "</div>" +
      doc.sections
        .map(function (sec, idx) {
          const extra =
            idx === doc.sections.length - 1
              ? '<div class="legal-contact-box">' + escapeHtml(contactVal) + "</div>"
              : "";
          return (
            '<div class="legal-section">' +
            "<h4>" + escapeHtml(sec.title) + "</h4>" +
            "<p>" + escapeHtml(sec.body) + "</p>" +
            extra +
            "</div>"
          );
        })
        .join("");
  }

  function openPrivacyModal() {
    renderPrivacyModalContent();
    if ($("privacyTermsModal")) $("privacyTermsModal").classList.remove("hidden");
  }

  function closePrivacyModal() {
    if ($("privacyTermsModal")) $("privacyTermsModal").classList.add("hidden");
  }

  function bindPrivacyModalEvents() {
    if ($("openPrivacyModalBtn")) {
      $("openPrivacyModalBtn").addEventListener("click", openPrivacyModal);
    }
    if ($("regReadTermsBtn")) {
      $("regReadTermsBtn").addEventListener("click", function (e) {
        e.preventDefault();
        openPrivacyModal();
      });
    }
    if ($("closePrivacyModalBtn")) {
      $("closePrivacyModalBtn").addEventListener("click", closePrivacyModal);
    }
    if ($("closePrivacyModalBottomBtn")) {
      $("closePrivacyModalBottomBtn").addEventListener("click", closePrivacyModal);
    }
    if ($("privacyTermsModal")) {
      $("privacyTermsModal").addEventListener("click", function (e) {
        if (e.target === $("privacyTermsModal")) closePrivacyModal();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
