// on-headers@1.1.0 downloaded from https://ga.jspm.io/npm:on-headers@1.1.0/index.js

import*as r from"http";var e=r;try{"default"in r&&(e=r.default)}catch(r){}var t={};t=f;var a=e;var n=typeof a.ServerResponse.prototype.appendHeader==="function";var o=n?l:p;
/**
 * Create a replacement writeHead method.
 *
 * @param {function} prevWriteHead
 * @param {function} listener
 * @private
 */function i(r,e){var t=false;return function(a){var n=v.apply(this,arguments);if(!t){t=true;e.call(this);if(typeof n[0]==="number"&&this.statusCode!==n[0]){n[0]=this.statusCode;n.length=1}}return r.apply(this,n)}}
/**
 * Execute a listener when a response is about to write headers.
 *
 * @param {object} res
 * @return {function} listener
 * @public
 */function f(r,e){if(!r)throw new TypeError("argument res is required");if(typeof e!=="function")throw new TypeError("argument listener must be a function");r.writeHead=i(r.writeHead,e)}
/**
 * Set headers contained in array on the response object.
 *
 * @param {object} res
 * @param {array} headers
 * @private
 */function s(r,e){if(e.length&&Array.isArray(e[0]))h(r,e);else{if(e.length%2!==0)throw new TypeError("headers array is malformed");o(r,e)}}
/**
 * Set headers contained in object on the response object.
 *
 * @param {object} res
 * @param {object} headers
 * @private
 */function u(r,e){var t=Object.keys(e);for(var a=0;a<t.length;a++){var n=t[a];n&&r.setHeader(n,e[n])}}
/**
 * Set headers and other properties on the response object.
 *
 * @param {number} statusCode
 * @private
 */function v(r){var e=arguments.length;var t=e>1&&typeof arguments[1]==="string"?2:1;var a=e>=t+1?arguments[t]:void 0;this.statusCode=r;Array.isArray(a)?s(this,a):a&&u(this,a);var n=new Array(Math.min(e,t));for(var o=0;o<n.length;o++)n[o]=arguments[o];return n}function h(r,e){var t;for(var a=0;a<e.length;a++){t=e[a][0];t&&r.setHeader(t,e[a][1])}}function l(r,e){for(var t=0;t<e.length;t+=2)r.removeHeader(e[t]);var a;for(var n=0;n<e.length;n+=2){a=e[n];a&&r.appendHeader(a,e[n+1])}}function p(r,e){var t;for(var a=0;a<e.length;a+=2){t=e[a];t&&r.setHeader(t,e[a+1])}}var d=t;export{d as default};

