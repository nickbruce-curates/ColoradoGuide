// Connects the guide's paywall to Apple In-App Purchase (StoreKit 2) inside the iOS app. Version 2.0 pricing (Nick, Dec 11, 2026):
// guide and quizzes $4.99 (existing product), wine $2.99, guide and wine $6.99, everything $10.99, all access every 3, 6 or 12 months.
// Create these product IDs in App Store Connect before submitting 2.0, and test every one in the sandbox.
(function(){
  var cap=window.Capacitor; if(!cap||!cap.isNativePlatform||!cap.isNativePlatform())return;
  var NP=cap.Plugins&&cap.Plugins.NativePurchases; if(!NP)return;
  var PIDS={guide:'com.nicksellsdenver.coguide.fullguide',wine:'com.nicksellsdenver.coguide.wine',both:'com.nicksellsdenver.coguide.guidewine',all:'com.nicksellsdenver.coguide.everything'};
  var SIDS={sub3:'com.nicksellsdenver.coguide.allaccess.3m',sub6:'com.nicksellsdenver.coguide.allaccess.6m',sub12:'com.nicksellsdenver.coguide.allaccess.12m'};
  function list(t){return NP.getPurchases({productType:t}).then(function(r){return (r&&r.purchases)||[]}).catch(function(){return []})}
  function active(p){if(p.isActive===true)return true;if(p.isActive===false)return false;var e=p.expirationDate||p.expiresDate;return e?new Date(e)>new Date():true}
  function save(k,v){try{if(v)localStorage.setItem(k,'true')}catch(e){}}
  function ents(){return Promise.all([list('inapp'),list('subs')]).then(function(r){
    var ids={};r[0].forEach(function(p){ids[p.productIdentifier]=1});
    var subIds=[SIDS.sub3,SIDS.sub6,SIDS.sub12],sub=r[1].some(function(p){return subIds.indexOf(p.productIdentifier)>-1&&active(p)});
    var all=!!(sub||ids[PIDS.all]),e={guide:!!(all||ids[PIDS.guide]||ids[PIDS.both]),wine:!!(all||ids[PIDS.wine]||ids[PIDS.both]),all:all,sub:sub};
    save('ng-unlocked',e.guide);save('ng-wine',e.wine);save('ng-all',e.all);return e})}
  window.Store={prices:{},ents:ents,
    buy:function(k){var s=SIDS[k];return NP.purchaseProduct({productIdentifier:s||PIDS[k],productType:s?'subs':'inapp'}).then(ents)},
    restore:function(){return NP.restorePurchases().then(ents)},
    redeem:function(){return NP.presentOfferCodeRedeemSheet()}};
  function price(k,id,t){NP.getProduct({productIdentifier:id,productType:t}).then(function(r){var p=r&&(r.product||r);if(p&&p.priceString){window.Store.prices[k]=p.priceString;if(k==='guide')window.GUIDE_PRICE=p.priceString}}).catch(function(){})}
  Object.keys(PIDS).forEach(function(k){price(k,PIDS[k],'inapp')});Object.keys(SIDS).forEach(function(k){price(k,SIDS[k],'subs')});
  // Older code paths still call these
  window.GuideStore={owned:function(){return ents().then(function(e){return e.guide})},buy:function(){return window.Store.buy('guide').then(function(e){return e.guide})},restore:function(){return window.Store.restore().then(function(e){return e.guide})},redeem:function(){return NP.presentOfferCodeRedeemSheet()}};
  window.WineStore={owned:function(){return ents().then(function(e){return e.wine})},buy:function(){return window.Store.buy('wine').then(function(e){return e.wine})},restore:function(){return window.Store.restore().then(function(e){return e.wine})}};
  // Open the market page when someone taps a Monday alert
  var LN=cap.Plugins.LocalNotifications;
  if(LN&&LN.addListener)LN.addListener('localNotificationActionPerformed',function(a){var h=a&&a.notification&&a.notification.extra&&a.notification.extra.hash;if(h)location.hash=h});
})();
