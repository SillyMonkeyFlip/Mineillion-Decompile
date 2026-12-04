// eslint-disable-next-line no-unused-vars,no-undef
var yvapPlayerRender = o2PlayerRender = function(bid) {

  function initPlayer() {
    var targetNodeId = bid.adUnitCode.replace(/(.*\/)*/, '') || '';
    // eslint-disable-next-line no-new
    new YVAP({
      id: targetNodeId,
      player: {
        type: 'Outstream',
        controls: true,
        height: bid.height,
        width: bid.width
      },
      ads: {
        adTagXml: bid.vastXml
      }
    });
  }

  if (window.YVAP) {
    initPlayer();
    return;
  }

  var script = document.createElement('script');
  script.src = '_ext/s.yimg.com/kp/yvap/1.9.0/yvap.js';
  script.async = true;
  script.onload = function() {
    initPlayer();
  };
  script.onerror = function() {
    console.error('[Yahoo ADS bid adapter]: Outstream renderer script failed to load.');
  };
  var firstScript = document.getElementsByTagName('script')[0];
  firstScript.parentNode.insertBefore(script, firstScript);
};
