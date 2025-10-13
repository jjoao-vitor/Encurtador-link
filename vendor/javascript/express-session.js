// express-session@1.18.2 downloaded from https://ga.jspm.io/npm:express-session@1.18.2/index.js

import*as e from"safe-buffer";import*as s from"cookie";import*as r from"crypto";import*as i from"debug";import*as n from"depd";import*as o from"on-headers";import*as t from"parseurl";import*as a from"cookie-signature";import*as u from"uid-safe";import{_ as c,a as f,b as l}from"./_/D3AKUwbl.js";import*as d from"util";import v from"process";import"events";var p=d;try{"default"in d&&(p=d.default)}catch(e){}var h={};var y=v;var g=c;var m=p;var k=typeof setImmediate==="function"?y.nextTick:function(e){y.nextTick(e.bind.apply(e,arguments))};h=b;function b(){g.call(this);this.sessions=Object.create(null)}m.inherits(b,g);
/**
 * Get all active sessions.
 *
 * @param {function} callback
 * @public
 */b.prototype.all=function(e){var s=Object.keys(this.sessions);var r=Object.create(null);for(var i=0;i<s.length;i++){var n=s[i];var o=D.call(this,n);o&&(r[n]=o)}e&&k(e,null,r)};
/**
 * Clear all sessions.
 *
 * @param {function} callback
 * @public
 */b.prototype.clear=function(e){this.sessions=Object.create(null);e&&k(e)};
/**
 * Destroy the session associated with the given session ID.
 *
 * @param {string} sessionId
 * @public
 */b.prototype.destroy=function(e,s){delete this.sessions[e];s&&k(s)};
/**
 * Fetch session by the given session ID.
 *
 * @param {string} sessionId
 * @param {function} callback
 * @public
 */b.prototype.get=function(e,s){k(s,null,D.call(this,e))};
/**
 * Commit the given session associated with the given sessionId to the store.
 *
 * @param {string} sessionId
 * @param {object} session
 * @param {function} callback
 * @public
 */b.prototype.set=function(e,s,r){this.sessions[e]=JSON.stringify(s);r&&k(r)};
/**
 * Get number of active sessions.
 *
 * @param {function} callback
 * @public
 */b.prototype.length=function(e){this.all((function(s,r){if(s)return e(s);e(null,Object.keys(r).length)}))};
/**
 * Touch the given session object associated with the given session ID.
 *
 * @param {string} sessionId
 * @param {object} session
 * @param {function} callback
 * @public
 */b.prototype.touch=function(e,s,r){var i=D.call(this,e);if(i){i.cookie=s.cookie;this.sessions[e]=JSON.stringify(i)}r&&k(r)};function D(e){var s=this.sessions[e];if(s){s=JSON.parse(s);if(s.cookie){var r=typeof s.cookie.expires==="string"?new Date(s.cookie.expires):s.cookie.expires;if(r&&r<=Date.now()){delete this.sessions[e];return}}return s}}var I=h;var w=e;try{"default"in e&&(w=e.default)}catch(e){}var S=s;try{"default"in s&&(S=s.default)}catch(e){}var x=r;try{"default"in r&&(x=r.default)}catch(e){}var O=i;try{"default"in i&&(O=i.default)}catch(e){}var C=n;try{"default"in n&&(C=n.default)}catch(e){}var j=o;try{"default"in o&&(j=o.default)}catch(e){}var N=t;try{"default"in t&&(N=t.default)}catch(e){}var T=a;try{"default"in a&&(T=a.default)}catch(e){}var q=u;try{"default"in u&&(q=u.default)}catch(e){}var A={};var E=v;var H=w.Buffer;var z=S;var J=x;var M=O("express-session");var _=C("express-session");var B=j;var L=N;var U=T;var P=q.sync;var W=f;var F=I;var G=l;var K=c;var Q="production";A=A=X;A.Store=K;A.Cookie=W;A.Session=G;A.MemoryStore=F;var R="Warning: connect.session() MemoryStore is not\ndesigned for a production environment, as it will leak\nmemory, and will not scale past a single process.";var V=typeof setImmediate==="function"?E.nextTick:function(e){E.nextTick(e.bind.apply(e,arguments))};
/**
 * Setup session store with the given `options`.
 *
 * @param {Object} [options]
 * @param {Object} [options.cookie] Options for cookie
 * @param {Function} [options.genid]
 * @param {String} [options.name=connect.sid] Session ID cookie name
 * @param {Boolean} [options.proxy]
 * @param {Boolean} [options.resave] Resave unmodified sessions back to the store
 * @param {Boolean} [options.rolling] Enable/disable rolling session expiration
 * @param {Boolean} [options.saveUninitialized] Save uninitialized sessions to the store
 * @param {String|Array} [options.secret] Secret for signing session ID
 * @param {Object} [options.store=MemoryStore] Session store
 * @param {String} [options.unset]
 * @return {Function} middleware
 * @public
 */function X(e){var s=e||{};var r=s.cookie||{};var i=s.genid||Y;var n=s.name||s.key||"connect.sid";var o=s.store||new F;var t=s.proxy;var a=s.resave;var u=Boolean(s.rolling);var c=s.saveUninitialized;var f=s.secret;if(typeof i!=="function")throw new TypeError("genid option must be a function");if(a===void 0){_("undefined resave option; provide resave option");a=true}if(c===void 0){_("undefined saveUninitialized option; provide saveUninitialized option");c=true}if(s.unset&&s.unset!=="destroy"&&s.unset!=="keep")throw new TypeError('unset option must be "destroy" or "keep"');var l=s.unset==="destroy";if(Array.isArray(f)&&f.length===0)throw new TypeError("secret option array must contain one or more strings");f&&!Array.isArray(f)&&(f=[f]);f||_("req.secret; provide secret option");Q==="production"&&o instanceof F&&console.warn(R);o.generate=function(e){e.sessionID=i(e);e.session=new G(e);e.session.cookie=new W(r);r.secure==="auto"&&(e.session.cookie.secure=ee(e,t))};var d=typeof o.touch==="function";var v=true;o.on("disconnect",(function(){v=false}));o.on("connect",(function(){v=true}));return function(e,s,i){if(e.session)i();else if(v){var p=L.original(e).pathname||"/";if(p.indexOf(r.path||"/")===0)if(f||e.secret){var h=f||[e.secret];var y;var g;var m;var k=false;e.sessionStore=o;var b=e.sessionID=Z(e,n,h);B(s,(function(){if(e.session){if(E(e))if(!e.session.cookie.secure||ee(e,t)){if(!k){e.session.touch();k=true}try{se(s,n,e.sessionID,h[0],e.session.cookie.data)}catch(e){V(i,e)}}else M("not secured")}else M("no session")}));var D=s.end;var I=s.write;var w=false;s.end=function(r,n){if(w)return false;w=true;var t;var a=true;function u(){if(a){t=D.call(s,r,n);a=false}else D.call(s)}function c(){if(!a)return t;s._header||s._implicitHeader();if(r==null){t=true;return t}var e=Number(s.getHeader("Content-Length"));if(!isNaN(e)&&e>0){r=H.isBuffer(r)?r:H.from(r,n);n=void 0;if(r.length!==0){M("split response");t=I.call(s,r.slice(0,r.length-1));r=r.slice(r.length-1,r.length);return t}}t=I.call(s,r,n);a=false;return t}if(T(e)){M("destroying");o.destroy(e.sessionID,(function(e){e&&V(i,e);M("destroyed");u()}));return c()}if(!e.session){M("no session");return D.call(s,r,n)}if(!k){e.session.touch();k=true}if(q(e)){e.session.save((function(e){e&&V(i,e);u()}));return c()}if(d&&A(e)){M("touching");o.touch(e.sessionID,e.session,(function(e){e&&V(i,e);M("touched");u()}));return c()}return D.call(s,r,n)};if(e.sessionID){M("fetching %s",e.sessionID);o.get(e.sessionID,(function(s,r){if(s&&s.code!=="ENOENT"){M("error %j",s);i(s)}else{try{if(s||!r){M("no session found");S()}else{M("session found");x(e,r)}}catch(e){i(e);return}i()}}))}else{M("no SID sent, generating session");S();i()}}else i(new Error("secret option required for sessions"));else{M("pathname mismatch");i()}}else{M("store is disconnected");i()}function S(){o.generate(e);g=e.sessionID;y=$(e.session);C(e.session)}function x(e,s){o.createSession(e,s);g=e.sessionID;y=$(s);a||(m=y);C(e.session)}function O(s,r){return function(){e.session!==s&&C(e.session);r.apply(this,arguments)}}function C(e){var s=e.reload;var r=e.save;function i(e){M("reloading %s",this.id);s.call(this,O(this,e))}function n(){M("saving %s",this.id);m=$(this);r.apply(this,arguments)}Object.defineProperty(e,"reload",{configurable:true,enumerable:false,value:i,writable:true});Object.defineProperty(e,"save",{configurable:true,enumerable:false,value:n,writable:true})}function j(e){return g!==e.id||y!==$(e)}function N(e){return g===e.id&&m===$(e)}function T(e){return e.sessionID&&l&&e.session==null}function q(e){if(typeof e.sessionID!=="string"){M("session ignored because of bogus req.sessionID %o",e.sessionID);return false}return c||m||b===e.sessionID?!N(e.session):j(e.session)}function A(e){if(typeof e.sessionID!=="string"){M("session ignored because of bogus req.sessionID %o",e.sessionID);return false}return b===e.sessionID&&!q(e)}function E(e){return typeof e.sessionID==="string"&&(b!==e.sessionID?c||j(e.session):u||e.session.cookie.expires!=null&&j(e.session))}}}function Y(e){return P(24)}function Z(e,s,r){var i=e.headers.cookie;var n;var o;if(i){var t=z.parse(i);n=t[s];if(n)if(n.substr(0,2)==="s:"){o=re(n.slice(2),r);if(o===false){M("cookie signature invalid");o=void 0}}else M("cookie unsigned")}if(!o&&e.signedCookies){o=e.signedCookies[s];o&&_("cookie should be available in req.headers.cookie")}if(!o&&e.cookies){n=e.cookies[s];if(n)if(n.substr(0,2)==="s:"){o=re(n.slice(2),r);o&&_("cookie should be available in req.headers.cookie");if(o===false){M("cookie signature invalid");o=void 0}}else M("cookie unsigned")}return o}
/**
 * Hash the given `sess` object omitting changes to `.cookie`.
 *
 * @param {Object} sess
 * @return {String}
 * @private
 */function $(e){var s=JSON.stringify(e,(function(s,r){if(this!==e||s!=="cookie")return r}));return J.createHash("sha1").update(s,"utf8").digest("hex")}
/**
 * Determine if request is secure.
 *
 * @param {Object} req
 * @param {Boolean} [trustProxy]
 * @return {Boolean}
 * @private
 */function ee(e,s){if(e.connection&&e.connection.encrypted)return true;if(s===false)return false;if(s!==true)return e.secure===true;var r=e.headers["x-forwarded-proto"]||"";var i=r.indexOf(",");var n=i!==-1?r.substr(0,i).toLowerCase().trim():r.toLowerCase().trim();return n==="https"}function se(e,s,r,i,n){var o="s:"+U.sign(r,i);var t=z.serialize(s,o,n);M("set-cookie %s",t);var a=e.getHeader("Set-Cookie")||[];var u=Array.isArray(a)?a.concat(t):[a,t];e.setHeader("Set-Cookie",u)}
/**
 * Verify and decode the given `val` with `secrets`.
 *
 * @param {String} val
 * @param {Array} secrets
 * @returns {String|Boolean}
 * @private
 */function re(e,s){for(var r=0;r<s.length;r++){var i=U.unsign(e,s[r]);if(i!==false)return i}return false}var ie=A;const ne=A.Store,oe=A.Cookie,te=A.Session,ae=A.MemoryStore;export{oe as Cookie,ae as MemoryStore,te as Session,ne as Store,ie as default};

