// http-cache-semantics@4.2.0 downloaded from https://ga.jspm.io/npm:http-cache-semantics@4.2.0/index.js

var e={};
/**
 * @typedef {Object} HttpRequest
 * @property {Record<string, string>} headers - Request headers
 * @property {string} [method] - HTTP method
 * @property {string} [url] - Request URL
 */
/**
 * @typedef {Object} HttpResponse
 * @property {Record<string, string>} headers - Response headers
 * @property {number} [status] - HTTP status code
 */
/**
 * Set of default cacheable status codes per RFC 7231 section 6.1.
 * @type {Set<number>}
 */const t=new Set([200,203,204,206,300,301,308,404,405,410,414,501]);
/**
 * Set of HTTP status codes that the cache implementation understands.
 * Note: This implementation does not understand partial responses (206).
 * @type {Set<number>}
 */const s=new Set([200,203,204,300,301,302,303,307,308,404,405,410,414,501]);
/**
 * Set of HTTP error status codes.
 * @type {Set<number>}
 */const i=new Set([500,502,503,504]);
/**
 * Object representing hop-by-hop headers that should be removed.
 * @type {Record<string, boolean>}
 */const r={date:true,connection:true,"keep-alive":true,"proxy-authenticate":true,"proxy-authorization":true,te:true,trailer:true,"transfer-encoding":true,upgrade:true};
/**
 * Headers that are excluded from revalidation update.
 * @type {Record<string, boolean>}
 */const a={"content-length":true,"content-encoding":true,"transfer-encoding":true,"content-range":true};
/**
 * Converts a string to a number or returns zero if the conversion fails.
 * @param {string} s - The string to convert.
 * @returns {number} The parsed number or 0.
 */function h(e){const t=parseInt(e,10);return isFinite(t)?t:0}
/**
 * Determines if the given response is an error response.
 * Implements RFC 5861 behavior.
 * @param {HttpResponse|undefined} response - The HTTP response object.
 * @returns {boolean} true if the response is an error or undefined, false otherwise.
 */function n(e){return!e||i.has(e.status)}
/**
 * Parses a Cache-Control header string into an object.
 * @param {string} [header] - The Cache-Control header value.
 * @returns {Record<string, string|boolean>} An object representing Cache-Control directives.
 */function o(e){
/** @type {Record<string, string|boolean>} */
const t={};if(!e)return t;const s=e.trim().split(/,/);for(const e of s){const[s,i]=e.split(/=/,2);t[s.trim()]=i===void 0||i.trim().replace(/^"|"$/g,"")}return t}
/**
 * Formats a Cache-Control directives object into a header string.
 * @param {Record<string, string|boolean>} cc - The Cache-Control directives.
 * @returns {string|undefined} A formatted Cache-Control header string or undefined if empty.
 */function c(e){let t=[];for(const s in e){const i=e[s];t.push(i===true?s:s+"="+i)}if(t.length)return t.join(", ")}e=class CachePolicy{
/**
   * Creates a new CachePolicy instance.
   * @param {HttpRequest} req - Incoming client request.
   * @param {HttpResponse} res - Received server response.
   * @param {Object} [options={}] - Configuration options.
   * @param {boolean} [options.shared=true] - Is the cache shared (a public proxy)? `false` for personal browser caches.
   * @param {number} [options.cacheHeuristic=0.1] - Fallback heuristic (age fraction) for cache duration.
   * @param {number} [options.immutableMinTimeToLive=86400000] - Minimum TTL for immutable responses in milliseconds.
   * @param {boolean} [options.ignoreCargoCult=false] - Detect nonsense cache headers, and override them.
   * @param {any} [options._fromObject] - Internal parameter for deserialization. Do not use.
   */
constructor(e,t,{shared:s,cacheHeuristic:i,immutableMinTimeToLive:r,ignoreCargoCult:a,_fromObject:h}={}){if(h)this._fromObject(h);else{if(!t||!t.headers)throw Error("Response headers missing");this._assertRequestHasHeaders(e);
/** @type {number} Timestamp when the response was received */this._responseTime=this.now();
/** @type {boolean} Indicates if the cache is shared */this._isShared=s!==false;
/** @type {boolean} Indicates if legacy cargo cult directives should be ignored */this._ignoreCargoCult=!!a;
/** @type {number} Heuristic cache fraction */this._cacheHeuristic=void 0!==i?i:.1;
/** @type {number} Minimum TTL for immutable responses in ms */this._immutableMinTtl=void 0!==r?r:864e5;
/** @type {number} HTTP status code */this._status="status"in t?t.status:200;
/** @type {Record<string, string>} Response headers */this._resHeaders=t.headers;
/** @type {Record<string, string|boolean>} Parsed Cache-Control directives from response */this._rescc=o(t.headers["cache-control"]);
/** @type {string} HTTP method (e.g., GET, POST) */this._method="method"in e?e.method:"GET";
/** @type {string} Request URL */this._url=e.url;
/** @type {string} Host header from the request */this._host=e.headers.host;
/** @type {boolean} Whether the request does not include an Authorization header */this._noAuthorization=!e.headers.authorization;
/** @type {Record<string, string>|null} Request headers used for Vary matching */this._reqHeaders=t.headers.vary?e.headers:null;
/** @type {Record<string, string|boolean>} Parsed Cache-Control directives from request */this._reqcc=o(e.headers["cache-control"]);if(this._ignoreCargoCult&&"pre-check"in this._rescc&&"post-check"in this._rescc){delete this._rescc["pre-check"];delete this._rescc["post-check"];delete this._rescc["no-cache"];delete this._rescc["no-store"];delete this._rescc["must-revalidate"];this._resHeaders=Object.assign({},this._resHeaders,{"cache-control":c(this._rescc)});delete this._resHeaders.expires;delete this._resHeaders.pragma}t.headers["cache-control"]==null&&/no-cache/.test(t.headers.pragma)&&(this._rescc["no-cache"]=true)}}
/**
   * You can monkey-patch it for testing.
   * @returns {number} Current time in milliseconds.
   */now(){return Date.now()}
/**
   * Determines if the response is storable in a cache.
   * @returns {boolean} `false` if can never be cached.
   */storable(){return!!(!this._reqcc["no-store"]&&("GET"===this._method||"HEAD"===this._method||"POST"===this._method&&this._hasExplicitExpiration())&&s.has(this._status)&&!this._rescc["no-store"]&&(!this._isShared||!this._rescc.private)&&(!this._isShared||this._noAuthorization||this._allowsStoringAuthenticated())&&(this._resHeaders.expires||this._rescc["max-age"]||this._isShared&&this._rescc["s-maxage"]||this._rescc.public||t.has(this._status)))}
/**
   * @returns {boolean} true if expiration is explicitly defined.
   */_hasExplicitExpiration(){return!!(this._isShared&&this._rescc["s-maxage"]||this._rescc["max-age"]||this._resHeaders.expires)}
/**
   * @param {HttpRequest} req - a request
   * @throws {Error} if the headers are missing.
   */_assertRequestHasHeaders(e){if(!e||!e.headers)throw Error("Request headers missing")}
/**
   * Checks if the request matches the cache and can be satisfied from the cache immediately,
   * without having to make a request to the server.
   *
   * This doesn't support `stale-while-revalidate`. See `evaluateRequest()` for a more complete solution.
   *
   * @param {HttpRequest} req - The new incoming HTTP request.
   * @returns {boolean} `true`` if the cached response used to construct this cache policy satisfies the request without revalidation.
   */satisfiesWithoutRevalidation(e){const t=this.evaluateRequest(e);return!t.revalidation}
/**
   * @param {{headers: Record<string, string>, synchronous: boolean}|undefined} revalidation - Revalidation information, if any.
   * @returns {{response: {headers: Record<string, string>}, revalidation: {headers: Record<string, string>, synchronous: boolean}|undefined}} An object with a cached response headers and revalidation info.
   */_evaluateRequestHitResult(e){return{response:{headers:this.responseHeaders()},revalidation:e}}
/**
   * @param {HttpRequest} request - new incoming
   * @param {boolean} synchronous - whether revalidation must be synchronous (not s-w-r).
   * @returns {{headers: Record<string, string>, synchronous: boolean}} An object with revalidation headers and a synchronous flag.
   */_evaluateRequestRevalidation(e,t){return{synchronous:t,headers:this.revalidationHeaders(e)}}
/**
   * @param {HttpRequest} request - new incoming
   * @returns {{response: undefined, revalidation: {headers: Record<string, string>, synchronous: boolean}}} An object indicating no cached response and revalidation details.
   */_evaluateRequestMissResult(e){return{response:void 0,revalidation:this._evaluateRequestRevalidation(e,true)}}
/**
   * Checks if the given request matches this cache entry, and how the cache can be used to satisfy it. Returns an object with:
   *
   * ```
   * {
   *     // If defined, you must send a request to the server.
   *     revalidation: {
   *         headers: {}, // HTTP headers to use when sending the revalidation response
   *         // If true, you MUST wait for a response from the server before using the cache
   *         // If false, this is stale-while-revalidate. The cache is stale, but you can use it while you update it asynchronously.
   *         synchronous: bool,
   *     },
   *     // If defined, you can use this cached response.
   *     response: {
   *         headers: {}, // Updated cached HTTP headers you must use when responding to the client
   *     },
   * }
   * ```
   * @param {HttpRequest} req - new incoming HTTP request
   * @returns {{response: {headers: Record<string, string>}|undefined, revalidation: {headers: Record<string, string>, synchronous: boolean}|undefined}} An object containing keys:
   *   - revalidation: { headers: Record<string, string>, synchronous: boolean } Set if you should send this to the origin server
   *   - response: { headers: Record<string, string> } Set if you can respond to the client with these cached headers
   */evaluateRequest(e){this._assertRequestHasHeaders(e);if(this._rescc["must-revalidate"])return this._evaluateRequestMissResult(e);if(!this._requestMatches(e,false))return this._evaluateRequestMissResult(e);const t=o(e.headers["cache-control"]);if(t["no-cache"]||/no-cache/.test(e.headers.pragma))return this._evaluateRequestMissResult(e);if(t["max-age"]&&this.age()>h(t["max-age"]))return this._evaluateRequestMissResult(e);if(t["min-fresh"]&&this.maxAge()-this.age()<h(t["min-fresh"]))return this._evaluateRequestMissResult(e);if(this.stale()){const s="max-stale"in t&&(true===t["max-stale"]||t["max-stale"]>this.age()-this.maxAge());return s?this._evaluateRequestHitResult(void 0):this.useStaleWhileRevalidate()?this._evaluateRequestHitResult(this._evaluateRequestRevalidation(e,false)):this._evaluateRequestMissResult(e)}return this._evaluateRequestHitResult(void 0)}
/**
   * @param {HttpRequest} req - check if this is for the same cache entry
   * @param {boolean} allowHeadMethod - allow a HEAD method to match.
   * @returns {boolean} `true` if the request matches.
   */_requestMatches(e,t){return!!((!this._url||this._url===e.url)&&this._host===e.headers.host&&(!e.method||this._method===e.method||t&&"HEAD"===e.method)&&this._varyMatches(e))}
/**
   * Determines whether storing authenticated responses is allowed.
   * @returns {boolean} `true` if allowed.
   */_allowsStoringAuthenticated(){return!!(this._rescc["must-revalidate"]||this._rescc.public||this._rescc["s-maxage"])}
/**
   * Checks whether the Vary header in the response matches the new request.
   * @param {HttpRequest} req - incoming HTTP request
   * @returns {boolean} `true` if the vary headers match.
   */_varyMatches(e){if(!this._resHeaders.vary)return true;if(this._resHeaders.vary==="*")return false;const t=this._resHeaders.vary.trim().toLowerCase().split(/\s*,\s*/);for(const s of t)if(e.headers[s]!==this._reqHeaders[s])return false;return true}
/**
   * Creates a copy of the given headers without any hop-by-hop headers.
   * @param {Record<string, string>} inHeaders - old headers from the cached response
   * @returns {Record<string, string>} A new headers object without hop-by-hop headers.
   */_copyWithoutHopByHopHeaders(e){
/** @type {Record<string, string>} */
const t={};for(const s in e)r[s]||(t[s]=e[s]);if(e.connection){const s=e.connection.trim().split(/\s*,\s*/);for(const e of s)delete t[e]}if(t.warning){const e=t.warning.split(/,/).filter((e=>!/^\s*1[0-9][0-9]/.test(e)));e.length?t.warning=e.join(",").trim():delete t.warning}return t}
/**
   * Returns the response headers adjusted for serving the cached response.
   * Removes hop-by-hop headers and updates the Age and Date headers.
   * @returns {Record<string, string>} The adjusted response headers.
   */responseHeaders(){const e=this._copyWithoutHopByHopHeaders(this._resHeaders);const t=this.age();t>86400&&!this._hasExplicitExpiration()&&this.maxAge()>86400&&(e.warning=(e.warning?`${e.warning}, `:"")+'113 - "rfc7234 5.5.4"');e.age=`${Math.round(t)}`;e.date=new Date(this.now()).toUTCString();return e}
/**
   * Returns the Date header value from the response or the current time if invalid.
   * @returns {number} Timestamp (in milliseconds) representing the Date header or response time.
   */date(){const e=Date.parse(this._resHeaders.date);return isFinite(e)?e:this._responseTime}
/**
   * Value of the Age header, in seconds, updated for the current time.
   * May be fractional.
   * @returns {number} The age in seconds.
   */age(){let e=this._ageValue();const t=(this.now()-this._responseTime)/1e3;return e+t}
/**
   * @returns {number} The Age header value as a number.
   */_ageValue(){return h(this._resHeaders.age)}
/**
   * Possibly outdated value of applicable max-age (or heuristic equivalent) in seconds.
   * This counts since response's `Date`.
   *
   * For an up-to-date value, see `timeToLive()`.
   *
   * Returns the maximum age (freshness lifetime) of the response in seconds.
   * @returns {number} The max-age value in seconds.
   */maxAge(){if(!this.storable()||this._rescc["no-cache"])return 0;if(this._isShared&&this._resHeaders["set-cookie"]&&!this._rescc.public&&!this._rescc.immutable)return 0;if(this._resHeaders.vary==="*")return 0;if(this._isShared){if(this._rescc["proxy-revalidate"])return 0;if(this._rescc["s-maxage"])return h(this._rescc["s-maxage"])}if(this._rescc["max-age"])return h(this._rescc["max-age"]);const e=this._rescc.immutable?this._immutableMinTtl:0;const t=this.date();if(this._resHeaders.expires){const s=Date.parse(this._resHeaders.expires);return Number.isNaN(s)||s<t?0:Math.max(e,(s-t)/1e3)}if(this._resHeaders["last-modified"]){const s=Date.parse(this._resHeaders["last-modified"]);if(isFinite(s)&&t>s)return Math.max(e,(t-s)/1e3*this._cacheHeuristic)}return e}
/**
   * Remaining time this cache entry may be useful for, in *milliseconds*.
   * You can use this as an expiration time for your cache storage.
   *
   * Prefer this method over `maxAge()`, because it includes other factors like `age` and `stale-while-revalidate`.
   * @returns {number} Time-to-live in milliseconds.
   */timeToLive(){const e=this.maxAge()-this.age();const t=e+h(this._rescc["stale-if-error"]);const s=e+h(this._rescc["stale-while-revalidate"]);return Math.round(Math.max(0,e,t,s)*1e3)}
/**
   * If true, this cache entry is past its expiration date.
   * Note that stale cache may be useful sometimes, see `evaluateRequest()`.
   * @returns {boolean} `false` doesn't mean it's fresh nor usable
   */stale(){return this.maxAge()<=this.age()}
/**
   * @returns {boolean} `true` if `stale-if-error` condition allows use of a stale response.
   */_useStaleIfError(){return this.maxAge()+h(this._rescc["stale-if-error"])>this.age()}
/** See `evaluateRequest()` for a more complete solution
   * @returns {boolean} `true` if `stale-while-revalidate` is currently allowed.
   */useStaleWhileRevalidate(){const e=h(this._rescc["stale-while-revalidate"]);return e>0&&this.maxAge()+e>this.age()}
/**
   * Creates a `CachePolicy` instance from a serialized object.
   * @param {Object} obj - The serialized object.
   * @returns {CachePolicy} A new CachePolicy instance.
   */static fromObject(e){return new this(void 0,void 0,{_fromObject:e})}
/**
   * @param {any} obj - The serialized object.
   * @throws {Error} If already initialized or if the object is invalid.
   */_fromObject(e){if(this._responseTime)throw Error("Reinitialized");if(!e||e.v!==1)throw Error("Invalid serialization");this._responseTime=e.t;this._isShared=e.sh;this._cacheHeuristic=e.ch;this._immutableMinTtl=e.imm!==void 0?e.imm:864e5;this._ignoreCargoCult=!!e.icc;this._status=e.st;this._resHeaders=e.resh;this._rescc=e.rescc;this._method=e.m;this._url=e.u;this._host=e.h;this._noAuthorization=e.a;this._reqHeaders=e.reqh;this._reqcc=e.reqcc}
/**
   * Serializes the `CachePolicy` instance into a JSON-serializable object.
   * @returns {Object} The serialized object.
   */toObject(){return{v:1,t:this._responseTime,sh:this._isShared,ch:this._cacheHeuristic,imm:this._immutableMinTtl,icc:this._ignoreCargoCult,st:this._status,resh:this._resHeaders,rescc:this._rescc,m:this._method,u:this._url,h:this._host,a:this._noAuthorization,reqh:this._reqHeaders,reqcc:this._reqcc}}
/**
   * Headers for sending to the origin server to revalidate stale response.
   * Allows server to return 304 to allow reuse of the previous response.
   *
   * Hop by hop headers are always stripped.
   * Revalidation headers may be added or removed, depending on request.
   * @param {HttpRequest} incomingReq - The incoming HTTP request.
   * @returns {Record<string, string>} The headers for the revalidation request.
   */revalidationHeaders(e){this._assertRequestHasHeaders(e);const t=this._copyWithoutHopByHopHeaders(e.headers);delete t["if-range"];if(!this._requestMatches(e,true)||!this.storable()){delete t["if-none-match"];delete t["if-modified-since"];return t}this._resHeaders.etag&&(t["if-none-match"]=t["if-none-match"]?`${t["if-none-match"]}, ${this._resHeaders.etag}`:this._resHeaders.etag);const s=t["accept-ranges"]||t["if-match"]||t["if-unmodified-since"]||this._method&&this._method!="GET";if(s){delete t["if-modified-since"];if(t["if-none-match"]){const e=t["if-none-match"].split(/,/).filter((e=>!/^\s*W\//.test(e)));e.length?t["if-none-match"]=e.join(",").trim():delete t["if-none-match"]}}else this._resHeaders["last-modified"]&&!t["if-modified-since"]&&(t["if-modified-since"]=this._resHeaders["last-modified"]);return t}
/**
   * Creates new CachePolicy with information combined from the previews response,
   * and the new revalidation response.
   *
   * Returns {policy, modified} where modified is a boolean indicating
   * whether the response body has been modified, and old cached body can't be used.
   *
   * @param {HttpRequest} request - The latest HTTP request asking for the cached entry.
   * @param {HttpResponse} response - The latest revalidation HTTP response from the origin server.
   * @returns {{policy: CachePolicy, modified: boolean, matches: boolean}} The updated policy and modification status.
   * @throws {Error} If the response headers are missing.
   */revalidatedPolicy(e,t){this._assertRequestHasHeaders(e);if(this._useStaleIfError()&&n(t))return{policy:this,modified:false,matches:true};if(!t||!t.headers)throw Error("Response headers missing");let s=false;t.status!==void 0&&t.status!=304?s=false:t.headers.etag&&!/^\s*W\//.test(t.headers.etag)?s=this._resHeaders.etag&&this._resHeaders.etag.replace(/^\s*W\//,"")===t.headers.etag:this._resHeaders.etag&&t.headers.etag?s=this._resHeaders.etag.replace(/^\s*W\//,"")===t.headers.etag.replace(/^\s*W\//,""):this._resHeaders["last-modified"]?s=this._resHeaders["last-modified"]===t.headers["last-modified"]:this._resHeaders.etag||this._resHeaders["last-modified"]||t.headers.etag||t.headers["last-modified"]||(s=true);const i={shared:this._isShared,cacheHeuristic:this._cacheHeuristic,immutableMinTimeToLive:this._immutableMinTtl,ignoreCargoCult:this._ignoreCargoCult};if(!s)return{policy:new this.constructor(e,t,i),modified:t.status!=304,matches:false};const r={};for(const e in this._resHeaders)r[e]=e in t.headers&&!a[e]?t.headers[e]:this._resHeaders[e];const h=Object.assign({},t,{status:this._status,method:this._method,headers:r});return{policy:new this.constructor(e,h,i),modified:false,matches:true}}};var u=e;export{u as default};

