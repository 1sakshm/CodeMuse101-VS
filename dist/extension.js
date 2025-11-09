"use strict";var Fe=Object.create;var k=Object.defineProperty;var Ge=Object.getOwnPropertyDescriptor;var Be=Object.getOwnPropertyNames;var Ye=Object.getPrototypeOf,He=Object.prototype.hasOwnProperty;var Ve=(t,e)=>{for(var n in e)k(t,n,{get:e[n],enumerable:!0})},re=(t,e,n,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Be(e))!He.call(t,i)&&i!==n&&k(t,i,{get:()=>e[i],enumerable:!(s=Ge(e,i))||s.enumerable});return t};var w=(t,e,n)=>(n=t!=null?Fe(Ye(t)):{},re(e||!t||!t.__esModule?k(n,"default",{value:t,enumerable:!0}):n,t)),je=t=>re(k({},"__esModule",{value:!0}),t);var yt={};Ve(yt,{activate:()=>bt,deactivate:()=>wt});module.exports=je(yt);var m=w(require("vscode")),Q=w(require("fs")),Pe=w(require("path")),ke=w(require("os"));var ae;(function(t){t.STRING="string",t.NUMBER="number",t.INTEGER="integer",t.BOOLEAN="boolean",t.ARRAY="array",t.OBJECT="object"})(ae||(ae={}));var ce;(function(t){t.LANGUAGE_UNSPECIFIED="language_unspecified",t.PYTHON="python"})(ce||(ce={}));var de;(function(t){t.OUTCOME_UNSPECIFIED="outcome_unspecified",t.OUTCOME_OK="outcome_ok",t.OUTCOME_FAILED="outcome_failed",t.OUTCOME_DEADLINE_EXCEEDED="outcome_deadline_exceeded"})(de||(de={}));var le=["user","model","function","system"],ue;(function(t){t.HARM_CATEGORY_UNSPECIFIED="HARM_CATEGORY_UNSPECIFIED",t.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",t.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",t.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",t.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT",t.HARM_CATEGORY_CIVIC_INTEGRITY="HARM_CATEGORY_CIVIC_INTEGRITY"})(ue||(ue={}));var ge;(function(t){t.HARM_BLOCK_THRESHOLD_UNSPECIFIED="HARM_BLOCK_THRESHOLD_UNSPECIFIED",t.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",t.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",t.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",t.BLOCK_NONE="BLOCK_NONE"})(ge||(ge={}));var me;(function(t){t.HARM_PROBABILITY_UNSPECIFIED="HARM_PROBABILITY_UNSPECIFIED",t.NEGLIGIBLE="NEGLIGIBLE",t.LOW="LOW",t.MEDIUM="MEDIUM",t.HIGH="HIGH"})(me||(me={}));var fe;(function(t){t.BLOCKED_REASON_UNSPECIFIED="BLOCKED_REASON_UNSPECIFIED",t.SAFETY="SAFETY",t.OTHER="OTHER"})(fe||(fe={}));var M;(function(t){t.FINISH_REASON_UNSPECIFIED="FINISH_REASON_UNSPECIFIED",t.STOP="STOP",t.MAX_TOKENS="MAX_TOKENS",t.SAFETY="SAFETY",t.RECITATION="RECITATION",t.LANGUAGE="LANGUAGE",t.BLOCKLIST="BLOCKLIST",t.PROHIBITED_CONTENT="PROHIBITED_CONTENT",t.SPII="SPII",t.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL",t.OTHER="OTHER"})(M||(M={}));var pe;(function(t){t.TASK_TYPE_UNSPECIFIED="TASK_TYPE_UNSPECIFIED",t.RETRIEVAL_QUERY="RETRIEVAL_QUERY",t.RETRIEVAL_DOCUMENT="RETRIEVAL_DOCUMENT",t.SEMANTIC_SIMILARITY="SEMANTIC_SIMILARITY",t.CLASSIFICATION="CLASSIFICATION",t.CLUSTERING="CLUSTERING"})(pe||(pe={}));var he;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.AUTO="AUTO",t.ANY="ANY",t.NONE="NONE"})(he||(he={}));var ve;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.MODE_DYNAMIC="MODE_DYNAMIC"})(ve||(ve={}));var E=class extends Error{constructor(e){super(`[GoogleGenerativeAI Error]: ${e}`)}},x=class extends E{constructor(e,n){super(e),this.response=n}},U=class extends E{constructor(e,n,s,i){super(e),this.status=n,this.statusText=s,this.errorDetails=i}},S=class extends E{},F=class extends E{};var qe="https://generativelanguage.googleapis.com",Ke="v1beta",We="0.24.1",ze="genai-js",N;(function(t){t.GENERATE_CONTENT="generateContent",t.STREAM_GENERATE_CONTENT="streamGenerateContent",t.COUNT_TOKENS="countTokens",t.EMBED_CONTENT="embedContent",t.BATCH_EMBED_CONTENTS="batchEmbedContents"})(N||(N={}));var te=class{constructor(e,n,s,i,o){this.model=e,this.task=n,this.apiKey=s,this.stream=i,this.requestOptions=o}toString(){var e,n;let s=((e=this.requestOptions)===null||e===void 0?void 0:e.apiVersion)||Ke,o=`${((n=this.requestOptions)===null||n===void 0?void 0:n.baseUrl)||qe}/${s}/${this.model}:${this.task}`;return this.stream&&(o+="?alt=sse"),o}};function Xe(t){let e=[];return t?.apiClient&&e.push(t.apiClient),e.push(`${ze}/${We}`),e.join(" ")}async function Je(t){var e;let n=new Headers;n.append("Content-Type","application/json"),n.append("x-goog-api-client",Xe(t.requestOptions)),n.append("x-goog-api-key",t.apiKey);let s=(e=t.requestOptions)===null||e===void 0?void 0:e.customHeaders;if(s){if(!(s instanceof Headers))try{s=new Headers(s)}catch(i){throw new S(`unable to convert customHeaders value ${JSON.stringify(s)} to Headers: ${i.message}`)}for(let[i,o]of s.entries()){if(i==="x-goog-api-key")throw new S(`Cannot set reserved header name ${i}`);if(i==="x-goog-api-client")throw new S(`Header name ${i} can only be set using the apiClient field`);n.append(i,o)}}return n}async function Qe(t,e,n,s,i,o){let r=new te(t,e,n,s,o);return{url:r.toString(),fetchOptions:Object.assign(Object.assign({},nt(o)),{method:"POST",headers:await Je(r),body:i})}}async function L(t,e,n,s,i,o={},r=fetch){let{url:a,fetchOptions:l}=await Qe(t,e,n,s,i,o);return Ze(a,l,r)}async function Ze(t,e,n=fetch){let s;try{s=await n(t,e)}catch(i){et(i,t)}return s.ok||await tt(s,t),s}function et(t,e){let n=t;throw n.name==="AbortError"?(n=new F(`Request aborted when fetching ${e.toString()}: ${t.message}`),n.stack=t.stack):t instanceof U||t instanceof S||(n=new E(`Error fetching from ${e.toString()}: ${t.message}`),n.stack=t.stack),n}async function tt(t,e){let n="",s;try{let i=await t.json();n=i.error.message,i.error.details&&(n+=` ${JSON.stringify(i.error.details)}`,s=i.error.details)}catch{}throw new U(`Error fetching from ${e.toString()}: [${t.status} ${t.statusText}] ${n}`,t.status,t.statusText,s)}function nt(t){let e={};if(t?.signal!==void 0||t?.timeout>=0){let n=new AbortController;t?.timeout>=0&&setTimeout(()=>n.abort(),t.timeout),t?.signal&&t.signal.addEventListener("abort",()=>{n.abort()}),e.signal=n.signal}return e}function se(t){return t.text=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),$(t.candidates[0]))throw new x(`${R(t)}`,t);return st(t)}else if(t.promptFeedback)throw new x(`Text not available. ${R(t)}`,t);return""},t.functionCall=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),$(t.candidates[0]))throw new x(`${R(t)}`,t);return console.warn("response.functionCall() is deprecated. Use response.functionCalls() instead."),Ee(t)[0]}else if(t.promptFeedback)throw new x(`Function call not available. ${R(t)}`,t)},t.functionCalls=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),$(t.candidates[0]))throw new x(`${R(t)}`,t);return Ee(t)}else if(t.promptFeedback)throw new x(`Function call not available. ${R(t)}`,t)},t}function st(t){var e,n,s,i;let o=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(let r of(i=(s=t.candidates)===null||s===void 0?void 0:s[0].content)===null||i===void 0?void 0:i.parts)r.text&&o.push(r.text),r.executableCode&&o.push("\n```"+r.executableCode.language+`
`+r.executableCode.code+"\n```\n"),r.codeExecutionResult&&o.push("\n```\n"+r.codeExecutionResult.output+"\n```\n");return o.length>0?o.join(""):""}function Ee(t){var e,n,s,i;let o=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(let r of(i=(s=t.candidates)===null||s===void 0?void 0:s[0].content)===null||i===void 0?void 0:i.parts)r.functionCall&&o.push(r.functionCall);if(o.length>0)return o}var it=[M.RECITATION,M.SAFETY,M.LANGUAGE];function $(t){return!!t.finishReason&&it.includes(t.finishReason)}function R(t){var e,n,s;let i="";if((!t.candidates||t.candidates.length===0)&&t.promptFeedback)i+="Response was blocked",!((e=t.promptFeedback)===null||e===void 0)&&e.blockReason&&(i+=` due to ${t.promptFeedback.blockReason}`),!((n=t.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(i+=`: ${t.promptFeedback.blockReasonMessage}`);else if(!((s=t.candidates)===null||s===void 0)&&s[0]){let o=t.candidates[0];$(o)&&(i+=`Candidate was blocked due to ${o.finishReason}`,o.finishMessage&&(i+=`: ${o.finishMessage}`))}return i}function _(t){return this instanceof _?(this.v=t,this):new _(t)}function ot(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var s=n.apply(t,e||[]),i,o=[];return i={},r("next"),r("throw"),r("return"),i[Symbol.asyncIterator]=function(){return this},i;function r(g){s[g]&&(i[g]=function(f){return new Promise(function(p,b){o.push([g,f,p,b])>1||a(g,f)})})}function a(g,f){try{l(s[g](f))}catch(p){v(o[0][3],p)}}function l(g){g.value instanceof _?Promise.resolve(g.value.v).then(c,u):v(o[0][2],g)}function c(g){a("next",g)}function u(g){a("throw",g)}function v(g,f){g(f),o.shift(),o.length&&a(o[0][0],o[0][1])}}var be=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;function rt(t){let e=t.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),n=dt(e),[s,i]=n.tee();return{stream:ct(s),response:at(i)}}async function at(t){let e=[],n=t.getReader();for(;;){let{done:s,value:i}=await n.read();if(s)return se(lt(e));e.push(i)}}function ct(t){return ot(this,arguments,function*(){let n=t.getReader();for(;;){let{value:s,done:i}=yield _(n.read());if(i)break;yield yield _(se(s))}})}function dt(t){let e=t.getReader();return new ReadableStream({start(s){let i="";return o();function o(){return e.read().then(({value:r,done:a})=>{if(a){if(i.trim()){s.error(new E("Failed to parse stream"));return}s.close();return}i+=r;let l=i.match(be),c;for(;l;){try{c=JSON.parse(l[1])}catch{s.error(new E(`Error parsing JSON response: "${l[1]}"`));return}s.enqueue(c),i=i.substring(l[0].length),l=i.match(be)}return o()}).catch(r=>{let a=r;throw a.stack=r.stack,a.name==="AbortError"?a=new F("Request aborted when reading from the stream"):a=new E("Error reading from the stream"),a})}}})}function lt(t){let e=t[t.length-1],n={promptFeedback:e?.promptFeedback};for(let s of t){if(s.candidates){let i=0;for(let o of s.candidates)if(n.candidates||(n.candidates=[]),n.candidates[i]||(n.candidates[i]={index:i}),n.candidates[i].citationMetadata=o.citationMetadata,n.candidates[i].groundingMetadata=o.groundingMetadata,n.candidates[i].finishReason=o.finishReason,n.candidates[i].finishMessage=o.finishMessage,n.candidates[i].safetyRatings=o.safetyRatings,o.content&&o.content.parts){n.candidates[i].content||(n.candidates[i].content={role:o.content.role||"user",parts:[]});let r={};for(let a of o.content.parts)a.text&&(r.text=a.text),a.functionCall&&(r.functionCall=a.functionCall),a.executableCode&&(r.executableCode=a.executableCode),a.codeExecutionResult&&(r.codeExecutionResult=a.codeExecutionResult),Object.keys(r).length===0&&(r.text=""),n.candidates[i].content.parts.push(r)}i++}s.usageMetadata&&(n.usageMetadata=s.usageMetadata)}return n}async function Te(t,e,n,s){let i=await L(e,N.STREAM_GENERATE_CONTENT,t,!0,JSON.stringify(n),s);return rt(i)}async function Ie(t,e,n,s){let o=await(await L(e,N.GENERATE_CONTENT,t,!1,JSON.stringify(n),s)).json();return{response:se(o)}}function xe(t){if(t!=null){if(typeof t=="string")return{role:"system",parts:[{text:t}]};if(t.text)return{role:"system",parts:[t]};if(t.parts)return t.role?t:{role:"system",parts:t.parts}}}function A(t){let e=[];if(typeof t=="string")e=[{text:t}];else for(let n of t)typeof n=="string"?e.push({text:n}):e.push(n);return ut(e)}function ut(t){let e={role:"user",parts:[]},n={role:"function",parts:[]},s=!1,i=!1;for(let o of t)"functionResponse"in o?(n.parts.push(o),i=!0):(e.parts.push(o),s=!0);if(s&&i)throw new E("Within a single message, FunctionResponse cannot be mixed with other type of part in the request for sending chat message.");if(!s&&!i)throw new E("No content is provided for sending chat message.");return s?e:n}function gt(t,e){var n;let s={model:e?.model,generationConfig:e?.generationConfig,safetySettings:e?.safetySettings,tools:e?.tools,toolConfig:e?.toolConfig,systemInstruction:e?.systemInstruction,cachedContent:(n=e?.cachedContent)===null||n===void 0?void 0:n.name,contents:[]},i=t.generateContentRequest!=null;if(t.contents){if(i)throw new S("CountTokensRequest must have one of contents or generateContentRequest, not both.");s.contents=t.contents}else if(i)s=Object.assign(Object.assign({},s),t.generateContentRequest);else{let o=A(t);s.contents=[o]}return{generateContentRequest:s}}function we(t){let e;return t.contents?e=t:e={contents:[A(t)]},t.systemInstruction&&(e.systemInstruction=xe(t.systemInstruction)),e}function mt(t){return typeof t=="string"||Array.isArray(t)?{content:A(t)}:t}var ye=["text","inlineData","functionCall","functionResponse","executableCode","codeExecutionResult"],ft={user:["text","inlineData"],function:["functionResponse"],model:["text","functionCall","executableCode","codeExecutionResult"],system:["text"]};function pt(t){let e=!1;for(let n of t){let{role:s,parts:i}=n;if(!e&&s!=="user")throw new E(`First content should be with role 'user', got ${s}`);if(!le.includes(s))throw new E(`Each item should include role field. Got ${s} but valid roles are: ${JSON.stringify(le)}`);if(!Array.isArray(i))throw new E("Content should have 'parts' property with an array of Parts");if(i.length===0)throw new E("Each Content should have at least one part");let o={text:0,inlineData:0,functionCall:0,functionResponse:0,fileData:0,executableCode:0,codeExecutionResult:0};for(let a of i)for(let l of ye)l in a&&(o[l]+=1);let r=ft[s];for(let a of ye)if(!r.includes(a)&&o[a]>0)throw new E(`Content with role '${s}' can't contain '${a}' part`);e=!0}}function Ce(t){var e;if(t.candidates===void 0||t.candidates.length===0)return!1;let n=(e=t.candidates[0])===null||e===void 0?void 0:e.content;if(n===void 0||n.parts===void 0||n.parts.length===0)return!1;for(let s of n.parts)if(s===void 0||Object.keys(s).length===0||s.text!==void 0&&s.text==="")return!1;return!0}var Se="SILENT_ERROR",ne=class{constructor(e,n,s,i={}){this.model=n,this.params=s,this._requestOptions=i,this._history=[],this._sendPromise=Promise.resolve(),this._apiKey=e,s?.history&&(pt(s.history),this._history=s.history)}async getHistory(){return await this._sendPromise,this._history}async sendMessage(e,n={}){var s,i,o,r,a,l;await this._sendPromise;let c=A(e),u={safetySettings:(s=this.params)===null||s===void 0?void 0:s.safetySettings,generationConfig:(i=this.params)===null||i===void 0?void 0:i.generationConfig,tools:(o=this.params)===null||o===void 0?void 0:o.tools,toolConfig:(r=this.params)===null||r===void 0?void 0:r.toolConfig,systemInstruction:(a=this.params)===null||a===void 0?void 0:a.systemInstruction,cachedContent:(l=this.params)===null||l===void 0?void 0:l.cachedContent,contents:[...this._history,c]},v=Object.assign(Object.assign({},this._requestOptions),n),g;return this._sendPromise=this._sendPromise.then(()=>Ie(this._apiKey,this.model,u,v)).then(f=>{var p;if(Ce(f.response)){this._history.push(c);let b=Object.assign({parts:[],role:"model"},(p=f.response.candidates)===null||p===void 0?void 0:p[0].content);this._history.push(b)}else{let b=R(f.response);b&&console.warn(`sendMessage() was unsuccessful. ${b}. Inspect response object for details.`)}g=f}).catch(f=>{throw this._sendPromise=Promise.resolve(),f}),await this._sendPromise,g}async sendMessageStream(e,n={}){var s,i,o,r,a,l;await this._sendPromise;let c=A(e),u={safetySettings:(s=this.params)===null||s===void 0?void 0:s.safetySettings,generationConfig:(i=this.params)===null||i===void 0?void 0:i.generationConfig,tools:(o=this.params)===null||o===void 0?void 0:o.tools,toolConfig:(r=this.params)===null||r===void 0?void 0:r.toolConfig,systemInstruction:(a=this.params)===null||a===void 0?void 0:a.systemInstruction,cachedContent:(l=this.params)===null||l===void 0?void 0:l.cachedContent,contents:[...this._history,c]},v=Object.assign(Object.assign({},this._requestOptions),n),g=Te(this._apiKey,this.model,u,v);return this._sendPromise=this._sendPromise.then(()=>g).catch(f=>{throw new Error(Se)}).then(f=>f.response).then(f=>{if(Ce(f)){this._history.push(c);let p=Object.assign({},f.candidates[0].content);p.role||(p.role="model"),this._history.push(p)}else{let p=R(f);p&&console.warn(`sendMessageStream() was unsuccessful. ${p}. Inspect response object for details.`)}}).catch(f=>{f.message!==Se&&console.error(f)}),g}};async function ht(t,e,n,s){return(await L(e,N.COUNT_TOKENS,t,!1,JSON.stringify(n),s)).json()}async function vt(t,e,n,s){return(await L(e,N.EMBED_CONTENT,t,!1,JSON.stringify(n),s)).json()}async function Et(t,e,n,s){let i=n.requests.map(r=>Object.assign(Object.assign({},r),{model:e}));return(await L(e,N.BATCH_EMBED_CONTENTS,t,!1,JSON.stringify({requests:i}),s)).json()}var G=class{constructor(e,n,s={}){this.apiKey=e,this._requestOptions=s,n.model.includes("/")?this.model=n.model:this.model=`models/${n.model}`,this.generationConfig=n.generationConfig||{},this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=xe(n.systemInstruction),this.cachedContent=n.cachedContent}async generateContent(e,n={}){var s;let i=we(e),o=Object.assign(Object.assign({},this._requestOptions),n);return Ie(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(s=this.cachedContent)===null||s===void 0?void 0:s.name},i),o)}async generateContentStream(e,n={}){var s;let i=we(e),o=Object.assign(Object.assign({},this._requestOptions),n);return Te(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(s=this.cachedContent)===null||s===void 0?void 0:s.name},i),o)}startChat(e){var n;return new ne(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(n=this.cachedContent)===null||n===void 0?void 0:n.name},e),this._requestOptions)}async countTokens(e,n={}){let s=gt(e,{model:this.model,generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:this.cachedContent}),i=Object.assign(Object.assign({},this._requestOptions),n);return ht(this.apiKey,this.model,s,i)}async embedContent(e,n={}){let s=mt(e),i=Object.assign(Object.assign({},this._requestOptions),n);return vt(this.apiKey,this.model,s,i)}async batchEmbedContents(e,n={}){let s=Object.assign(Object.assign({},this._requestOptions),n);return Et(this.apiKey,this.model,e,s)}};var B=class{constructor(e){this.apiKey=e}getGenerativeModel(e,n){if(!e.model)throw new E("Must provide a model name. Example: genai.getGenerativeModel({ model: 'my-model-name' })");return new G(this.apiKey,e,n)}getGenerativeModelFromCachedContent(e,n,s){if(!e.name)throw new S("Cached content must contain a `name` field.");if(!e.model)throw new S("Cached content must contain a `model` field.");let i=["model","systemInstruction"];for(let r of i)if(n?.[r]&&e[r]&&n?.[r]!==e[r]){if(r==="model"){let a=n.model.startsWith("models/")?n.model.replace("models/",""):n.model,l=e.model.startsWith("models/")?e.model.replace("models/",""):e.model;if(a===l)continue}throw new S(`Different value for "${r}" specified in modelParams (${n[r]}) and cachedContent (${e[r]})`)}let o=Object.assign(Object.assign({},n),{model:e.model,tools:e.tools,toolConfig:e.toolConfig,systemInstruction:e.systemInstruction,cachedContent:e});return new G(this.apiKey,o,s)}};var Re=w(require("vscode")),Y=class{constructor(){this.genAI=null;this.model=null;this.initialize()}initialize(){let e=Re.workspace.getConfiguration("codemuse"),n=e.get("geminiApiKey");if(n&&n.trim()){this.genAI=new B(n);let s=e.get("modelName")||"gemini-2.5-flash";this.model=this.genAI.getGenerativeModel({model:s})}}isConfigured(){return this.model!==null}async refactorCode(e,n,s){if(!this.isConfigured())throw new Error("Gemini API key not configured. Please set it in settings.");let i=`You are a code refactoring assistant. Analyze and refactor the following ${n} code.

${s?`User's coding style preferences:
- Variable naming: ${s.avgVariableNameLength||"N/A"} chars average
- Indentation: ${s.indentationStyle||"N/A"}
- Comments: ${s.commentDensity||"N/A"}
`:""}

Code to refactor:
\`\`\`${n}
${e}
\`\`\`

Provide:
1. Refactored code that improves readability, performance, or maintainability
2. A brief explanation of changes

Format your response as:
REFACTORED:
[refactored code here]

EXPLANATION:
[explanation here]`,a=(await this.model.generateContent(i)).response.text();return this.parseRefactorResponse(a,e)}parseRefactorResponse(e,n){let s=e.match(/REFACTORED:\s*([\s\S]*?)(?=EXPLANATION:|$)/),i=e.match(/EXPLANATION:\s*([\s\S]*?)$/),o=s?s[1].trim():e;o=o.replace(/^```[\w]*\n/,"").replace(/\n```$/,"").trim();let r=i?i[1].trim():"Code refactored for better readability and maintainability.";return{original:n,refactored:o,explanation:r}}async explainCode(e,n){if(!this.isConfigured())throw new Error("Gemini API key not configured. Please set it in settings.");let s=`You are a code explanation assistant. Explain the following ${n} code in plain English.

Code:
\`\`\`${n}
${e}
\`\`\`

Provide:
1. A one-sentence summary
2. Detailed step-by-step explanation (bullet points)
3. Complexity assessment (simple/moderate/complex)

Format:
SUMMARY: [one sentence]
DETAILS:
- [detail 1]
- [detail 2]
COMPLEXITY: [simple|moderate|complex]`,r=(await this.model.generateContent(s)).response.text();return this.parseExplanationResponse(r)}parseExplanationResponse(e){let n=e.match(/SUMMARY:\s*(.+?)(?=\n|$)/),s=e.match(/DETAILS:\s*([\s\S]*?)(?=COMPLEXITY:|$)/),i=e.match(/COMPLEXITY:\s*(simple|moderate|complex)/i),o=n?n[1].trim():"This code performs specific operations.",a=(s?s[1].trim():e).split(`
`).filter(c=>c.trim().startsWith("-")||c.trim().startsWith("\u2022")).map(c=>c.replace(/^[-•]\s*/,"").trim()).filter(c=>c.length>0),l=i?i[1].toLowerCase():"moderate";return{summary:o,details:a.length>0?a:["The code performs its designated function."],complexity:l}}async debugCode(e,n,s){if(!this.isConfigured())throw new Error("Gemini API key not configured. Please set it in settings.");let i=`You are a debugging assistant. Help identify potential issues and provide debugging guidance.

${s?`Context: ${s}

`:""}Code:
\`\`\`${n}
${e}
\`\`\`

Provide:
1. Potential issues or bugs
2. Debugging suggestions
3. Next steps to resolve

Format:
ISSUE: [main issue]
SUGGESTIONS:
- [suggestion 1]
- [suggestion 2]
NEXT_STEPS:
- [step 1]
- [step 2]`,a=(await this.model.generateContent(i)).response.text();return this.parseDebugResponse(a)}parseDebugResponse(e){let n=e.match(/ISSUE:\s*(.+?)(?=\n|$)/),s=e.match(/SUGGESTIONS:\s*([\s\S]*?)(?=NEXT_STEPS:|$)/),i=e.match(/NEXT_STEPS:\s*([\s\S]*?)$/),o=n?n[1].trim():"Unable to identify specific issues.",a=(s?s[1].trim():"").split(`
`).filter(u=>u.trim().startsWith("-")||u.trim().startsWith("\u2022")).map(u=>u.replace(/^[-•]\s*/,"").trim()).filter(u=>u.length>0),c=(i?i[1].trim():"").split(`
`).filter(u=>u.trim().startsWith("-")||u.trim().startsWith("\u2022")).map(u=>u.replace(/^[-•]\s*/,"").trim()).filter(u=>u.length>0);return{issue:o,suggestions:a.length>0?a:["Review the code logic carefully","Check for edge cases"],nextSteps:c.length>0?c:["Add console.log statements","Use a debugger"]}}async suggestImprovement(e,n){if(!this.isConfigured())throw new Error("Gemini API key not configured. Please set it in settings.");let s=`Suggest improvements for this ${n} code. Focus on performance, readability, and best practices.

\`\`\`${n}
${e}
\`\`\`

Provide 3-5 specific, actionable improvements.`;return(await this.model.generateContent(s)).response.text()}async generateComments(e,n){if(!this.isConfigured())throw new Error("Gemini API key not configured. Please set it in settings.");let s=`Add clear, concise comments to this ${n} code. Follow language-specific comment conventions.

\`\`\`${n}
${e}
\`\`\`

Return the code with appropriate comments added.`;return(await this.model.generateContent(s)).response.text().replace(/^```[\w]*\n/,"").replace(/\n```$/,"").trim()}async answerQuestion(e,n,s){if(!this.isConfigured())throw new Error("Gemini API key not configured. Please set it in settings.");let i=`You are a helpful coding assistant. Answer this question: ${e}`;return n&&s&&(i+=`

Code context (${s}):
\`\`\`${s}
${n}
\`\`\``),(await this.model.generateContent(i)).response.text()}async predictNextLines(e,n){if(!this.isConfigured())throw new Error("Gemini API key not configured. Please set it in settings.");let s=`You are a coding assistant that predicts the next lines of code based on context.

Given this ${n} code context:
\`\`\`${n}
${e}
\`\`\`

Predict the next 3-5 lines that logically continue the code. Consider:
- Current code structure and patterns
- Language idioms and best practices
- Logical flow and completion of incomplete statements
- Variable names and coding style used

Return ONLY the predicted code lines, no explanations or markdown. The code should be ready to insert directly.`,r=(await this.model.generateContent(s)).response.text();return r=r.replace(/^```[\w]*\n/,"").replace(/\n```$/,"").trim(),r}refresh(){this.initialize()}};var Ne=w(require("better-sqlite3")),Oe=w(require("path")),Me=w(require("vscode")),V=w(require("fs")),H=class{constructor(e){this.db=null;this.currentSession=null;this.learningEnabled=!0;if(!e||typeof e!="string")throw new Error(`Invalid storage path: ${e}`);this.dbPath=Oe.join(e,"codemuse-learning.db"),this.ensureStoragePath(e),this.initializeDatabase(),this.loadSettings()}ensureStoragePath(e){V.existsSync(e)||V.mkdirSync(e,{recursive:!0})}initializeDatabase(){try{this.db=new Ne.default(this.dbPath),this.db.exec(`
        CREATE TABLE IF NOT EXISTS sessions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          startTime INTEGER NOT NULL,
          endTime INTEGER,
          filesEdited TEXT,
          linesChanged INTEGER DEFAULT 0,
          language TEXT
        );

        CREATE TABLE IF NOT EXISTS stuck_events (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          timestamp INTEGER NOT NULL,
          file TEXT NOT NULL,
          line INTEGER NOT NULL,
          function TEXT,
          context TEXT,
          resolved INTEGER DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS style_metrics (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          timestamp INTEGER NOT NULL,
          language TEXT,
          avgVariableNameLength REAL,
          indentationStyle TEXT,
          indentSize INTEGER,
          commentDensity REAL,
          avgFunctionLength REAL,
          sampleCode TEXT
        );

        CREATE TABLE IF NOT EXISTS edits (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          sessionId INTEGER,
          timestamp INTEGER NOT NULL,
          file TEXT,
          linesAdded INTEGER,
          linesDeleted INTEGER,
          FOREIGN KEY(sessionId) REFERENCES sessions(id)
        );

        CREATE INDEX IF NOT EXISTS idx_sessions_time ON sessions(startTime);
        CREATE INDEX IF NOT EXISTS idx_stuck_timestamp ON stuck_events(timestamp);
        CREATE INDEX IF NOT EXISTS idx_edits_session ON edits(sessionId);
      `)}catch(e){console.error("Failed to initialize database:",e)}}loadSettings(){let e=Me.workspace.getConfiguration("codemuse");this.learningEnabled=e.get("learningMode",!0)}setLearningMode(e){this.learningEnabled=e}isLearningEnabled(){return this.learningEnabled}startSession(e){if(!this.learningEnabled||!this.db)return;this.currentSession={startTime:Date.now(),filesEdited:[],linesChanged:0,language:e};let s=this.db.prepare("INSERT INTO sessions (startTime, language) VALUES (?, ?)").run(this.currentSession.startTime,e);this.currentSession.id=s.lastInsertRowid}endSession(){if(!this.currentSession||!this.db)return;this.db.prepare("UPDATE sessions SET endTime = ?, filesEdited = ?, linesChanged = ? WHERE id = ?").run(Date.now(),JSON.stringify(this.currentSession.filesEdited),this.currentSession.linesChanged,this.currentSession.id),this.currentSession=null}trackEdit(e,n,s){if(!this.learningEnabled||!this.db||!this.currentSession)return;this.currentSession.filesEdited.includes(e)||this.currentSession.filesEdited.push(e),this.currentSession.linesChanged+=n+s,this.db.prepare("INSERT INTO edits (sessionId, timestamp, file, linesAdded, linesDeleted) VALUES (?, ?, ?, ?, ?)").run(this.currentSession.id,Date.now(),e,n,s)}logStuckEvent(e,n,s,i){return!this.learningEnabled||!this.db?-1:this.db.prepare("INSERT INTO stuck_events (timestamp, file, line, function, context, resolved) VALUES (?, ?, ?, ?, ?, 0)").run(Date.now(),e,n,s,i).lastInsertRowid}markStuckResolved(e){if(!this.db)return;this.db.prepare("UPDATE stuck_events SET resolved = 1 WHERE id = ?").run(e)}getRecentStuckEvents(e=10){return this.db?this.db.prepare("SELECT * FROM stuck_events ORDER BY timestamp DESC LIMIT ?").all(e):[]}analyzeStyle(e,n){let s=e.split(`
`),i=s.filter(C=>C.trim().length>0),o=/\b(?:const|let|var|function|class|def|fn)\s+([a-zA-Z_][a-zA-Z0-9_]*)/g,r=[],a;for(;(a=o.exec(e))!==null;)r.push(a[1]);let l=r.length>0?r.reduce((C,ee)=>C+ee.length,0)/r.length:0,c=s.filter(C=>/^\s+/.test(C)),u=c.filter(C=>C.startsWith("	")).length,v=c.filter(C=>C.startsWith(" ")).length,g="spaces";u>v*2?g="tabs":v>0&&u>0&&(g="mixed");let f=c.filter(C=>C.startsWith(" ")).map(C=>C.match(/^ +/)[0].length),p=f.length>0?Math.round(f.reduce((C,ee)=>C+ee,0)/f.length):2,b=/\/\/|\/\*|\*\/|#|<!--|-->/g,Z=(e.match(b)||[]).length/i.length*100,$e=/function\s+\w+|=>\s*{|def\s+\w+|fn\s+\w+/g,oe=e.match($e)||[],Ue=oe.length>0?i.length/oe.length:0;return{avgVariableNameLength:l,indentationStyle:g,indentSize:p,commentDensity:Z,avgFunctionLength:Ue,commonPatterns:[]}}saveStyleMetrics(e,n,s){if(!this.learningEnabled||!this.db)return;this.db.prepare(`
      INSERT INTO style_metrics
      (timestamp, language, avgVariableNameLength, indentationStyle, indentSize, commentDensity, avgFunctionLength, sampleCode)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(Date.now(),e,n.avgVariableNameLength,n.indentationStyle,n.indentSize,n.commentDensity,n.avgFunctionLength,s)}getStyleProfile(e){if(!this.db)return null;let n=e?"SELECT * FROM style_metrics WHERE language = ? ORDER BY timestamp DESC LIMIT 20":"SELECT * FROM style_metrics ORDER BY timestamp DESC LIMIT 20",s=e?this.db.prepare(n):this.db.prepare(n),i=e?s.all(e):s.all();if(i.length===0)return null;let o=i.reduce((a,l)=>(a.avgVariableNameLength+=l.avgVariableNameLength||0,a.indentSize+=l.indentSize||0,a.commentDensity+=l.commentDensity||0,a.avgFunctionLength+=l.avgFunctionLength||0,a),{avgVariableNameLength:0,indentSize:0,commentDensity:0,avgFunctionLength:0}),r=i.length;return{avgVariableNameLength:o.avgVariableNameLength/r,indentationStyle:i[0].indentationStyle||"spaces",indentSize:Math.round(o.indentSize/r),commentDensity:o.commentDensity/r,avgFunctionLength:o.avgFunctionLength/r,commonPatterns:[]}}getAnalytics(){if(!this.db)return{totalSessions:0,totalTimeMinutes:0,stuckMoments:0,resolvedStuckMoments:0,mostEditedFiles:[],styleProfile:{avgVariableNameLength:0,indentationStyle:"spaces",indentSize:2,commentDensity:0,avgFunctionLength:0,commonPatterns:[]},recentActivity:[]};let n=this.db.prepare("SELECT COUNT(*) as count FROM sessions").get().count,i=this.db.prepare("SELECT SUM(endTime - startTime) as total FROM sessions WHERE endTime IS NOT NULL").get().total||0,o=Math.round(i/6e4),a=this.db.prepare("SELECT COUNT(*) as count, SUM(resolved) as resolved FROM stuck_events").get(),l=a.count,c=a.resolved||0,v=this.db.prepare(`
      SELECT file, COUNT(*) as count
      FROM edits
      GROUP BY file
      ORDER BY count DESC
      LIMIT 5
    `).all().map(Z=>Z.file),g=this.getStyleProfile()||{avgVariableNameLength:0,indentationStyle:"spaces",indentSize:2,commentDensity:0,avgFunctionLength:0,commonPatterns:[]},p=Date.now()-7*24*60*60*1e3,P=this.db.prepare(`
      SELECT DATE(timestamp/1000, 'unixepoch') as date, COUNT(*) as edits
      FROM edits
      WHERE timestamp >= ?
      GROUP BY date
      ORDER BY date DESC
    `).all(p);return{totalSessions:n,totalTimeMinutes:o,stuckMoments:l,resolvedStuckMoments:c,mostEditedFiles:v,styleProfile:g,recentActivity:P}}exportToMarkdown(){let e=this.getAnalytics(),n=this.getRecentStuckEvents(5),s=`# CodeMuse Learning Report

`;return s+=`Generated: ${new Date().toLocaleString()}

`,s+=`## Overview

`,s+=`- **Total Sessions**: ${e.totalSessions}
`,s+=`- **Total Time**: ${e.totalTimeMinutes} minutes
`,s+=`- **Stuck Moments**: ${e.stuckMoments} (${e.resolvedStuckMoments} resolved)

`,s+=`## Coding Style Profile

`,s+=`- **Avg Variable Name Length**: ${e.styleProfile.avgVariableNameLength.toFixed(1)} characters
`,s+=`- **Indentation**: ${e.styleProfile.indentationStyle} (${e.styleProfile.indentSize} ${e.styleProfile.indentationStyle==="spaces"?"spaces":"tabs"})
`,s+=`- **Comment Density**: ${e.styleProfile.commentDensity.toFixed(1)} per 100 lines
`,s+=`- **Avg Function Length**: ${e.styleProfile.avgFunctionLength.toFixed(1)} lines

`,s+=`## Most Edited Files

`,e.mostEditedFiles.forEach((i,o)=>{s+=`${o+1}. ${i}
`}),s+=`
## Recent Stuck Moments

`,n.forEach(i=>{s+=`- **${i.file}:${i.line}** (${new Date(i.timestamp).toLocaleString()})
`,s+=`  ${i.resolved?"\u2705 Resolved":"\u23F3 Unresolved"}

`}),s}close(){this.currentSession&&this.endSession(),this.db&&this.db.close()}};var I=w(require("vscode")),_e=w(require("path")),j=class{constructor(){this.pendingEvents=[];this.isOnline=!0;this.userId="";this.apiEndpoint="";this.maxRetries=3;this.retryDelay=5e3;this.initialize()}async initialize(){let e=I.workspace.getConfiguration("codemuse");if(this.userId=e.get("userId")||await this.generateUserId(),this.apiEndpoint=e.get("dashboardApiEndpoint")||"http://localhost:3001/api/log",!e.get("enableAnalytics",!0)){console.log("CodeMuse analytics disabled by user");return}await this.flushPendingEvents(),setInterval(()=>{this.flushPendingEvents()},3e4)}async generateUserId(){let e=I.env.machineId,n=I.workspace.name||"unknown",s=`${e}-${n}`.replace(/[^a-zA-Z0-9-_]/g,"");return await I.workspace.getConfiguration("codemuse").update("userId",s,I.ConfigurationTarget.Global),s}async logEvent(e){I.workspace.getConfiguration("codemuse").get("enableAnalytics",!0)&&(this.pendingEvents.push(e),this.isOnline&&await this.sendEvent(e))}async sendEvent(e){try{let n={userId:this.userId,...e,fileName:_e.basename(e.fileName)},s=await fetch(this.apiEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(s.ok){let i=this.pendingEvents.indexOf(e);return i>-1&&this.pendingEvents.splice(i,1),!0}else return console.error("Failed to send event:",s.statusText),this.isOnline=!1,!1}catch(n){return console.error("Error sending event:",n),this.isOnline=!1,!1}}async flushPendingEvents(){if(this.pendingEvents.length===0)return;let e=[...this.pendingEvents];for(let n of e)await this.sendEvent(n)&&console.log("Event flushed successfully");this.pendingEvents.length===0&&(this.isOnline=!0)}getUserId(){return this.userId}getPendingEventsCount(){return this.pendingEvents.length}setApiEndpoint(e){this.apiEndpoint=e}clearPendingEvents(){this.pendingEvents=[]}};var d=w(require("vscode")),ie=w(require("open")),q=class{constructor(e,n,s,i,o){this.gemini=e;this.learning=n;this.context=s;this.refactorProvider=i;this.eventLogger=o}getSelectedCode(){let e=d.window.activeTextEditor;if(!e||e.selection.isEmpty)return d.window.showWarningMessage("Please select some code first."),null;let n=e.document.getText(e.selection),s=e.document.languageId;return{code:n,language:s,editor:e}}isOffline(){return d.workspace.getConfiguration("codemuse").get("offlineMode",!1)}async refactorCode(){if(this.isOffline()){d.window.showInformationMessage("Refactor requires online mode. Disable offline mode in settings.");return}let e=this.getSelectedCode();if(!e)return;let{code:n,language:s,editor:i}=e;try{await d.window.withProgress({location:d.ProgressLocation.Notification,title:"CodeMuse: Refactoring code...",cancellable:!1},async()=>{let o=this.learning.getStyleProfile(s),r=await this.gemini.refactorCode(n,s,o);await this.eventLogger.logEvent({command:"Refactor Code",fileName:i.document.fileName,language:s,codeSnippet:n.substring(0,200),prediction:r.refactored.substring(0,200),lineNumber:i.selection.start.line,timestamp:Date.now()});let a=d.Uri.parse(`codemuse:refactor-${Date.now()}.${s}`);this.refactorProvider.setContent(a,r.refactored),await d.commands.executeCommand("vscode.diff",i.document.uri,a,"Original \u2194 Refactored",{preview:!0}),d.window.showInformationMessage(`Refactor suggestion: ${r.explanation}`)})}catch(o){d.window.showErrorMessage(`Refactor failed: ${o.message}`)}}async explainCode(){if(this.isOffline()){d.window.showInformationMessage("Explain requires online mode. Disable offline mode in settings.");return}let e=this.getSelectedCode();if(!e)return;let{code:n,language:s}=e;try{await d.window.withProgress({location:d.ProgressLocation.Notification,title:"CodeMuse: Explaining code...",cancellable:!1},async()=>{let i=await this.gemini.explainCode(n,s),o=i.details.map((l,c)=>`${c+1}. ${l}`).join(`
`),r=`**${i.summary}**

${o}

Complexity: ${i.complexity}`,a=d.window.createWebviewPanel("codemuseExplanation","Code Explanation",d.ViewColumn.Beside,{});a.webview.html=this.getExplanationHtml(i)})}catch(i){d.window.showErrorMessage(`Explanation failed: ${i.message}`)}}getExplanationHtml(e){return`<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: var(--vscode-font-family); padding: 20px; }
    h2 { color: var(--vscode-editor-foreground); }
    .summary { font-size: 1.1em; margin: 15px 0; font-weight: 500; }
    .details { margin: 20px 0; }
    .details li { margin: 10px 0; line-height: 1.6; }
    .complexity {
      display: inline-block;
      padding: 5px 10px;
      border-radius: 3px;
      background: var(--vscode-badge-background);
      color: var(--vscode-badge-foreground);
    }
  </style>
</head>
<body>
  <h2>Code Explanation</h2>
  <div class="summary">${e.summary}</div>
  <h3>Details:</h3>
  <ul class="details">
    ${e.details.map(n=>`<li>${n}</li>`).join("")}
  </ul>
  <p><strong>Complexity:</strong> <span class="complexity">${e.complexity}</span></p>
</body>
</html>`}async suggestImprovement(){if(this.isOffline()){d.window.showInformationMessage("Suggestions require online mode.");return}let e=this.getSelectedCode();if(!e)return;let{code:n,language:s}=e;try{await d.window.withProgress({location:d.ProgressLocation.Notification,title:"CodeMuse: Analyzing for improvements...",cancellable:!1},async()=>{let i=await this.gemini.suggestImprovement(n,s),o=d.window.createWebviewPanel("codemuseSuggestions","Improvement Suggestions",d.ViewColumn.Beside,{});o.webview.html=`<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: var(--vscode-font-family); padding: 20px; }
    pre { background: var(--vscode-textCodeBlock-background); padding: 10px; border-radius: 3px; }
  </style>
</head>
<body>
  <h2>Improvement Suggestions</h2>
  <pre>${i}</pre>
</body>
</html>`})}catch(i){d.window.showErrorMessage(`Suggestion failed: ${i.message}`)}}async generateComments(){if(this.isOffline()){d.window.showInformationMessage("Comment generation requires online mode.");return}let e=this.getSelectedCode();if(!e)return;let{code:n,language:s,editor:i}=e;try{await d.window.withProgress({location:d.ProgressLocation.Notification,title:"CodeMuse: Generating comments...",cancellable:!1},async()=>{let o=await this.gemini.generateComments(n,s);await i.edit(r=>{r.replace(i.selection,o)}),d.window.showInformationMessage("Comments added successfully!")})}catch(o){d.window.showErrorMessage(`Comment generation failed: ${o.message}`)}}async debugCode(){if(this.isOffline()){d.window.showInformationMessage("Debug assistant requires online mode.");return}let e=this.getSelectedCode();if(!e)return;let{code:n,language:s,editor:i}=e;try{await d.window.withProgress({location:d.ProgressLocation.Notification,title:"CodeMuse: Analyzing for bugs...",cancellable:!1},async()=>{let o=await this.gemini.debugCode(n,s),r=d.window.createWebviewPanel("codemuseDebug","Debug Analysis",d.ViewColumn.Beside,{});r.webview.html=`<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: var(--vscode-font-family); padding: 20px; }
    .issue { color: var(--vscode-errorForeground); font-weight: bold; margin: 15px 0; }
    ul { line-height: 1.8; }
  </style>
</head>
<body>
  <h2>Debug Analysis</h2>
  <div class="issue">Issue: ${o.issue}</div>
  <h3>Suggestions:</h3>
  <ul>
    ${o.suggestions.map(a=>`<li>${a}</li>`).join("")}
  </ul>
  <h3>Next Steps:</h3>
  <ul>
    ${o.nextSteps.map(a=>`<li>${a}</li>`).join("")}
  </ul>
</body>
</html>`})}catch(o){d.window.showErrorMessage(`Debug analysis failed: ${o.message}`)}}async searchGoogle(){let e=this.getSelectedCode();if(!e)return;let s=`https://www.google.com/search?q=${encodeURIComponent(e.code.trim())}`;await(0,ie.default)(s),d.window.showInformationMessage("Opening Google search in browser...")}async askChatGPT(){let e=this.getSelectedCode();if(!e)return;let s=`https://chat.openai.com/?q=${encodeURIComponent(e.code.trim())}`;await(0,ie.default)(s),d.window.showInformationMessage("Opening ChatGPT in browser...")}async getHelp(){let e=d.window.activeTextEditor;if(!e){d.window.showWarningMessage("No active editor.");return}let n=e.selection.active,s=e.document.fileName,i=n.line,o=e.document.getText(),r=e.document.languageId,a=this.getFunctionNameAtPosition(e.document,n),l=Math.max(0,i-5),c=Math.min(e.document.lineCount-1,i+5),u=e.document.getText(new d.Range(l,0,c,999)),v=this.learning.logStuckEvent(s,i,a,u);if(this.isOffline()){d.window.showInformationMessage("Stuck moment logged locally. Enable online mode for AI assistance.");return}try{await d.window.withProgress({location:d.ProgressLocation.Notification,title:"CodeMuse: Analyzing context...",cancellable:!1},async()=>{let g=await this.gemini.debugCode(u,r,`User is stuck at line ${i}`),f=await d.window.showInformationMessage(`${g.issue}

Suggestions:
${g.suggestions.slice(0,2).join(`
`)}`,"View Details","Mark Resolved");f==="Mark Resolved"?(this.learning.markStuckResolved(v),d.window.showInformationMessage("Marked as resolved!")):f==="View Details"&&this.debugCode()})}catch(g){d.window.showErrorMessage(`Help failed: ${g.message}`)}}getFunctionNameAtPosition(e,n){for(let s=n.line;s>=Math.max(0,n.line-20);s--){let o=e.lineAt(s).text.match(/function\s+(\w+)|const\s+(\w+)\s*=|class\s+(\w+)/);if(o)return o[1]||o[2]||o[3]||"unknown"}return"unknown"}async toggleLearning(){let e=this.learning.isLearningEnabled();this.learning.setLearningMode(!e),await d.workspace.getConfiguration("codemuse").update("learningMode",!e,d.ConfigurationTarget.Global);let s=e?"disabled":"enabled";d.window.showInformationMessage(`Learning mode ${s}`)}};var Ae=w(require("vscode")),K=class{constructor(e,n,s){this._extensionUri=e;this.gemini=n;this.learning=s}resolveWebviewView(e,n,s){this._view=e,e.webview.options={enableScripts:!0,localResourceRoots:[this._extensionUri]},e.webview.html=this._getHtmlForWebview(e.webview),e.webview.onDidReceiveMessage(async i=>{switch(i.type){case"askQuestion":await this.handleQuestion(i.question);break}})}async handleQuestion(e){try{let n=Ae.window.activeTextEditor,s=n?n.document.getText():void 0,i=n?n.document.languageId:void 0,o=await this.gemini.answerQuestion(e,s,i);this._view?.webview.postMessage({type:"answer",question:e,answer:o})}catch(n){this._view?.webview.postMessage({type:"error",message:n.message})}}_getHtmlForWebview(e){return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CodeMuse Chat</title>
  <style>
    body {
      padding: 10px;
      font-family: var(--vscode-font-family);
      color: var(--vscode-foreground);
    }
    #messages {
      height: calc(100vh - 100px);
      overflow-y: auto;
      margin-bottom: 10px;
      padding: 10px;
      border: 1px solid var(--vscode-panel-border);
      border-radius: 4px;
    }
    .message {
      margin: 10px 0;
      padding: 10px;
      border-radius: 4px;
    }
    .question {
      background: var(--vscode-input-background);
      text-align: right;
    }
    .answer {
      background: var(--vscode-editor-background);
    }
    .error {
      background: var(--vscode-inputValidation-errorBackground);
      color: var(--vscode-inputValidation-errorForeground);
    }
    #input-container {
      display: flex;
      gap: 5px;
    }
    #question-input {
      flex: 1;
      padding: 8px;
      background: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border: 1px solid var(--vscode-input-border);
      border-radius: 3px;
    }
    button {
      padding: 8px 16px;
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      border: none;
      border-radius: 3px;
      cursor: pointer;
    }
    button:hover {
      background: var(--vscode-button-hoverBackground);
    }
    .hint {
      font-size: 0.9em;
      color: var(--vscode-descriptionForeground);
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <h3>CodeMuse Chat</h3>
  <div id="messages"></div>
  <div id="input-container">
    <input type="text" id="question-input" placeholder="Ask about your code..." />
    <button onclick="askQuestion()">Ask</button>
  </div>
  <div class="hint">
    \u{1F4A1} Tip: Open a file to get contextual answers about your code!
  </div>

  <script>
    const vscode = acquireVsCodeApi();
    const messagesDiv = document.getElementById('messages');
    const input = document.getElementById('question-input');

    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        askQuestion();
      }
    });

    function askQuestion() {
      const question = input.value.trim();
      if (!question) return;

      addMessage('question', question);
      input.value = '';

      vscode.postMessage({
        type: 'askQuestion',
        question
      });

      addMessage('answer', 'Thinking...');
    }

    function addMessage(type, text) {
      const msg = document.createElement('div');
      msg.className = 'message ' + type;
      msg.textContent = text;
      messagesDiv.appendChild(msg);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    window.addEventListener('message', event => {
      const message = event.data;

      switch (message.type) {
        case 'answer':
          const lastMsg = messagesDiv.lastChild;
          if (lastMsg && lastMsg.textContent === 'Thinking...') {
            messagesDiv.removeChild(lastMsg);
          }
          addMessage('answer', message.answer);
          break;
        case 'error':
          addMessage('error', 'Error: ' + message.message);
          break;
      }
    });
  </script>
</body>
</html>`}};var z=w(require("vscode")),W=class{constructor(e,n){this._extensionUri=e;this.learning=n}resolveWebviewView(e,n,s){this._view=e,e.webview.options={enableScripts:!0,localResourceRoots:[this._extensionUri]},e.webview.html=this._getHtmlForWebview(e.webview),e.webview.onDidReceiveMessage(async i=>{switch(i.type){case"refresh":this.updateAnalytics();break;case"export":this.exportReport();break}}),this.updateAnalytics()}updateAnalytics(){let e=this.learning.getAnalytics();this._view?.webview.postMessage({type:"analytics",data:e})}async exportReport(){let e=this.learning.exportToMarkdown(),n=await z.workspace.openTextDocument({content:e,language:"markdown"});await z.window.showTextDocument(n)}_getHtmlForWebview(e){return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Learning Analytics</title>
  <style>
    body {
      padding: 15px;
      font-family: var(--vscode-font-family);
      color: var(--vscode-foreground);
    }
    h3 {
      margin-top: 0;
      border-bottom: 1px solid var(--vscode-panel-border);
      padding-bottom: 10px;
    }
    .stat-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin: 15px 0;
    }
    .stat-card {
      background: var(--vscode-editor-background);
      padding: 15px;
      border-radius: 4px;
      border: 1px solid var(--vscode-panel-border);
    }
    .stat-value {
      font-size: 1.8em;
      font-weight: bold;
      color: var(--vscode-textLink-foreground);
    }
    .stat-label {
      font-size: 0.9em;
      color: var(--vscode-descriptionForeground);
      margin-top: 5px;
    }
    .section {
      margin: 20px 0;
    }
    .section-title {
      font-weight: bold;
      margin-bottom: 10px;
      color: var(--vscode-editor-foreground);
    }
    .metric {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid var(--vscode-widget-border);
    }
    .metric-label {
      color: var(--vscode-descriptionForeground);
    }
    .metric-value {
      font-weight: 500;
    }
    button {
      width: 100%;
      padding: 10px;
      margin: 5px 0;
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      border: none;
      border-radius: 3px;
      cursor: pointer;
      font-size: 0.9em;
    }
    button:hover {
      background: var(--vscode-button-hoverBackground);
    }
    .file-list {
      list-style: none;
      padding: 0;
    }
    .file-list li {
      padding: 5px 0;
      font-size: 0.9em;
      color: var(--vscode-editor-foreground);
    }
  </style>
</head>
<body>
  <h3>Learning Analytics</h3>

  <div class="stat-grid">
    <div class="stat-card">
      <div class="stat-value" id="total-sessions">0</div>
      <div class="stat-label">Sessions</div>
    </div>
    <div class="stat-card">
      <div class="stat-value" id="total-time">0</div>
      <div class="stat-label">Minutes</div>
    </div>
    <div class="stat-card">
      <div class="stat-value" id="stuck-moments">0</div>
      <div class="stat-label">Stuck Moments</div>
    </div>
    <div class="stat-card">
      <div class="stat-value" id="resolved-stuck">0</div>
      <div class="stat-label">Resolved</div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Coding Style Profile</div>
    <div class="metric">
      <span class="metric-label">Avg Variable Length</span>
      <span class="metric-value" id="var-length">-</span>
    </div>
    <div class="metric">
      <span class="metric-label">Indentation</span>
      <span class="metric-value" id="indentation">-</span>
    </div>
    <div class="metric">
      <span class="metric-label">Comment Density</span>
      <span class="metric-value" id="comment-density">-</span>
    </div>
    <div class="metric">
      <span class="metric-label">Avg Function Length</span>
      <span class="metric-value" id="func-length">-</span>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Most Edited Files</div>
    <ul class="file-list" id="file-list">
      <li>No files yet</li>
    </ul>
  </div>

  <button onclick="refresh()">Refresh</button>
  <button onclick="exportReport()">Export Report</button>

  <script>
    const vscode = acquireVsCodeApi();

    function refresh() {
      vscode.postMessage({ type: 'refresh' });
    }

    function exportReport() {
      vscode.postMessage({ type: 'export' });
    }

    window.addEventListener('message', event => {
      const message = event.data;

      if (message.type === 'analytics') {
        const data = message.data;

        document.getElementById('total-sessions').textContent = data.totalSessions;
        document.getElementById('total-time').textContent = data.totalTimeMinutes;
        document.getElementById('stuck-moments').textContent = data.stuckMoments;
        document.getElementById('resolved-stuck').textContent = data.resolvedStuckMoments;

        const style = data.styleProfile;
        document.getElementById('var-length').textContent = style.avgVariableNameLength.toFixed(1) + ' chars';
        document.getElementById('indentation').textContent = style.indentationStyle + ' (' + style.indentSize + ')';
        document.getElementById('comment-density').textContent = style.commentDensity.toFixed(1) + '/100 lines';
        document.getElementById('func-length').textContent = style.avgFunctionLength.toFixed(1) + ' lines';

        const fileList = document.getElementById('file-list');
        if (data.mostEditedFiles.length > 0) {
          fileList.innerHTML = data.mostEditedFiles.map(file =>
            '<li>' + file.split(/[\\/]/).pop() + '</li>'
          ).join('');
        }
      }
    });
  </script>
</body>
</html>`}};var Le=w(require("vscode")),X=class{constructor(){this.refactoredContent=new Map;this._onDidChange=new Le.EventEmitter;this.onDidChange=this._onDidChange.event}setContent(e,n){this.refactoredContent.set(e.toString(),n),this._onDidChange.fire(e)}provideTextDocumentContent(e){return this.refactoredContent.get(e.toString())||"// No refactored content available"}clear(){this.refactoredContent.clear()}};var h=w(require("vscode")),J=class{constructor(e,n){this.gemini=e;this.eventLogger=n;this.isEnabled=!0;this.lastPredictionTime=0;this.minTimeBetweenPredictions=1e3}async provideInlineCompletionItems(e,n,s,i){if(!this.isEnabled)return;let o=Date.now();if(!(o-this.lastPredictionTime<this.minTimeBetweenPredictions||(this.lastPredictionTime=o,h.workspace.getConfiguration("codemuse").get("offlineMode",!1))))try{let l=this.getCodeContext(e,n);if(l.length===0)return;let c=e.languageId,u=await this.gemini.predictNextLines(l,c);return!u||u.trim().length===0?void 0:(await this.eventLogger.logEvent({command:"Predict Next Lines",fileName:e.fileName,language:c,codeSnippet:l.substring(0,200),prediction:u.substring(0,200),lineNumber:n.line,timestamp:Date.now()}),[new h.InlineCompletionItem(u,new h.Range(n,n))])}catch(l){console.error("Error in predictive completion:",l);return}}getCodeContext(e,n){let s=Math.max(0,n.line-20),i=n.line,o=[];for(let r=s;r<=i;r++)r===n.line?o.push(e.lineAt(r).text.substring(0,n.character)):o.push(e.lineAt(r).text);return o.join(`
`)}setEnabled(e){this.isEnabled=e}isProviderEnabled(){return this.isEnabled}};async function De(t,e){let n=h.window.activeTextEditor;if(!n){h.window.showWarningMessage("No active editor.");return}if(h.workspace.getConfiguration("codemuse").get("offlineMode",!1)){h.window.showInformationMessage("Predictive completion requires online mode.");return}let o=n.document,r=n.selection.active;try{await h.window.withProgress({location:h.ProgressLocation.Notification,title:"CodeMuse: Predicting next lines...",cancellable:!1},async()=>{let a=Math.max(0,r.line-20),l=r.line,c=[];for(let p=a;p<=l;p++)p===r.line?c.push(o.lineAt(p).text.substring(0,r.character)):c.push(o.lineAt(p).text);let u=c.join(`
`),v=o.languageId,g=await t.predictNextLines(u,v);if(!g||g.trim().length===0){h.window.showInformationMessage("No prediction available for current context.");return}await e.logEvent({command:"Manual Predict Next Lines",fileName:o.fileName,language:v,codeSnippet:u.substring(0,200),prediction:g.substring(0,200),lineNumber:r.line,timestamp:Date.now()});let f=await h.window.showQuickPick([{label:"\u2705 Insert Prediction",value:"insert"},{label:"\u{1F441}\uFE0F Preview Only",value:"preview"},{label:"\u274C Cancel",value:"cancel"}],{placeHolder:"AI Prediction Ready"});if(f?.value==="insert")await n.edit(p=>{p.insert(r,g)}),h.window.showInformationMessage("Prediction inserted!");else if(f?.value==="preview"){let p=await h.workspace.openTextDocument({content:`// AI Prediction:
${g}`,language:v});await h.window.showTextDocument(p,h.ViewColumn.Beside)}})}catch(a){h.window.showErrorMessage(`Prediction failed: ${a.message}`)}}var O,y,D,T;async function bt(t){console.log("CodeMuse extension activated!"),console.log("Extension URI:",t.extensionUri),console.log("Extension URI fsPath:",t.extensionUri?.fsPath);try{let e=Pe.join(ke.homedir(),".codemuse");console.log("CodeMuse storage path:",e),Q.existsSync(e)||(Q.mkdirSync(e,{recursive:!0}),console.log("Created storage directory:",e)),O=new Y,y=new H(e),D=new j;let n=new X;t.subscriptions.push(m.workspace.registerTextDocumentContentProvider("codemuse",n));let s=new J(O,D);t.subscriptions.push(m.languages.registerInlineCompletionItemProvider({pattern:"**"},s)),T=new q(O,y,t,n,D),console.log("All services initialized successfully");let i=new K(t.extensionUri,O,y),o=new W(t.extensionUri,y);t.subscriptions.push(m.window.registerWebviewViewProvider("codemuse.chatView",i)),t.subscriptions.push(m.window.registerWebviewViewProvider("codemuse.analyticsView",o)),t.subscriptions.push(m.commands.registerCommand("codemuse.refactor",()=>T.refactorCode())),t.subscriptions.push(m.commands.registerCommand("codemuse.explain",()=>T.explainCode())),t.subscriptions.push(m.commands.registerCommand("codemuse.suggest",()=>T.suggestImprovement())),t.subscriptions.push(m.commands.registerCommand("codemuse.generateComments",()=>T.generateComments())),t.subscriptions.push(m.commands.registerCommand("codemuse.debug",()=>T.debugCode())),t.subscriptions.push(m.commands.registerCommand("codemuse.searchGoogle",()=>T.searchGoogle())),t.subscriptions.push(m.commands.registerCommand("codemuse.askChatGPT",()=>T.askChatGPT())),t.subscriptions.push(m.commands.registerCommand("codemuse.openChat",()=>{m.commands.executeCommand("codemuse.chatView.focus")})),t.subscriptions.push(m.commands.registerCommand("codemuse.getHelp",()=>T.getHelp())),t.subscriptions.push(m.commands.registerCommand("codemuse.toggleLearning",()=>T.toggleLearning())),t.subscriptions.push(m.commands.registerCommand("codemuse.predictNextLines",()=>De(O,D))),t.subscriptions.push(m.commands.registerCommand("codemuse.showUserId",async()=>{let c=D.getUserId(),u=await m.window.showInformationMessage(`Your CodeMuse User ID:
${c}`,"Copy to Clipboard","Open Dashboard");u==="Copy to Clipboard"?(m.env.clipboard.writeText(c),m.window.showInformationMessage("User ID copied to clipboard!")):u==="Open Dashboard"&&m.env.openExternal(m.Uri.parse(`http://localhost:3000?userId=${c}`))})),t.subscriptions.push(m.workspace.onDidChangeTextDocument(c=>{if(!y.isLearningEnabled())return;let u=c.contentChanges;if(u.length===0)return;let v=c.document.fileName,g=u.reduce((p,b)=>p+b.text.split(`
`).length-1,0),f=u.reduce((p,b)=>p+b.range.end.line-b.range.start.line,0);if(y.trackEdit(v,g,f),Math.random()<.05&&c.document.getText().length>100){let p=c.document.getText(),b=c.document.languageId,P=y.analyzeStyle(p,b);y.saveStyleMetrics(b,P,p.substring(0,500))}})),(()=>{let c=m.window.activeTextEditor;c&&y.startSession(c.document.languageId)})(),t.subscriptions.push(m.window.onDidChangeActiveTextEditor(c=>{c&&y.isLearningEnabled()&&(y.endSession(),y.startSession(c.document.languageId))})),t.subscriptions.push(m.workspace.onDidChangeConfiguration(c=>{if((c.affectsConfiguration("codemuse.geminiApiKey")||c.affectsConfiguration("codemuse.modelName"))&&O.refresh(),c.affectsConfiguration("codemuse.learningMode")){let u=m.workspace.getConfiguration("codemuse");y.setLearningMode(u.get("learningMode",!0))}}));let a=m.window.createStatusBarItem(m.StatusBarAlignment.Right,100);a.text="$(robot) CodeMuse",a.tooltip="Click to toggle learning mode",a.command="codemuse.toggleLearning",a.show(),t.subscriptions.push(a);let l=()=>{y.isLearningEnabled()?(a.text="$(robot) CodeMuse",a.backgroundColor=void 0):(a.text="$(robot) CodeMuse (Paused)",a.backgroundColor=new m.ThemeColor("statusBarItem.warningBackground"))};l(),setInterval(l,2e3),m.window.showInformationMessage("CodeMuse is ready! Right-click selected code to get started.")}catch(e){throw console.error("Error activating CodeMuse:",e),m.window.showErrorMessage(`CodeMuse activation failed: ${e.message||e}`),e}}function wt(){y&&y.close()}0&&(module.exports={activate,deactivate});
/*! Bundled license information:

@google/generative-ai/dist/index.mjs:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@google/generative-ai/dist/index.mjs:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
