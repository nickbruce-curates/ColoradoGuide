// Connects the guide's paywall to Apple In-App Purchase (StoreKit 2) inside the iOS app.
(function(){
  var cap=window.Capacitor; if(!cap||!cap.isNativePlatform||!cap.isNativePlatform())return;
  var NP=cap.Plugins&&cap.Plugins.NativePurchases; if(!NP)return;
  var ID='com.nicksellsdenver.coguide.fullguide';
  function owned(){return NP.getPurchases({productType:'inapp'}).then(function(r){return (r.purchases||[]).some(function(p){return p.productIdentifier===ID})}).catch(function(){return false})}
  window.GuideStore={
    owned:owned,
    buy:function(){return NP.purchaseProduct({productIdentifier:ID,productType:'inapp'}).then(owned)},
    restore:function(){return NP.restorePurchases().then(owned)},
    redeem:function(){return NP.presentOfferCodeRedeemSheet()}
  };
  NP.getProduct({productIdentifier:ID,productType:'inapp'}).then(function(r){var p=r&&(r.product||r);if(p&&p.priceString)window.GUIDE_PRICE=p.priceString}).catch(function(){});
  // Open the market page when someone taps a Monday alert
  var LN=cap.Plugins.LocalNotifications;
  if(LN&&LN.addListener)LN.addListener('localNotificationActionPerformed',function(a){var h=a&&a.notification&&a.notification.extra&&a.notification.extra.hash;if(h)location.hash=h});
})();
