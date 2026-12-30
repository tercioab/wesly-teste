/* Mapa do ripador: endereços originais -> cópias locais deste clone. */
(function () {
  var MAP = {"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css": "assets/13_all.min.css", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-brands-400.ttf": "assets/22_fa-brands-400.ttf", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-brands-400.woff2": "assets/21_fa-brands-400.woff2", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-regular-400.ttf": "assets/27_fa-regular-400.ttf", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-regular-400.woff2": "assets/28_fa-regular-400.woff2", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-solid-900.ttf": "assets/32_fa-solid-900.ttf", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-solid-900.woff2": "assets/31_fa-solid-900.woff2", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-v4compatibility.ttf": "assets/29_fa-v4compatibility.ttf", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-v4compatibility.woff2": "assets/30_fa-v4compatibility.woff2", "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap": "assets/25_css2.css", "https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap": "assets/26_css2.css", "https://fonts.gstatic.com/s/montserrat/v31/JTUQjIg1_i6t8kCHKm459WxRxC7mw9c.woff2": "assets/36_JTUQjIg1_i6t8kCHKm459WxRxC7mw9c.woff2", "https://fonts.gstatic.com/s/montserrat/v31/JTUQjIg1_i6t8kCHKm459WxRxi7mw9c.woff2": "assets/34_JTUQjIg1_i6t8kCHKm459WxRxi7mw9c.woff2", "https://fonts.gstatic.com/s/montserrat/v31/JTUQjIg1_i6t8kCHKm459WxRxy7mw9c.woff2": "assets/41_JTUQjIg1_i6t8kCHKm459WxRxy7mw9c.woff2", "https://fonts.gstatic.com/s/montserrat/v31/JTUQjIg1_i6t8kCHKm459WxRyS7m.woff2": "assets/40_JTUQjIg1_i6t8kCHKm459WxRyS7m.woff2", "https://fonts.gstatic.com/s/montserrat/v31/JTUQjIg1_i6t8kCHKm459WxRzS7mw9c.woff2": "assets/39_JTUQjIg1_i6t8kCHKm459WxRzS7mw9c.woff2", "https://fonts.gstatic.com/s/montserrat/v31/JTUSjIg1_i6t8kCHKm459W1hyzbi.woff2": "assets/38_JTUSjIg1_i6t8kCHKm459W1hyzbi.woff2", "https://fonts.gstatic.com/s/montserrat/v31/JTUSjIg1_i6t8kCHKm459WRhyzbi.woff2": "assets/37_JTUSjIg1_i6t8kCHKm459WRhyzbi.woff2", "https://fonts.gstatic.com/s/montserrat/v31/JTUSjIg1_i6t8kCHKm459WZhyzbi.woff2": "assets/35_JTUSjIg1_i6t8kCHKm459WZhyzbi.woff2", "https://fonts.gstatic.com/s/montserrat/v31/JTUSjIg1_i6t8kCHKm459Wdhyzbi.woff2": "assets/47_JTUSjIg1_i6t8kCHKm459Wdhyzbi.woff2", "https://fonts.gstatic.com/s/montserrat/v31/JTUSjIg1_i6t8kCHKm459Wlhyw.woff2": "assets/42_JTUSjIg1_i6t8kCHKm459Wlhyw.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqW106F15M.woff2": "assets/50_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqW106F15M.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWt06F15M.woff2": "assets/51_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWt06F15M.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWtE6F15M.woff2": "assets/48_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWtE6F15M.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWtU6F15M.woff2": "assets/43_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWtU6F15M.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWtk6F15M.woff2": "assets/49_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWtk6F15M.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWu06F15M.woff2": "assets/44_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWu06F15M.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWuU6F.woff2": "assets/54_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWuU6F.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWuk6F15M.woff2": "assets/45_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWuk6F15M.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWvU6F15M.woff2": "assets/46_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWvU6F15M.woff2", "https://fonts.gstatic.com/s/opensans/v44/memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWxU6F15M.woff2": "assets/53_memtYaGs126MiZpBA-UFUIcVXSCEkx2cmqvXlWqWxU6F15M.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTS-muw.woff2": "assets/59_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTS-muw.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTS2mu1aB.woff2": "assets/57_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTS2mu1aB.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSCmu1aB.woff2": "assets/63_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSCmu1aB.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSGmu1aB.woff2": "assets/61_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSGmu1aB.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSKmu1aB.woff2": "assets/60_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSKmu1aB.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSOmu1aB.woff2": "assets/52_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSOmu1aB.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSumu1aB.woff2": "assets/55_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSumu1aB.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSymu1aB.woff2": "assets/56_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTSymu1aB.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTUGmu1aB.woff2": "assets/58_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTUGmu1aB.woff2", "https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTVOmu1aB.woff2": "assets/62_memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTVOmu1aB.woff2", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/capa1.webp": "assets/33_capa1.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/capa2.webp": "assets/23_capa2.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/capa3.webp": "assets/20_capa3.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/capa4.webp": "assets/24_capa4.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/h1.webp": "assets/9_h1.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/h2.jpg": "assets/14_h2.jpg", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/h3.jpg": "assets/17_h3.jpg", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/h4.jpg": "assets/15_h4.jpg", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/icon_facebook.svg": "assets/6_icon_facebook.svg", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/icon_lupa.png": "assets/2_icon_lupa.png", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/icon_menu.png": "assets/3_icon_menu.png", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/m1.webp": "assets/4_m1.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/m2.webp": "assets/5_m2.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/m3.webp": "assets/7_m3.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/m4.webp": "assets/8_m4.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/m5.jpg": "assets/18_m5.jpg", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/m6.jpg": "assets/11_m6.jpg", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/thumb.webp?v=3": "assets/10_thumb.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/assets/thumb3.webp?v=3": "assets/1_thumb3.webp", "https://origemsaudavel.com/home/mgid2/memo/wrn-mm0112/vsI/prelander-1/style.css": "assets/12_style.css", "https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092": "assets/16_vce701823e78c4301a35b7e07294d87301792088814092.js"};
  var ORIGIN = "https://origemsaudavel.com";
  var here = document.currentScript && document.currentScript.src;
  var root = here ? here.replace(/assets\/[^\/]*$/, '') : '';

  function local(value) {
    if (value == null) return null;
    var text = String(value);
    if (!text || /^(data|blob|javascript):/i.test(text)) return null;
    var url;
    try { url = new URL(text, location.href); } catch (e) { return null; }
    var key = url.href.split('#')[0];
    var hit = MAP[key];
    if (!hit && url.origin === location.origin && ORIGIN) {
      // Built from location: on the original site that was its own host.
      hit = MAP[ORIGIN + url.pathname + url.search];
    }
    if (!hit && url.protocol === 'http:') hit = MAP['https:' + key.slice(5)];
    return hit ? root + hit : null;
  }

  var nativeFetch = window.fetch;
  if (nativeFetch) {
    window.fetch = function (input, init) {
      try {
        var isRequest = typeof Request !== 'undefined' && input instanceof Request;
        var method = ((init && init.method) || (isRequest && input.method) || 'GET').toUpperCase();
        var target = method === 'GET' || method === 'HEAD' ? local(isRequest ? input.url : input) : null;
        if (target) input = isRequest ? new Request(target, input) : target;
      } catch (e) {}
      return nativeFetch.call(this, input, init);
    };
  }

  var open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    try {
      var target = /^(GET|HEAD)$/i.test(method) ? local(url) : null;
      if (target) arguments[1] = target;
    } catch (e) {}
    return open.apply(this, arguments);
  };

  function hook(proto, prop) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, prop);
    if (!d || !d.set || !d.configurable) return;
    Object.defineProperty(proto, prop, {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (value) { d.set.call(this, local(value) || value); }
    });
  }
  hook(window.HTMLImageElement && HTMLImageElement.prototype, 'src');
  hook(window.HTMLMediaElement && HTMLMediaElement.prototype, 'src');
  hook(window.HTMLSourceElement && HTMLSourceElement.prototype, 'src');
  hook(window.HTMLScriptElement && HTMLScriptElement.prototype, 'src');
  hook(window.HTMLLinkElement && HTMLLinkElement.prototype, 'href');

  var setAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (/^(src|href|poster)$/i.test(name) && this.tagName !== 'A') {
      var target = local(value);
      if (target) value = target;
    }
    return setAttribute.call(this, name, value);
  };
})();
