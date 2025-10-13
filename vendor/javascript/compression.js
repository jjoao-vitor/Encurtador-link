// compression@1.8.1 downloaded from https://ga.jspm.io/npm:compression@1.8.1/index.js

import*as e from"negotiator";import*as t from"safe-buffer";import*as r from"bytes";import*as a from"compressible";import*as n from"debug";import*as i from"on-headers";import*as o from"vary";import*as f from"zlib";var s=e;try{"default"in e&&(s=e.default)}catch(e){}var l=t;try{"default"in t&&(l=t.default)}catch(e){}var c=r;try{"default"in r&&(c=r.default)}catch(e){}var d=a;try{"default"in a&&(d=a.default)}catch(e){}var u=n;try{"default"in n&&(u=n.default)}catch(e){}var v=i;try{"default"in i&&(v=i.default)}catch(e){}var h=o;try{"default"in o&&(h=o.default)}catch(e){}var p=f;try{"default"in f&&(p=f.default)}catch(e){}var m={};var g=s;var y=l.Buffer;var b=c;var C=d;var H=u("compression");var z=v;var w=h;var B=p;m=T;m.filter=x;var A="createBrotliCompress"in B;var E=/(?:^|,)\s*?no-transform\s*?(?:,|$)/;var L=A?["br","gzip","deflate","identity"]:["gzip","deflate","identity"];var O=A?["br","gzip"]:["gzip"];var D=["gzip","deflate","identity","br"];
/**
 * Compress response data with gzip / deflate.
 *
 * @param {Object} [options]
 * @return {Function} middleware
 * @public
 */function T(e){var t=e||{};var r={};if(A){Object.assign(r,t.brotli);var a={};a[B.constants.BROTLI_PARAM_QUALITY]=4;r.params=Object.assign(a,r.params)}var n=t.filter||x;var i=b.parse(t.threshold);var o=t.enforceEncoding||"identity";i==null&&(i=1024);return function(e,a,f){var s=false;var l;var c=[];var d;var u=a.end;var v=a.on;var h=a.write;a.flush=function(){d&&d.flush()};a.write=function(e,t){if(s)return false;S(a)||this.writeHead(this.statusCode);return d?d.write(R(e,t)):h.call(this,e,t)};a.end=function(e,t){if(s)return false;if(!S(a)){this.getHeader("Content-Length")||(l=j(e,t));this.writeHead(this.statusCode)}if(!d)return u.call(this,e,t);s=true;return e?d.end(R(e,t)):d.end()};a.on=function(e,t){if(!c||e!=="drain")return v.call(this,e,t);if(d)return d.on(e,t);c.push([e,t]);return this};function p(e){H("no compression: %s",e);_(a,v,c);c=null}z(a,(function(){if(n(e,a))if(I(e,a)){w(a,"Accept-Encoding");if(Number(a.getHeader("Content-Length"))<i||l<i)p("size below threshold");else{var f=a.getHeader("Content-Encoding")||"identity";if(f==="identity")if(e.method!=="HEAD"){var s=new g(e);var m=s.encoding(L,O);e.headers["accept-encoding"]||D.indexOf(o)===-1||(m=o);if(m&&m!=="identity"){H("%s compression",m);d=m==="gzip"?B.createGzip(t):m==="br"?B.createBrotliCompress(r):B.createDeflate(t);_(d,d.on,c);a.setHeader("Content-Encoding",m);a.removeHeader("Content-Length");d.on("data",(function(e){h.call(a,e)===false&&d.pause()}));d.on("end",(function(){u.call(a)}));v.call(a,"drain",(function(){d.resume()}))}else p("not acceptable")}else p("HEAD request");else p("already encoded")}}else p("no transform");else p("filtered")}));f()}}function _(e,t,r){for(var a=0;a<r.length;a++)t.apply(e,r[a])}function j(e,t){return e?y.isBuffer(e)?e.length:y.byteLength(e,t):0}function x(e,t){var r=t.getHeader("Content-Type");if(r===void 0||!C(r)){H("%s not compressible",r);return false}return true}function I(e,t){var r=t.getHeader("Cache-Control");return!r||!E.test(r)}function R(e,t){return y.isBuffer(e)?e:y.from(e,t)}
/**
 * Determine if the response headers have been sent.
 *
 * @param {object} res
 * @returns {boolean}
 * @private
 */function S(e){return typeof e.headersSent!=="boolean"?Boolean(e._header):e.headersSent}var q=m;const G=m.filter;export{q as default,G as filter};

