// shasum-object@1.0.1 downloaded from https://ga.jspm.io/npm:shasum-object@1.0.1/index.js

import*as t from"crypto";import*as r from"fast-safe-stringify";import a from"buffer";var f=t;try{"default"in t&&(f=t.default)}catch(t){}var e=r;try{"default"in r&&(e=r.default)}catch(t){}var i={};var s=a.Buffer;var o=f.createHash;var u=e;i=function(t,r,a){r||(r="sha1");a||(a="hex");typeof t==="string"||s.isBuffer(t)||(t=u.stable(t));return o(r).update(t,typeof t==="string"?"utf8":void 0).digest(a)};var d=i;export{d as default};

