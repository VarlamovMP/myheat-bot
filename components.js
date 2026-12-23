(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["MHObject"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"card-widget\">\n  <div class=\"d-flex mb-20 justify-content-between\">\n    <div class=\"left-block db-obj-state\">\n      ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_top"))(env, context, frame, runtime, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
output += t_1;
output += "\n    </div>\n    <div class=\"d-flex justify-content-end align-items-start right-block gap-10\">\n      ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_top"))(env, context, frame, runtime, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
output += t_3;
output += "\n    </div>\n  </div>\n  <div class=\"d-flex flex-column\">\n    ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("middle"))(env, context, frame, runtime, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
output += t_5;
output += "\n    ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("after_middle"))(env, context, frame, runtime, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
output += t_7;
output += "\n  </div>\n  <div class=\"mt-auto db-obj-state\">\n    <div class=\"d-flex align-items-end justify-content-between gap-5\">\n      <div>";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_main"))(env, context, frame, runtime, function(t_10,t_9) {
if(t_10) { cb(t_10); return; }
output += t_9;
output += "</div>\n      <div>";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_main"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "</div>\n    </div>\n  </div>\n  <div class=\"pt-5\">\n    ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("bottom"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n  </div>\n</div>";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_top(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 9;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_top(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 9;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_middle(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 7;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_after_middle(env, context, frame, runtime, cb) {
var lineno = 11;
var colno = 7;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_main(env, context, frame, runtime, cb) {
var lineno = 15;
var colno = 14;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_main(env, context, frame, runtime, cb) {
var lineno = 16;
var colno = 14;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_bottom(env, context, frame, runtime, cb) {
var lineno = 20;
var colno = 7;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_left_top: b_left_top,
b_right_top: b_right_top,
b_middle: b_middle,
b_after_middle: b_after_middle,
b_left_main: b_left_main,
b_right_main: b_right_main,
b_bottom: b_bottom,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["MHMode"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("MHObject", true, "MHMode", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("buttons", false, "MHMode", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("buttons", t_4);
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_top"))(env, context, frame, runtime, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
output += t_7;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_top"))(env, context, frame, runtime, function(t_10,t_9) {
if(t_10) { cb(t_10); return; }
output += t_9;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("middle"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_main"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_top(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
var t_15;
t_15 = (runtime.contextOrFrameLookup(context, frame, "active")?"active":"");
frame.set("classes", t_15, true);
if(frame.topLevel) {
context.setVariable("classes", t_15);
}
if(frame.topLevel) {
context.addExport("classes", t_15);
}
output += "\n  ";
output += runtime.suppressValue((lineno = 5, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"play"), "buttons[\"play\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "activate"),"classes": runtime.contextOrFrameLookup(context, frame, "classes")})])), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_top(env, context, frame, runtime, cb) {
var lineno = 8;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "setting")) {
output += "\n    ";
output += runtime.suppressValue((lineno = 10, colno = 22, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"setting"), "buttons[\"setting\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "setting"),"classes": "txt-primary"})])), env.opts.autoescape);
output += "\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_middle(env, context, frame, runtime, cb) {
var lineno = 14;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"mb-15\">\n    <p class=\"lh-1 small txt-grey2 mb-5\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "type"), env.opts.autoescape);
output += "</p>\n    <h4 class=\"txt-dark lh-1 word-break mb-5\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_main(env, context, frame, runtime, cb) {
var lineno = 21;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "color")) {
output += "\n    <div\n        class=\"heating-mode-bg rounded-30\"\n        style=\"background-color:";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "color"), env.opts.autoescape);
output += "\">\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_left_top: b_left_top,
b_right_top: b_right_top,
b_middle: b_middle,
b_left_main: b_left_main,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["MHScript"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("MHObject", true, "MHScript", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("buttons", false, "MHScript", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("buttons", t_4);
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_top"))(env, context, frame, runtime, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
output += t_7;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_top"))(env, context, frame, runtime, function(t_10,t_9) {
if(t_10) { cb(t_10); return; }
output += t_9;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("middle"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_main"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_top(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
var t_15;
t_15 = (runtime.contextOrFrameLookup(context, frame, "active")?"active":"");
frame.set("classes", t_15, true);
if(frame.topLevel) {
context.setVariable("classes", t_15);
}
if(frame.topLevel) {
context.addExport("classes", t_15);
}
output += "\n  ";
output += runtime.suppressValue((lineno = 5, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"play"), "buttons[\"play\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "activate"),"classes": runtime.contextOrFrameLookup(context, frame, "classes")})])), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_top(env, context, frame, runtime, cb) {
var lineno = 8;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "setting")) {
output += "\n    ";
output += runtime.suppressValue((lineno = 10, colno = 22, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"setting"), "buttons[\"setting\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "setting"),"classes": "txt-primary"})])), env.opts.autoescape);
output += "\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_middle(env, context, frame, runtime, cb) {
var lineno = 14;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"mb-15\">\n    <p class=\"lh-1 small txt-grey2 mb-5\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "type"), env.opts.autoescape);
output += "</p>\n    <h4 class=\"txt-dark lh-1 word-break mb-5\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_main(env, context, frame, runtime, cb) {
var lineno = 21;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "color")) {
output += "\n    <div\n        class=\"heating-mode-bg rounded-30\"\n        style=\"background-color:";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "color"), env.opts.autoescape);
output += "\">\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_left_top: b_left_top,
b_right_top: b_right_top,
b_middle: b_middle,
b_left_main: b_left_main,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["MHSensor"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("MHObject", true, "MHSensor", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("buttons", false, "MHSensor", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("buttons", t_4);
output += "\n";
env.getTemplate("utils", false, "MHSensor", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("utils", t_7);
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_top"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_top"))(env, context, frame, runtime, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
output += t_12;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("middle"))(env, context, frame, runtime, function(t_15,t_14) {
if(t_15) { cb(t_15); return; }
output += t_14;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_main"))(env, context, frame, runtime, function(t_17,t_16) {
if(t_17) { cb(t_17); return; }
output += t_16;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_main"))(env, context, frame, runtime, function(t_19,t_18) {
if(t_19) { cb(t_19); return; }
output += t_18;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_top(env, context, frame, runtime, cb) {
var lineno = 4;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((lineno = 5, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIcon"), "utils[\"MHIcon\"]", context, [runtime.makeKeywordArgs({"id": runtime.contextOrFrameLookup(context, frame, "icon")})])), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_top(env, context, frame, runtime, cb) {
var lineno = 8;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "setting")?(lineno = 9, colno = 20, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"setting"), "buttons[\"setting\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "setting"),"classes": "card-control-icon"})])):""), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_middle(env, context, frame, runtime, cb) {
var lineno = 12;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"mb-15\">\n    <h4 class=\"txt-dark lh-1 word-break mb-5\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n    ";
if(runtime.contextOrFrameLookup(context, frame, "uses")) {
output += "\n      <p class=\"lh-1 txt-grey1 small mt-5 mb-5\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "uses"), env.opts.autoescape);
output += "</p>\n    ";
;
}
output += "\n    ";
if(runtime.contextOrFrameLookup(context, frame, "hwId")) {
output += "\n      <p class=\"lh-1 txt-grey1 small mt-5\">ID: ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "hwId"), env.opts.autoescape);
output += "</p>\n    ";
;
}
output += "\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_main(env, context, frame, runtime, cb) {
var lineno = 24;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"panel-data-row d-flex\">\n    <div class=\"db-obj-cell\">\n      <span class=\"db-obj-cell-top\" data-state=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"state"), env.opts.autoescape);
output += "\">\n        ";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"default")), env.opts.autoescape);
output += "\n      </span>\n    </div>\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_main(env, context, frame, runtime, cb) {
var lineno = 34;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"d-flex gap-5 flex-row\">\n    ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "battery")?(lineno = 36, colno = 20, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"battery"), "utils[\"battery\"]", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "battery")),"level"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "battery")),"title")])):""), env.opts.autoescape);
output += "\n    ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "signal")?(lineno = 37, colno = 19, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"signal"), "utils[\"signal\"]", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "signal")),"level"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "signal")),"title")])):""), env.opts.autoescape);
output += "\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_left_top: b_left_top,
b_right_top: b_right_top,
b_middle: b_middle,
b_left_main: b_left_main,
b_right_main: b_right_main,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["MHAlarm"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var t_1;
t_1 = (env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "dependencies"))?true:"");
frame.set("isDependence", t_1, true);
if(frame.topLevel) {
context.setVariable("isDependence", t_1);
}
if(frame.topLevel) {
context.addExport("isDependence", t_1);
}
output += "\n";
env.getTemplate((runtime.contextOrFrameLookup(context, frame, "isDependence")?"MHDependence":"MHObject"), true, "MHAlarm", false, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
parentTemplate = t_3
for(var t_2 in parentTemplate.blocks) {
context.addBlock(t_2, parentTemplate.blocks[t_2]);
}
output += "\n";
env.getTemplate("buttons", false, "MHAlarm", false, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
t_5.getExported(function(t_7,t_5) {
if(t_7) { cb(t_7); return; }
context.setVariable("buttons", t_5);
output += "\n";
env.getTemplate("utils", false, "MHAlarm", false, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
t_8.getExported(function(t_10,t_8) {
if(t_10) { cb(t_10); return; }
context.setVariable("utils", t_8);
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_top"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_top"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("middle"))(env, context, frame, runtime, function(t_16,t_15) {
if(t_16) { cb(t_16); return; }
output += t_15;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_main"))(env, context, frame, runtime, function(t_18,t_17) {
if(t_18) { cb(t_18); return; }
output += t_17;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_main"))(env, context, frame, runtime, function(t_20,t_19) {
if(t_20) { cb(t_20); return; }
output += t_19;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("bottom"))(env, context, frame, runtime, function(t_22,t_21) {
if(t_22) { cb(t_22); return; }
output += t_21;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("dependencies"))(env, context, frame, runtime, function(t_24,t_23) {
if(t_24) { cb(t_24); return; }
output += t_23;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_top(env, context, frame, runtime, cb) {
var lineno = 5;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((lineno = 6, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIcon"), "utils[\"MHIcon\"]", context, [runtime.makeKeywordArgs({"id": runtime.contextOrFrameLookup(context, frame, "icon"),"classes": "alarm-icon mr-15"})])), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_top(env, context, frame, runtime, cb) {
var lineno = 9;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "setting")?(lineno = 10, colno = 20, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"setting"), "buttons[\"setting\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "setting"),"classes": "card-control-icon"})])):""), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_middle(env, context, frame, runtime, cb) {
var lineno = 13;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "isDependence")) {
output += "\n    <h4 class=\"txt-dark lh-1 word-break\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n  ";
;
}
else {
output += "\n    <div class=\"mb-15\">\n      <h4 class=\"txt-dark lh-1 word-break\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_main(env, context, frame, runtime, cb) {
var lineno = 23;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"panel-data-row d-flex\">\n    <div class=\"db-obj-cell\">\n      <span class=\"db-obj-cell-top\" data-state=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"state"), env.opts.autoescape);
output += "\">\n        ";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"default")), env.opts.autoescape);
output += "\n      </span>\n    </div>\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_main(env, context, frame, runtime, cb) {
var lineno = 33;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"d-flex gap-5 flex-row\">\n    ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "battery")?(lineno = 35, colno = 20, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"battery"), "utils[\"battery\"]", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "battery")),"level"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "battery")),"title")])):""), env.opts.autoescape);
output += "\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_bottom(env, context, frame, runtime, cb) {
var lineno = 39;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "error")) {
output += "\n    <div class=\"db-obj-error-cell\">\n      <p class=\"small lh-1\"></p>\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_dependencies(env, context, frame, runtime, cb) {
var lineno = 47;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "isDependence")) {
output += "\n    <div class=\"mt-10\">\n      <div class=\"d-flex flex-column gap-5\">\n        ";
frame = frame.push();
var t_27 = runtime.contextOrFrameLookup(context, frame, "dependencies");
if(t_27) {t_27 = runtime.fromIterator(t_27);
var t_26 = t_27.length;
for(var t_25=0; t_25 < t_27.length; t_25++) {
var t_28 = t_27[t_25];
frame.set("dependence", t_28);
frame.set("loop.index", t_25 + 1);
frame.set("loop.index0", t_25);
frame.set("loop.revindex", t_26 - t_25);
frame.set("loop.revindex0", t_26 - t_25 - 1);
frame.set("loop.first", t_25 === 0);
frame.set("loop.last", t_25 === t_26 - 1);
frame.set("loop.length", t_26);
output += "\n          ";
output += runtime.suppressValue((lineno = 52, colno = 29, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"dependence"), "utils[\"dependence\"]", context, [t_28])), env.opts.autoescape);
output += "\n        ";
;
}
}
frame = frame.pop();
output += "\n      </div>\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_left_top: b_left_top,
b_right_top: b_right_top,
b_middle: b_middle,
b_left_main: b_left_main,
b_right_main: b_right_main,
b_bottom: b_bottom,
b_dependencies: b_dependencies,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["MHHeater"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var t_1;
t_1 = (env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "dependencies"))?true:"");
frame.set("isDependence", t_1, true);
if(frame.topLevel) {
context.setVariable("isDependence", t_1);
}
if(frame.topLevel) {
context.addExport("isDependence", t_1);
}
output += "\n";
env.getTemplate((runtime.contextOrFrameLookup(context, frame, "isDependence")?"MHDependence":"MHObject"), true, "MHHeater", false, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
parentTemplate = t_3
for(var t_2 in parentTemplate.blocks) {
context.addBlock(t_2, parentTemplate.blocks[t_2]);
}
output += "\n\n";
env.getTemplate("buttons", false, "MHHeater", false, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
t_5.getExported(function(t_7,t_5) {
if(t_7) { cb(t_7); return; }
context.setVariable("buttons", t_5);
output += "\n";
env.getTemplate("utils", false, "MHHeater", false, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
t_8.getExported(function(t_10,t_8) {
if(t_10) { cb(t_10); return; }
context.setVariable("utils", t_8);
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_top"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_top"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("middle"))(env, context, frame, runtime, function(t_16,t_15) {
if(t_16) { cb(t_16); return; }
output += t_15;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_main"))(env, context, frame, runtime, function(t_18,t_17) {
if(t_18) { cb(t_18); return; }
output += t_17;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_main"))(env, context, frame, runtime, function(t_20,t_19) {
if(t_20) { cb(t_20); return; }
output += t_19;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("bottom"))(env, context, frame, runtime, function(t_22,t_21) {
if(t_22) { cb(t_22); return; }
output += t_21;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("dependencies"))(env, context, frame, runtime, function(t_24,t_23) {
if(t_24) { cb(t_24); return; }
output += t_23;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_top(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((lineno = 7, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIcon"), "utils[\"MHIcon\"]", context, [runtime.makeKeywordArgs({"id": runtime.contextOrFrameLookup(context, frame, "icon"),"classes": "mr-15"})])), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_top(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "setting")?(lineno = 11, colno = 20, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"setting"), "buttons[\"setting\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "setting"),"classes": "card-control-icon"})])):""), env.opts.autoescape);
output += "\n  ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "chart")?(lineno = 12, colno = 18, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"chart"), "buttons[\"chart\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "chart"),"classes": "card-control-icon"})])):""), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_middle(env, context, frame, runtime, cb) {
var lineno = 15;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "isDependence")) {
output += "\n    <h4 class=\"txt-dark lh-1 word-break mb-5\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n  ";
;
}
else {
output += "\n    <div class=\"mb-15\">\n      <h4 class=\"txt-dark lh-1 word-break mb-5\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_main(env, context, frame, runtime, cb) {
var lineno = 25;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"panel-data-row d-flex\">\n    <div class=\"db-obj-cell\">\n      <span class=\"db-obj-cell-bottom\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"title")), env.opts.autoescape);
output += "</span>\n      <span class=\"db-obj-cell-top db-goal-value-cell\" data-state=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"state"), env.opts.autoescape);
output += "\">\n        ";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"default")), env.opts.autoescape);
output += "\n      </span>\n    </div>\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_main(env, context, frame, runtime, cb) {
var lineno = 36;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"d-flex gap-5 flex-row\">\n    ";
output += runtime.suppressValue((lineno = 38, colno = 22, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHHeating"), "utils[\"MHHeating\"]", context, [])), env.opts.autoescape);
output += "\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_bottom(env, context, frame, runtime, cb) {
var lineno = 42;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "error")) {
output += "\n    <div class=\"db-obj-error-cell\">\n      <p class=\"small lh-1\"></p>\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_dependencies(env, context, frame, runtime, cb) {
var lineno = 50;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "isDependence")) {
output += "\n    <div class=\"d-flex flex-column gap-5\">\n      ";
frame = frame.push();
var t_27 = runtime.contextOrFrameLookup(context, frame, "dependencies");
if(t_27) {t_27 = runtime.fromIterator(t_27);
var t_26 = t_27.length;
for(var t_25=0; t_25 < t_27.length; t_25++) {
var t_28 = t_27[t_25];
frame.set("dependence", t_28);
frame.set("loop.index", t_25 + 1);
frame.set("loop.index0", t_25);
frame.set("loop.revindex", t_26 - t_25);
frame.set("loop.revindex0", t_26 - t_25 - 1);
frame.set("loop.first", t_25 === 0);
frame.set("loop.last", t_25 === t_26 - 1);
frame.set("loop.length", t_26);
output += "\n        ";
output += runtime.suppressValue((lineno = 54, colno = 27, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"dependence"), "utils[\"dependence\"]", context, [t_28])), env.opts.autoescape);
output += "\n      ";
;
}
}
frame = frame.pop();
output += "\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_left_top: b_left_top,
b_right_top: b_right_top,
b_middle: b_middle,
b_left_main: b_left_main,
b_right_main: b_right_main,
b_bottom: b_bottom,
b_dependencies: b_dependencies,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["MHEngineering"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var t_1;
t_1 = (env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "dependencies"))?true:"");
frame.set("isDependence", t_1, true);
if(frame.topLevel) {
context.setVariable("isDependence", t_1);
}
if(frame.topLevel) {
context.addExport("isDependence", t_1);
}
output += "\n";
env.getTemplate((runtime.contextOrFrameLookup(context, frame, "isDependence")?"MHDependence":"MHObject"), true, "MHEngineering", false, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
parentTemplate = t_3
for(var t_2 in parentTemplate.blocks) {
context.addBlock(t_2, parentTemplate.blocks[t_2]);
}
output += "\n\n";
env.getTemplate("buttons", false, "MHEngineering", false, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
t_5.getExported(function(t_7,t_5) {
if(t_7) { cb(t_7); return; }
context.setVariable("buttons", t_5);
output += "\n";
env.getTemplate("utils", false, "MHEngineering", false, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
t_8.getExported(function(t_10,t_8) {
if(t_10) { cb(t_10); return; }
context.setVariable("utils", t_8);
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_top"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_top"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("middle"))(env, context, frame, runtime, function(t_16,t_15) {
if(t_16) { cb(t_16); return; }
output += t_15;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_main"))(env, context, frame, runtime, function(t_18,t_17) {
if(t_18) { cb(t_18); return; }
output += t_17;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("bottom"))(env, context, frame, runtime, function(t_20,t_19) {
if(t_20) { cb(t_20); return; }
output += t_19;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("dependencies"))(env, context, frame, runtime, function(t_22,t_21) {
if(t_22) { cb(t_22); return; }
output += t_21;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_top(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((lineno = 7, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIcon"), "utils[\"MHIcon\"]", context, [runtime.makeKeywordArgs({"id": runtime.contextOrFrameLookup(context, frame, "icon"),"classes": "mr-15"})])), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_top(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "setting")?(lineno = 11, colno = 20, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"setting"), "buttons[\"setting\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "setting"),"classes": "card-control-icon"})])):""), env.opts.autoescape);
output += "\n  ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "chart")?(lineno = 12, colno = 18, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"chart"), "buttons[\"chart\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "chart"),"classes": "card-control-icon"})])):""), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_middle(env, context, frame, runtime, cb) {
var lineno = 15;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "isDependence")) {
output += "\n    <h4 class=\"txt-dark lh-1 word-break mb-5\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n  ";
;
}
else {
output += "\n    <div class=\"mb-10\">\n      <h4 class=\"txt-dark lh-1 word-break mb-5\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_main(env, context, frame, runtime, cb) {
var lineno = 25;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"d-flex align-items-center gap-5 mb-15\">\n    <p class=\"small lh-1 font-family-inter db-obj-cell-mode\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "mode")), env.opts.autoescape);
output += "</p>\n  </div>\n  <div class=\"panel-data-row d-flex\">\n    <div class=\"db-obj-cell\">\n      <span class=\"db-obj-cell-top\" data-state=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"state"), env.opts.autoescape);
output += "\">\n        ";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"default")), env.opts.autoescape);
output += "\n      </span>\n    </div>\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_bottom(env, context, frame, runtime, cb) {
var lineno = 38;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "error")) {
output += "\n    <div class=\"db-obj-error-cell\">\n      <p class=\"small lh-1\"></p>\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_dependencies(env, context, frame, runtime, cb) {
var lineno = 46;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "isDependence")) {
output += "\n    <div class=\"d-flex flex-column gap-5\">\n      ";
frame = frame.push();
var t_25 = runtime.contextOrFrameLookup(context, frame, "dependencies");
if(t_25) {t_25 = runtime.fromIterator(t_25);
var t_24 = t_25.length;
for(var t_23=0; t_23 < t_25.length; t_23++) {
var t_26 = t_25[t_23];
frame.set("dependence", t_26);
frame.set("loop.index", t_23 + 1);
frame.set("loop.index0", t_23);
frame.set("loop.revindex", t_24 - t_23);
frame.set("loop.revindex0", t_24 - t_23 - 1);
frame.set("loop.first", t_23 === 0);
frame.set("loop.last", t_23 === t_24 - 1);
frame.set("loop.length", t_24);
output += "\n        ";
output += runtime.suppressValue((lineno = 50, colno = 27, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"dependence"), "utils[\"dependence\"]", context, [t_26])), env.opts.autoescape);
output += "\n      ";
;
}
}
frame = frame.pop();
output += "\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_left_top: b_left_top,
b_right_top: b_right_top,
b_middle: b_middle,
b_left_main: b_left_main,
b_bottom: b_bottom,
b_dependencies: b_dependencies,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["MHEnvironment"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var t_1;
t_1 = (env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "dependencies"))?true:"");
frame.set("isDependence", t_1, true);
if(frame.topLevel) {
context.setVariable("isDependence", t_1);
}
if(frame.topLevel) {
context.addExport("isDependence", t_1);
}
output += "\n";
env.getTemplate((runtime.contextOrFrameLookup(context, frame, "isDependence")?"MHDependence":"MHObject"), true, "MHEnvironment", false, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
parentTemplate = t_3
for(var t_2 in parentTemplate.blocks) {
context.addBlock(t_2, parentTemplate.blocks[t_2]);
}
output += "\n\n";
env.getTemplate("buttons", false, "MHEnvironment", false, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
t_5.getExported(function(t_7,t_5) {
if(t_7) { cb(t_7); return; }
context.setVariable("buttons", t_5);
output += "\n";
env.getTemplate("utils", false, "MHEnvironment", false, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
t_8.getExported(function(t_10,t_8) {
if(t_10) { cb(t_10); return; }
context.setVariable("utils", t_8);
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_top"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_top"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("middle"))(env, context, frame, runtime, function(t_16,t_15) {
if(t_16) { cb(t_16); return; }
output += t_15;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("after_middle"))(env, context, frame, runtime, function(t_18,t_17) {
if(t_18) { cb(t_18); return; }
output += t_17;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("advance_icons"))(env, context, frame, runtime, function(t_20,t_19) {
if(t_20) { cb(t_20); return; }
output += t_19;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_main"))(env, context, frame, runtime, function(t_22,t_21) {
if(t_22) { cb(t_22); return; }
output += t_21;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_main"))(env, context, frame, runtime, function(t_24,t_23) {
if(t_24) { cb(t_24); return; }
output += t_23;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("bottom"))(env, context, frame, runtime, function(t_26,t_25) {
if(t_26) { cb(t_26); return; }
output += t_25;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("dependencies"))(env, context, frame, runtime, function(t_28,t_27) {
if(t_28) { cb(t_28); return; }
output += t_27;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_top(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((lineno = 7, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIcon"), "utils[\"MHIcon\"]", context, [runtime.makeKeywordArgs({"id": runtime.contextOrFrameLookup(context, frame, "icon"),"classes": "mr-15"})])), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_top(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "setting")?(lineno = 11, colno = 20, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"setting"), "buttons[\"setting\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "setting"),"classes": "card-control-icon"})])):""), env.opts.autoescape);
output += "\n  ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "chart")?(lineno = 12, colno = 18, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "buttons")),"chart"), "buttons[\"chart\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "chart"),"classes": "card-control-icon"})])):""), env.opts.autoescape);
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_middle(env, context, frame, runtime, cb) {
var lineno = 15;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "isDependence")) {
output += "\n    <h4 class=\"txt-dark lh-1 word-break mb-5\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n  ";
;
}
else {
output += "\n    <div class=\"mb-10\">\n      <h4 class=\"txt-dark lh-1 word-break mb-5\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "name")), env.opts.autoescape);
output += "</h4>\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_after_middle(env, context, frame, runtime, cb) {
var lineno = 25;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"db-obj-pza mb-15\">\n    <div class=\"d-flex align-items-center gap-5\">\n      ";
output += runtime.suppressValue((lineno = 28, colno = 29, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIconAdvanced"), "utils[\"MHIconAdvanced\"]", context, [runtime.makeKeywordArgs({"id": "pza"})])), env.opts.autoescape);
output += "\n      <p class=\"small lh-1 font-family-inter\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "pza")), env.opts.autoescape);
output += "</p>\n    </div>\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_advance_icons(env, context, frame, runtime, cb) {
var lineno = 34;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"db-obj-pza\">";
output += runtime.suppressValue((lineno = 35, colno = 49, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIconAdvanced"), "utils[\"MHIconAdvanced\"]", context, [runtime.makeKeywordArgs({"id": "pza"})])), env.opts.autoescape);
output += "</div>\n  <div class=\"db-obj-circle\">";
output += runtime.suppressValue((lineno = 36, colno = 52, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIconAdvanced"), "utils[\"MHIconAdvanced\"]", context, [runtime.makeKeywordArgs({"id": "circle"})])), env.opts.autoescape);
output += "</div>\n  <div class=\"db-obj-antilegionella\">";
output += runtime.suppressValue((lineno = 37, colno = 60, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIconAdvanced"), "utils[\"MHIconAdvanced\"]", context, [runtime.makeKeywordArgs({"id": "antilegionella"})])), env.opts.autoescape);
output += "</div>\n  <div class=\"db-obj-antifreeze\">";
output += runtime.suppressValue((lineno = 38, colno = 56, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHIconAdvanced"), "utils[\"MHIconAdvanced\"]", context, [runtime.makeKeywordArgs({"id": "antifreeze"})])), env.opts.autoescape);
output += "</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_main(env, context, frame, runtime, cb) {
var lineno = 41;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"panel-data-row d-flex mt-auto\">\n    <div class=\"db-obj-cell\">\n      <span class=\"db-obj-cell-bottom\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"title")), env.opts.autoescape);
output += "</span>\n      <span class=\"db-obj-cell-top db-goal-value-cell\" data-state=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"state"), env.opts.autoescape);
output += "\">\n        ";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "value")),"default")), env.opts.autoescape);
output += "\n      </span>\n    </div>\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_main(env, context, frame, runtime, cb) {
var lineno = 52;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"d-flex gap-5 flex-row\">\n    ";
output += runtime.suppressValue((lineno = 54, colno = 22, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"MHHeating"), "utils[\"MHHeating\"]", context, [])), env.opts.autoescape);
output += "\n    ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "battery")?(lineno = 55, colno = 20, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"battery"), "utils[\"battery\"]", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "battery")),"level"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "battery")),"title")])):""), env.opts.autoescape);
output += "\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_bottom(env, context, frame, runtime, cb) {
var lineno = 59;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "error")) {
output += "\n    <div class=\"db-obj-error-cell pt-0\">\n      <p class=\"small lh-1\"></p>\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_dependencies(env, context, frame, runtime, cb) {
var lineno = 67;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "isDependence")) {
output += "\n    <div class=\"d-flex flex-column gap-5\">\n      ";
frame = frame.push();
var t_31 = runtime.contextOrFrameLookup(context, frame, "dependencies");
if(t_31) {t_31 = runtime.fromIterator(t_31);
var t_30 = t_31.length;
for(var t_29=0; t_29 < t_31.length; t_29++) {
var t_32 = t_31[t_29];
frame.set("dependence", t_32);
frame.set("loop.index", t_29 + 1);
frame.set("loop.index0", t_29);
frame.set("loop.revindex", t_30 - t_29);
frame.set("loop.revindex0", t_30 - t_29 - 1);
frame.set("loop.first", t_29 === 0);
frame.set("loop.last", t_29 === t_30 - 1);
frame.set("loop.length", t_30);
output += "\n        ";
output += runtime.suppressValue((lineno = 71, colno = 27, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"dependence"), "utils[\"dependence\"]", context, [t_32])), env.opts.autoescape);
output += "\n      ";
;
}
}
frame = frame.pop();
output += "\n    </div>\n  ";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_left_top: b_left_top,
b_right_top: b_right_top,
b_middle: b_middle,
b_after_middle: b_after_middle,
b_advance_icons: b_advance_icons,
b_left_main: b_left_main,
b_right_main: b_right_main,
b_bottom: b_bottom,
b_dependencies: b_dependencies,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["MHDependence"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var t_1;
t_1 = (runtime.contextOrFrameLookup(context, frame, "norightblock")?true:"");
frame.set("hasNoRightBlock", t_1, true);
if(frame.topLevel) {
context.setVariable("hasNoRightBlock", t_1);
}
if(frame.topLevel) {
context.addExport("hasNoRightBlock", t_1);
}
output += "\n\n<div class=\"card-widget\">\n  <div class=\"d-flex mb-10 justify-content-between\">\n    ";
if(runtime.contextOrFrameLookup(context, frame, "hasNoRightBlock")) {
output += "\n      ";
var t_2;
t_2 = "left-full-block";
frame.set("addClasses", t_2, true);
if(frame.topLevel) {
context.setVariable("addClasses", t_2);
}
if(frame.topLevel) {
context.addExport("addClasses", t_2);
}
output += "\n    ";
;
}
else {
output += "\n      ";
var t_3;
t_3 = "";
frame.set("addClasses", t_3, true);
if(frame.topLevel) {
context.setVariable("addClasses", t_3);
}
if(frame.topLevel) {
context.addExport("addClasses", t_3);
}
output += "\n    ";
;
}
output += "\n    <div class=\"left-block ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "addClasses"), env.opts.autoescape);
output += " db-obj-state\">\n      <div class=\"d-flex align-items-center\" style=\"gap: 10px\">\n        ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_top"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n        ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("middle"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n      </div>\n    </div>\n    ";
if(!runtime.contextOrFrameLookup(context, frame, "hasNoRightBlock")) {
output += "\n      <div class=\"d-flex justify-content-end align-items-start right-block gap-5\">\n        ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_top"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
output += "\n      </div>\n    ";
});
}
output += "\n  </div>\n  <div class=\"row d-flex mt-auto flex-row flex-wrap\">\n    <div class=\"col-xs-12 col-lg-5 col-xl-6 d-flex flex-column\">\n      <div class=\"mt-auto db-obj-state\">\n        <div class=\"d-flex align-items-end justify-content-between gap-5\">\n          <div class=\"d-flex flex-column gap-5\">\n            ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("left_main"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n            <div class=\"d-flex gap-5 flex-wrap flex-row\">\n              ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("advance_icons"))(env, context, frame, runtime, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
output += t_12;
output += "\n            </div>\n            ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("bottom"))(env, context, frame, runtime, function(t_15,t_14) {
if(t_15) { cb(t_15); return; }
output += t_14;
output += "\n          </div>\n          <div>";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("right_main"))(env, context, frame, runtime, function(t_17,t_16) {
if(t_17) { cb(t_17); return; }
output += t_16;
output += "</div>\n        </div>\n      </div>\n    </div>\n    <div class=\"col-xs-12 col-lg-7 col-xl-6 card-border-left\">\n      <div class=\"mt-15 mt-lg-0\">\n        ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("dependencies"))(env, context, frame, runtime, function(t_19,t_18) {
if(t_19) { cb(t_19); return; }
output += t_18;
output += "\n      </div>\n    </div>\n  </div>\n</div>";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_top(env, context, frame, runtime, cb) {
var lineno = 11;
var colno = 11;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_middle(env, context, frame, runtime, cb) {
var lineno = 12;
var colno = 11;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_top(env, context, frame, runtime, cb) {
var lineno = 17;
var colno = 11;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_left_main(env, context, frame, runtime, cb) {
var lineno = 26;
var colno = 15;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_advance_icons(env, context, frame, runtime, cb) {
var lineno = 28;
var colno = 17;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_bottom(env, context, frame, runtime, cb) {
var lineno = 30;
var colno = 15;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_right_main(env, context, frame, runtime, cb) {
var lineno = 32;
var colno = 18;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_dependencies(env, context, frame, runtime, cb) {
var lineno = 38;
var colno = 11;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_left_top: b_left_top,
b_middle: b_middle,
b_right_top: b_right_top,
b_left_main: b_left_main,
b_advance_icons: b_advance_icons,
b_bottom: b_bottom,
b_right_main: b_right_main,
b_dependencies: b_dependencies,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["buttons"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var macro_t_1 = runtime.makeMacro(
["classes", "onclick"], 
[], 
function (l_classes, l_onclick, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("classes", l_classes);
frame.set("onclick", l_onclick);
var t_2 = "";t_2 += "\n  <button\n      type=\"button\"\n      class=\"btn-none btn-play ";
t_2 += runtime.suppressValue(l_classes, env.opts.autoescape);
t_2 += "\" @click=\"";
t_2 += runtime.suppressValue(l_onclick, env.opts.autoescape);
t_2 += "\"\n  >\n    <svg\n        width=\"50\"\n        height=\"50\"\n        viewBox=\"0 0 50 50\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n    >\n      <rect width=\"50\" height=\"50\" rx=\"25\" />\n      <use xlink:href=\"/res/img/dashboard/controls.svg#play\" id=\"play\"/>\n      <use xlink:href=\"/res/img/dashboard/controls.svg#pause\" id=\"pause\"/>\n    </svg>\n  </button>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("play");
context.setVariable("play", macro_t_1);
output += "\n\n";
var macro_t_3 = runtime.makeMacro(
["classes", "onclick"], 
[], 
function (l_classes, l_onclick, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("classes", l_classes);
frame.set("onclick", l_onclick);
var t_4 = "";t_4 += "\n  <button type=\"button\" class=\"btn-none ";
t_4 += runtime.suppressValue(l_classes, env.opts.autoescape);
t_4 += "\" @click=\"";
t_4 += runtime.suppressValue(l_onclick, env.opts.autoescape);
t_4 += "\">\n    <svg\n        width=\"28\"\n        height=\"28\"\n        viewBox=\"0 0 28 28\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n    >\n      <use xlink:href=\"/res/img/dashboard/controls.svg#setting\" />\n    </svg>\n  </button>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_4);
});
context.addExport("setting");
context.setVariable("setting", macro_t_3);
output += "\n\n";
var macro_t_5 = runtime.makeMacro(
["classes", "onclick"], 
[], 
function (l_classes, l_onclick, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("classes", l_classes);
frame.set("onclick", l_onclick);
var t_6 = "";t_6 += "\n  <button type=\"button\" class=\"btn-none ";
t_6 += runtime.suppressValue(l_classes, env.opts.autoescape);
t_6 += "\" @click=\"";
t_6 += runtime.suppressValue(l_onclick, env.opts.autoescape);
t_6 += "\">\n    <svg\n        width=\"28\"\n        height=\"28\"\n        viewBox=\"0 0 28 28\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n    >\n      <use xlink:href=\"/res/img/dashboard/controls.svg#chart\" />\n    </svg>\n  </button>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_6);
});
context.addExport("chart");
context.setVariable("chart", macro_t_5);
var macro_t_7 = runtime.makeMacro(
["label", "onclick"], 
["classes", "size"], 
function (l_label, l_onclick, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("label", l_label);
frame.set("onclick", l_onclick);
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);frame.set("size", Object.prototype.hasOwnProperty.call(kwargs, "size") ? kwargs["size"] : "");var t_8 = "";t_8 += "<button\n      type=\"button\"\n      class=\"border-none rounded pt-10 pb-10 pr-15 pl-15 ";
t_8 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_8 += "\"\n      @click=\"";
t_8 += runtime.suppressValue(l_onclick, env.opts.autoescape);
t_8 += "\"\n  >\n    <p class=\"";
t_8 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "size")?runtime.contextOrFrameLookup(context, frame, "size"):""), env.opts.autoescape);
t_8 += " text-white\">";
t_8 += runtime.suppressValue(l_label, env.opts.autoescape);
t_8 += "</p>\n  </button>";
;
frame = callerFrame;
return new runtime.SafeString(t_8);
});
context.addExport("button");
context.setVariable("button", macro_t_7);
var macro_t_9 = runtime.makeMacro(
["onclick"], 
["classes"], 
function (l_onclick, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("onclick", l_onclick);
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);var t_10 = "";t_10 += "<button\n      type=\"button\"\n      class=\"btn-none ";
t_10 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_10 += "\"\n      @click=\"";
t_10 += runtime.suppressValue(l_onclick, env.opts.autoescape);
t_10 += "\"\n  >\n    <i class=\"zmdi zmdi-close\"></i>\n  </button>";
;
frame = callerFrame;
return new runtime.SafeString(t_10);
});
context.addExport("button_close");
context.setVariable("button_close", macro_t_9);
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["utils"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var macro_t_1 = runtime.makeMacro(
["id", "classes"], 
[], 
function (l_id, l_classes, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("id", l_id);
frame.set("classes", l_classes);
var t_2 = "";t_2 += "\n  <div class=\"card-icon ";
t_2 += runtime.suppressValue(l_classes, env.opts.autoescape);
t_2 += "\">\n    <svg width=\"50\" height=\"50\" viewBox=\"0 0 50 50\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect width=\"50\" height=\"50\" rx=\"25\" fill=\"currentColor\" />\n      <use xlink:href=\"/res/img/dashboard/objs.svg#obj-";
t_2 += runtime.suppressValue(l_id, env.opts.autoescape);
t_2 += "\" fill=\"currentColor\" />\n    </svg>\n  </div>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("MHIcon");
context.setVariable("MHIcon", macro_t_1);
output += "\n\n";
var macro_t_3 = runtime.makeMacro(
["id", "type", "classes"], 
[], 
function (l_id, l_type, l_classes, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("id", l_id);
frame.set("type", l_type);
frame.set("classes", l_classes);
var t_4 = "";t_4 += "\n  <div\n      class=\"";
t_4 += runtime.suppressValue(l_classes, env.opts.autoescape);
t_4 += "\"\n      style=\"width: 24px; height: 24px\"\n  >\n    <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\">\n      <use xlink:href=\"/res/img/dashboard/objs.svg#";
t_4 += runtime.suppressValue(l_type, env.opts.autoescape);
t_4 += "-";
t_4 += runtime.suppressValue(l_id, env.opts.autoescape);
t_4 += "\" fill=\"currentColor\" />\n    </svg>\n  </div>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_4);
});
context.addExport("MHIconDependence");
context.setVariable("MHIconDependence", macro_t_3);
output += "\n\n";
var macro_t_5 = runtime.makeMacro(
["classes"], 
[], 
function (l_classes, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("classes", l_classes);
var t_6 = "";t_6 += "\n  <div class=\"card-fire\">\n    <div\n        class=\"d-flex align-items-center justify-content-center\"\n        style=\"width: 28px; height: 28px\"\n    >\n      <div class=\"fire\">\n        <div class=\"fire-left\">\n          <div class=\"main-fire\"></div>\n          <div class=\"particle-fire\"></div>\n        </div>\n        <div class=\"fire-main\">\n          <div class=\"main-fire\"></div>\n          <div class=\"particle-fire\"></div>\n        </div>\n        <div class=\"fire-right\">\n          <div class=\"main-fire\"></div>\n          <div class=\"particle-fire\"></div>\n        </div>\n        <div class=\"fire-bottom\">\n          <div class=\"main-fire\"></div>\n        </div>\n      </div>\n    </div>\n  </div>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_6);
});
context.addExport("MHHeating");
context.setVariable("MHHeating", macro_t_5);
output += "\n\n";
var macro_t_7 = runtime.makeMacro(
["classes", "id"], 
[], 
function (l_classes, l_id, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("classes", l_classes);
frame.set("id", l_id);
var t_8 = "";t_8 += "\n  <div\n      class=\"";
t_8 += runtime.suppressValue(l_classes, env.opts.autoescape);
t_8 += "\"\n      style=\"width: 28px; height: 28px\"\n  >\n    <svg width=\"28\" height=\"28\" viewBox=\"0 0 28 28\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect width=\"28\" height=\"28\" rx=\"8\" fill=\"#F2F2F3\" />\n      <use xlink:href=\"/res/img/dashboard/objs.svg#obj-";
t_8 += runtime.suppressValue(l_id, env.opts.autoescape);
t_8 += "\" fill=\"#8E8E93\"/>\n    </svg>\n  </div>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_8);
});
context.addExport("MHIconAdvanced");
context.setVariable("MHIconAdvanced", macro_t_7);
output += "\n\n";
var macro_t_9 = runtime.makeMacro(
["level", "title"], 
[], 
function (l_level, l_title, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("level", l_level);
frame.set("title", l_title);
var t_10 = "";t_10 += "\n  <div\n      class=\"card-border rounded lh-18 pa-4\"\n      style=\"width: 28px; height: 28px\"\n  >\n    <div\n        class=\"db-bat-level db-bat-level-";
t_10 += runtime.suppressValue(l_level, env.opts.autoescape);
t_10 += "\"\n        title=\"";
t_10 += runtime.suppressValue(l_title, env.opts.autoescape);
t_10 += "\"\n    ></div>\n  </div>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_10);
});
context.addExport("battery");
context.setVariable("battery", macro_t_9);
output += "\n\n";
var macro_t_11 = runtime.makeMacro(
["level", "title"], 
[], 
function (l_level, l_title, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("level", l_level);
frame.set("title", l_title);
var t_12 = "";t_12 += "\n  <div\n      class=\"card-border rounded lh-18 pa-4\"\n      style=\"width: 28px; height: 28px\"\n  >\n    <div\n        class=\"sensor-icon-cell db-signal-level db-signal-level-";
t_12 += runtime.suppressValue(l_level, env.opts.autoescape);
t_12 += "\"\n        title=\"";
t_12 += runtime.suppressValue(l_title, env.opts.autoescape);
t_12 += "\"\n    ></div>\n  </div>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_12);
});
context.addExport("signal");
context.setVariable("signal", macro_t_11);
output += "\n\n";
var macro_t_13 = runtime.makeMacro(
["item"], 
[], 
function (l_item, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("item", l_item);
var t_14 = "";t_14 += "\n  <div class=\"mb-10 col-xs-12 col-md-6\">\n    <div class=\"d-flex justify-content-between align-items-center\">\n      <div class=\"pr-10\">\n        <p class=\"text-dark lh-1 text-caption\">";
t_14 += runtime.suppressValue(runtime.memberLookup((l_item),"label"), env.opts.autoescape);
t_14 += "</p>\n      </div>\n      <div class=\"d-flex\">\n        <span class=\"heater-state\" style=\"white-space: nowrap;\">";
t_14 += runtime.suppressValue(runtime.memberLookup((l_item),"value"), env.opts.autoescape);
t_14 += "</span>\n      </div>\n    </div>\n  </div>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_14);
});
context.addExport("heaterState");
context.setVariable("heaterState", macro_t_13);
output += "\n\n";
var macro_t_15 = runtime.makeMacro(
["item"], 
[], 
function (l_item, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("item", l_item);
var t_16 = "";t_16 += "\n  <div class=\"mb-10 col-xs-12\">\n    <div class=\"rounded-16 pl-10 pt-15 pb-15 pr-20 d-flex\" style=\"border: 1px solid #F2F2F3\">\n      <div class=\"mr-20 d-flex align-items-center\">\n        ";
if(runtime.memberLookup((l_item),"factoryName") == null || runtime.memberLookup((l_item),"factoryName") == runtime.contextOrFrameLookup(context, frame, "undefined")) {
t_16 += "\n          <h5 class=\"text-primary\">-</h5>\n        ";
;
}
else {
t_16 += "\n          <h5 class=\"text-primary\">";
t_16 += runtime.suppressValue(runtime.memberLookup((l_item),"factoryName"), env.opts.autoescape);
t_16 += "</h5>\n        ";
;
}
t_16 += "\n      </div>\n      <div>\n        <p class=\"text-dark text-caption \">";
t_16 += runtime.suppressValue(runtime.memberLookup((l_item),"value"), env.opts.autoescape);
t_16 += "</p>\n        <p class=\"text-grey2 lh-1 small\">";
t_16 += runtime.suppressValue(runtime.memberLookup((l_item),"name"), env.opts.autoescape);
t_16 += "</p>\n      </div>\n    </div>\n  </div>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_16);
});
context.addExport("heaterCharacteristic");
context.setVariable("heaterCharacteristic", macro_t_15);
output += "\n\n";
var macro_t_17 = runtime.makeMacro(
["obj"], 
[], 
function (l_obj, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("obj", l_obj);
var t_18 = "";t_18 += "\n  ";
var t_19;
t_19 = (runtime.memberLookup((l_obj),"norightblock")?true:"");
frame.set("hasNoRightBlock", t_19, true);
if(frame.topLevel) {
context.setVariable("hasNoRightBlock", t_19);
}
if(frame.topLevel) {
context.addExport("hasNoRightBlock", t_19);
}
t_18 += "\n  ";
if(runtime.contextOrFrameLookup(context, frame, "hasNoRightBlock")) {
t_18 += "\n    ";
var t_20;
t_20 = "left-full-block";
frame.set("addClasses", t_20, true);
if(frame.topLevel) {
context.setVariable("addClasses", t_20);
}
if(frame.topLevel) {
context.addExport("addClasses", t_20);
}
t_18 += "\n  ";
;
}
else {
t_18 += "\n    ";
var t_21;
t_21 = "";
frame.set("addClasses", t_21, true);
if(frame.topLevel) {
context.setVariable("addClasses", t_21);
}
if(frame.topLevel) {
context.addExport("addClasses", t_21);
}
t_18 += "\n  ";
;
}
t_18 += "\n  <div class=\"d-flex justify-content-between align-items-center db-obj-dependence\">\n    <div class=\"left-block ";
t_18 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "addClasses"), env.opts.autoescape);
t_18 += " overflow-hidden\">\n      <div class=\"d-flex align-items-center gap-5\">\n        ";
t_18 += runtime.suppressValue((lineno = 124, colno = 27, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "MHIconDependence"), "MHIconDependence", context, [runtime.makeKeywordArgs({"id": runtime.memberLookup((l_obj),"icon"),"type": runtime.memberLookup((l_obj),"type")})])), env.opts.autoescape);
t_18 += "\n        <p class=\"small font-family-inter white-space-nowrap\">\n          ";
t_18 += runtime.suppressValue(runtime.memberLookup((l_obj),"label"), env.opts.autoescape);
t_18 += "\n        </p>\n      </div>\n    </div>\n    ";
if(!runtime.contextOrFrameLookup(context, frame, "hasNoRightBlock")) {
t_18 += "\n      <div class=\"right-block\">\n        <div class=\"d-flex justify-content-end\">\n          <div\n              class=\"db-obj-cell-dependence white-space-nowrap overflow-hidden\"\n              data-oid=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((l_obj),"oid"), env.opts.autoescape);
t_18 += "\"\n              data-state=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((l_obj),"state"), env.opts.autoescape);
t_18 += "\"\n              data-param=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((l_obj),"param"), env.opts.autoescape);
t_18 += "\"\n              data-otype=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((l_obj),"otype"), env.opts.autoescape);
t_18 += "\"\n          >-</div>\n        </div>\n      </div>\n    ";
;
}
t_18 += "\n  </div>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_18);
});
context.addExport("dependence");
context.setVariable("dependence", macro_t_17);
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["tabs"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var macro_t_1 = runtime.makeMacro(
[], 
["classes"], 
function (kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);var t_2 = "";t_2 += "<ul class=\"nav-tab ";
t_2 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_2 += "\" role=\"tablist\">";
t_2 += runtime.suppressValue((lineno = 1, colno = 72, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "caller"), "caller", context, [])), env.opts.autoescape);
t_2 += "</ul>";
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("list");
context.setVariable("list", macro_t_1);
var macro_t_3 = runtime.makeMacro(
[], 
["classes"], 
function (kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);var t_4 = "";t_4 += "<div class=\"tab-content ";
t_4 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_4 += "\">";
t_4 += runtime.suppressValue((lineno = 5, colno = 62, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "caller"), "caller", context, [])), env.opts.autoescape);
t_4 += "</div>";
;
frame = callerFrame;
return new runtime.SafeString(t_4);
});
context.addExport("content");
context.setVariable("content", macro_t_3);
var macro_t_5 = runtime.makeMacro(
["text", "paneId"], 
[], 
function (l_text, l_paneId, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("text", l_text);
frame.set("paneId", l_paneId);
var t_6 = "";t_6 += "<a class=\"nav-tab-link\" data-toggle=\"tab\" href=\"#";
t_6 += runtime.suppressValue(l_paneId, env.opts.autoescape);
t_6 += "\" role=\"tab\">";
t_6 += runtime.suppressValue(l_text, env.opts.autoescape);
t_6 += "</a>";
;
frame = callerFrame;
return new runtime.SafeString(t_6);
});
context.addExport("link");
context.setVariable("link", macro_t_5);
var macro_t_7 = runtime.makeMacro(
["text", "paneId"], 
[], 
function (l_text, l_paneId, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("text", l_text);
frame.set("paneId", l_paneId);
var t_8 = "";t_8 += "<a class=\"nav-tab-link\" data-toggle=\"tab\" href=\"#";
t_8 += runtime.suppressValue(l_paneId, env.opts.autoescape);
t_8 += "\" role=\"tab\">";
t_8 += runtime.suppressValue(l_text, env.opts.autoescape);
t_8 += "</a>";
;
frame = callerFrame;
return new runtime.SafeString(t_8);
});
context.addExport("activeLink");
context.setVariable("activeLink", macro_t_7);
var macro_t_9 = runtime.makeMacro(
["text"], 
[], 
function (l_text, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("text", l_text);
var t_10 = "";t_10 += "<span class=\"nav-tab-link\" role=\"tab\">";
t_10 += runtime.suppressValue(l_text, env.opts.autoescape);
t_10 += "</span>";
;
frame = callerFrame;
return new runtime.SafeString(t_10);
});
context.addExport("disabledLink");
context.setVariable("disabledLink", macro_t_9);
var macro_t_11 = runtime.makeMacro(
["text", "paneId"], 
["classes"], 
function (l_text, l_paneId, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("text", l_text);
frame.set("paneId", l_paneId);
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);var t_12 = "";t_12 += "<li class=\"nav-tab-item ";
t_12 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_12 += "\">";
t_12 += runtime.suppressValue((lineno = 21, colno = 60, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "link"), "link", context, [l_text,l_paneId])), env.opts.autoescape);
t_12 += "</li>";
;
frame = callerFrame;
return new runtime.SafeString(t_12);
});
context.addExport("item");
context.setVariable("item", macro_t_11);
var macro_t_13 = runtime.makeMacro(
["text", "paneId"], 
["classes"], 
function (l_text, l_paneId, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("text", l_text);
frame.set("paneId", l_paneId);
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);var t_14 = "";t_14 += "<li class=\"nav-tab-item active ";
t_14 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_14 += "\">";
t_14 += runtime.suppressValue((lineno = 25, colno = 73, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "activeLink"), "activeLink", context, [l_text,l_paneId])), env.opts.autoescape);
t_14 += "</li>";
;
frame = callerFrame;
return new runtime.SafeString(t_14);
});
context.addExport("activeItem");
context.setVariable("activeItem", macro_t_13);
var macro_t_15 = runtime.makeMacro(
["text"], 
["classes"], 
function (l_text, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("text", l_text);
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);var t_16 = "";t_16 += "<li class=\"nav-tab-item disabled ";
t_16 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_16 += "\">";
t_16 += runtime.suppressValue((lineno = 29, colno = 77, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "disabledLink"), "disabledLink", context, [l_text,runtime.contextOrFrameLookup(context, frame, "paneId")])), env.opts.autoescape);
t_16 += "</li>";
;
frame = callerFrame;
return new runtime.SafeString(t_16);
});
context.addExport("disabledItem");
context.setVariable("disabledItem", macro_t_15);
var macro_t_17 = runtime.makeMacro(
["id"], 
["classes"], 
function (l_id, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("id", l_id);
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);var t_18 = "";t_18 += "<div class=\"tab-pane ";
t_18 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_18 += "\" id=\"";
t_18 += runtime.suppressValue(l_id, env.opts.autoescape);
t_18 += "\" role=\"tabpanel\">";
t_18 += runtime.suppressValue((lineno = 33, colno = 89, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "caller"), "caller", context, [])), env.opts.autoescape);
t_18 += "</div>";
;
frame = callerFrame;
return new runtime.SafeString(t_18);
});
context.addExport("pane");
context.setVariable("pane", macro_t_17);
var macro_t_19 = runtime.makeMacro(
["id"], 
["classes"], 
function (l_id, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("id", l_id);
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);var t_20 = "";t_20 += "<div class=\"tab-pane active ";
t_20 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_20 += "\" id=\"";
t_20 += runtime.suppressValue(l_id, env.opts.autoescape);
t_20 += "\" role=\"tabpanel\">";
t_20 += runtime.suppressValue((lineno = 37, colno = 96, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "caller"), "caller", context, [])), env.opts.autoescape);
t_20 += "</div>";
;
frame = callerFrame;
return new runtime.SafeString(t_20);
});
context.addExport("activePane");
context.setVariable("activePane", macro_t_19);
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["notification"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("buttons", false, "notification", false, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
t_1.getExported(function(t_3,t_1) {
if(t_3) { cb(t_3); return; }
context.setVariable("buttons", t_1);
output += "\n\n<div class=\"pr-15 pl-15 pt-10 pb-10 rounded notification ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "classes"), env.opts.autoescape);
output += "\">\n  <div class=\"d-flex justify-content-between align-self-center\">\n    <div class=\"d-flex align-items-start\">\n      <div class=\"mr-10\">\n        <i class=\"zmdi zmdi-info\"></i>\n      </div>\n      <div class=\"pr-10 lh-1\">\n        <span\n            class=\"text-grey1\"\n            style=\"font-size: 12px;\"\n        >\n          ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "\n        </span>\n        <div class=\"weight-600 text-dark\">\n          ";
if(runtime.contextOrFrameLookup(context, frame, "onclick")) {
output += "\n            <button\n              type=\"button\"\n              @click=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "onclick"), env.opts.autoescape);
output += "\"\n              class=\"small btn-none text-left\"\n            >\n              ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "message"), env.opts.autoescape);
output += "\n              <i\n                  class=\"fa fa-chevron-right ml-10\"\n                  style=\"font-size: 10px\"\n              ></i>\n            </button>\n          ";
;
}
else {
output += "\n            <p class=\"small\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "message"), env.opts.autoescape);
output += "</p>\n          ";
;
}
output += "\n        </div>\n      </div>\n    </div>\n    <div>\n      ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "close")?(lineno = 35, colno = 29, runtime.callWrap(runtime.memberLookup((t_1),"button_close"), "buttons[\"button_close\"]", context, [runtime.makeKeywordArgs({"onclick": runtime.contextOrFrameLookup(context, frame, "handleClose")})])):""), env.opts.autoescape);
output += "\n    </div>\n  </div>\n</div>";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["span"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<span class=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "classes"), env.opts.autoescape);
output += "\">\n  ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "value"), env.opts.autoescape);
output += "\n</span>\n";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "after"), env.opts.autoescape);
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["checkbox"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"form-checkox ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "classes")?runtime.contextOrFrameLookup(context, frame, "classes"):""), env.opts.autoescape);
output += "\">\n  <input\n      type=\"checkbox\"\n      class=\"form-control\"\n      @click=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "onclick"), env.opts.autoescape);
output += "\"\n      ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "checked")?"checked":""), env.opts.autoescape);
output += "\n  />\n  <div class=\"knobs\"></div>\n  <div class=\"layer\"></div>\n</div>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["DialogObject"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" id=\"modal\">\n  <div class=\"modal-dialog modal-dialog-centered\">\n    <div class=\"modal-content b-radius-2 shadow\">\n      <div class=\"d-flex justify-content-end\">\n        <button\n            class=\"btn-close\"\n            type=\"button\"\n            data-dismiss=\"modal\"\n            aria-label=\"Close\">\n        </button>\n      </div>\n      <div class=\"modal-body mb-25\">\n        ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("children"))(env, context, frame, runtime, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
output += t_1;
output += "\n      </div>\n      <div class=\"modal-footer\">\n        ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("buttons"))(env, context, frame, runtime, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
output += t_3;
output += "\n      </div>\n    </div>\n  </div>\n</div>";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_children(env, context, frame, runtime, cb) {
var lineno = 12;
var colno = 11;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_buttons(env, context, frame, runtime, cb) {
var lineno = 15;
var colno = 11;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_children: b_children,
b_buttons: b_buttons,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["DialogHeater"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("DialogObject", true, "DialogHeater", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("tabs", false, "DialogHeater", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("tabMacros", t_4);
output += "\n";
env.getTemplate("utils", false, "DialogHeater", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("utils", t_7);
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("children"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("buttons"))(env, context, frame, runtime, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
output += t_12;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_children(env, context, frame, runtime, cb) {
var lineno = 4;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <div class=\"d-flex justify-content-between w-100 ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "classesHeader"), env.opts.autoescape);
output += "\">\n    <div class=\"pr-20\">\n      <h5 class=\"text-dark\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "</h5>\n      <p class=\"text-grey1\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "description"), env.opts.autoescape);
output += "</p>\n    </div>\n    <div>\n      ";
var t_14;
t_14 = runtime.contextOrFrameLookup(context, frame, "handleHeader");
frame.set("onclick", t_14, true);
if(frame.topLevel) {
context.setVariable("onclick", t_14);
}
if(frame.topLevel) {
context.addExport("onclick", t_14);
}
output += "\n      ";
var t_15;
t_15 = runtime.contextOrFrameLookup(context, frame, "checkedHeader");
frame.set("checked", t_15, true);
if(frame.topLevel) {
context.setVariable("checked", t_15);
}
if(frame.topLevel) {
context.addExport("checked", t_15);
}
output += "\n      ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("checkbox", false, "DialogHeater", false, function(t_17,t_16) {
if(t_17) { cb(t_17); return; }
callback(null,t_16);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_19,t_18) {
if(t_19) { cb(t_19); return; }
callback(null,t_18);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n    </div>\n  </div>\n\n  ";
if(runtime.contextOrFrameLookup(context, frame, "critical")) {
output += "\n    ";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "critical")), env.opts.autoescape);
output += "\n  ";
;
}
output += "\n\n  ";
output += runtime.suppressValue((lineno = 21, colno = 24, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "tabMacros")),"list"), "tabMacros[\"list\"]", context, [runtime.makeKeywordArgs({"classes": ["mb-30"],"caller": (function (){var macro_t_20 = runtime.makeMacro(
[], 
[], 
function (kwargs) {
var callerFrame = frame;
frame = frame.push(true);
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
var t_21 = "";t_21 += "\n    ";
frame = frame.push();
var t_24 = runtime.contextOrFrameLookup(context, frame, "tabs");
if(t_24) {t_24 = runtime.fromIterator(t_24);
var t_23 = t_24.length;
for(var t_22=0; t_22 < t_24.length; t_22++) {
var t_25 = t_24[t_22];
frame.set("tab", t_25);
frame.set("loop.index", t_22 + 1);
frame.set("loop.index0", t_22);
frame.set("loop.revindex", t_23 - t_22);
frame.set("loop.revindex0", t_23 - t_22 - 1);
frame.set("loop.first", t_22 === 0);
frame.set("loop.last", t_22 === t_23 - 1);
frame.set("loop.length", t_23);
t_21 += "\n      ";
if(env.getFilter("length").call(context, runtime.memberLookup((t_25),"data"))) {
t_21 += "\n        ";
t_21 += runtime.suppressValue((lineno = 24, colno = 25, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "tabMacros")),"item"), "tabMacros[\"item\"]", context, [runtime.makeKeywordArgs({"text": runtime.memberLookup((t_25),"name"),"paneId": runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"index"),"classes": [(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"index") === 1?"active":"")]})])), env.opts.autoescape);
t_21 += "\n      ";
;
}
t_21 += "\n    ";
;
}
}
frame = frame.pop();
t_21 += "\n  ";
;
frame = frame.pop();
return new runtime.SafeString(t_21);
});
return macro_t_20;})()})])), env.opts.autoescape);
output += "\n\n  ";
output += runtime.suppressValue((lineno = 33, colno = 27, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "tabMacros")),"content"), "tabMacros[\"content\"]", context, [runtime.makeKeywordArgs({"caller": (function (){var macro_t_26 = runtime.makeMacro(
[], 
[], 
function (kwargs) {
var callerFrame = frame;
frame = frame.push(true);
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
var t_27 = "";t_27 += "\n    ";
frame = frame.push();
var t_30 = runtime.contextOrFrameLookup(context, frame, "tabs");
if(t_30) {t_30 = runtime.fromIterator(t_30);
var t_29 = t_30.length;
for(var t_28=0; t_28 < t_30.length; t_28++) {
var t_31 = t_30[t_28];
frame.set("tab", t_31);
frame.set("loop.index", t_28 + 1);
frame.set("loop.index0", t_28);
frame.set("loop.revindex", t_29 - t_28);
frame.set("loop.revindex0", t_29 - t_28 - 1);
frame.set("loop.first", t_28 === 0);
frame.set("loop.last", t_28 === t_29 - 1);
frame.set("loop.length", t_29);
t_27 += "\n      ";
if(env.getFilter("length").call(context, runtime.memberLookup((t_31),"data"))) {
t_27 += runtime.suppressValue((lineno = 36, colno = 31, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "tabMacros")),"pane"), "tabMacros[\"pane\"]", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"index"),[(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"index") === 1?"active":"")],runtime.makeKeywordArgs({"caller": (function (){var macro_t_32 = runtime.makeMacro(
[], 
[], 
function (kwargs) {
var callerFrame = frame;
frame = frame.push(true);
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
var t_33 = "";if(runtime.memberLookup((t_31),"template") === "state") {
t_33 += "\n            <div class=\"row\">\n              ";
frame = frame.push();
var t_36 = runtime.memberLookup((t_31),"data");
if(t_36) {t_36 = runtime.fromIterator(t_36);
var t_35 = t_36.length;
for(var t_34=0; t_34 < t_36.length; t_34++) {
var t_37 = t_36[t_34];
frame.set("item", t_37);
frame.set("loop.index", t_34 + 1);
frame.set("loop.index0", t_34);
frame.set("loop.revindex", t_35 - t_34);
frame.set("loop.revindex0", t_35 - t_34 - 1);
frame.set("loop.first", t_34 === 0);
frame.set("loop.last", t_34 === t_35 - 1);
frame.set("loop.length", t_35);
t_33 += "\n                ";
t_33 += runtime.suppressValue((lineno = 40, colno = 36, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"heaterState"), "utils[\"heaterState\"]", context, [t_37])), env.opts.autoescape);
t_33 += "\n              ";
;
}
}
frame = frame.pop();
t_33 += "\n            </div>\n          ";
;
}
else {
t_33 += "\n            <div class=\"row\">\n              ";
frame = frame.push();
var t_40 = runtime.memberLookup((t_31),"data");
if(t_40) {t_40 = runtime.fromIterator(t_40);
var t_39 = t_40.length;
for(var t_38=0; t_38 < t_40.length; t_38++) {
var t_41 = t_40[t_38];
frame.set("item", t_41);
frame.set("loop.index", t_38 + 1);
frame.set("loop.index0", t_38);
frame.set("loop.revindex", t_39 - t_38);
frame.set("loop.revindex0", t_39 - t_38 - 1);
frame.set("loop.first", t_38 === 0);
frame.set("loop.last", t_38 === t_39 - 1);
frame.set("loop.length", t_39);
t_33 += "\n                ";
t_33 += runtime.suppressValue((lineno = 46, colno = 45, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "utils")),"heaterCharacteristic"), "utils[\"heaterCharacteristic\"]", context, [t_41])), env.opts.autoescape);
t_33 += "\n              ";
;
}
}
frame = frame.pop();
t_33 += "\n            </div>\n          ";
;
}
;
frame = frame.pop();
return new runtime.SafeString(t_33);
});
return macro_t_32;})()})])), env.opts.autoescape);
;
}
t_27 += "\n    ";
;
}
}
frame = frame.pop();
t_27 += "\n  ";
;
frame = frame.pop();
return new runtime.SafeString(t_27);
});
return macro_t_26;})()})])), env.opts.autoescape);
output += "\n\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_buttons(env, context, frame, runtime, cb) {
var lineno = 57;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <button type=\"button\" class=\"btn btn-default\" data-dismiss=\"modal\">\n    ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "close"), env.opts.autoescape);
output += "\n  </button>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_children: b_children,
b_buttons: b_buttons,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["DialogSeverityDesc"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("DialogObject", true, "DialogSeverityDesc", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("children"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("buttons"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_children(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <h5 class=\"txt-dark mb-20\">\n    ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "\n  </h5>\n  <div class=\"db-modal-body\">\n    ";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "messages");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("message", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "\n      <div class=\"pt-15 pl-20 pb-15 pr-10 mb-10 rounded bg-sev bg-sev-";
output += runtime.suppressValue(runtime.memberLookup((t_11),"severity"), env.opts.autoescape);
output += "\">\n        <h6 class=\"text-dark text-caption\">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"label"), env.opts.autoescape);
output += "</h6>\n        <div class=\"mt-5 d-flex align-items-center\">\n          <i class=\"mr-10 zmdi zmdi-info-outline text-sev text-sev-";
output += runtime.suppressValue(runtime.memberLookup((t_11),"severity"), env.opts.autoescape);
output += "\" aria-hidden=\"true\"></i>\n          <p class=\"lh-1 small text-sev text-sev-";
output += runtime.suppressValue(runtime.memberLookup((t_11),"severity"), env.opts.autoescape);
output += "\">\n            ";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((t_11),"severity_desc")), env.opts.autoescape);
output += "\n          </p>\n        </div>\n      </div>\n    ";
;
}
}
frame = frame.pop();
output += "\n  </div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_buttons(env, context, frame, runtime, cb) {
var lineno = 21;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n  <button type=\"button\" class=\"btn btn-default\" data-dismiss=\"modal\">\n    ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "close"), env.opts.autoescape);
output += "\n  </button>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_children: b_children,
b_buttons: b_buttons,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["DialogEnv"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "\n";
output += "\n";
output += "\n\n<div id=\"dbEnvEditModal\" class=\"modal fade pr-0\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"dbEnvEditModalLabel\" aria-hidden=\"true\">\n  <div class=\"modal-dialog modal-dialog-centered\">\n    <div class=\"modal-content b-radius-2 shadow\">\n      <div class=\"d-flex justify-content-end\">\n        <button class=\"btn-close\" type=\"button\" data-dismiss=\"modal\" aria-label=\"Close\"></button>\n      </div>\n      <div class=\"modal-body\">\n        <div class=\"d-flex justify-content-between w-100 mb-30\">\n          <div class=\"pr-20\">\n            <h5 class=\"modal-title text-dark\" id=\"dbEnvEditModalLabel\"></h5>\n            <p class=\"text-grey1 modal-desc\" id=\"dbEnvEditModalDesc\"></p>\n          </div>\n          <div>\n            <div class=\"form-checkox\">\n              <input type=\"checkbox\" class=\"form-control\" name=\"dbEnvEditModal\" id=\"dbEnvEditModalConfirm\">\n              <div class=\"knobs\"></div>\n              <div class=\"layer\"></div>\n            </div>\n          </div>\n        </div>\n        <div class=\"db-modal-body\">\n          <div  class=\"tab-struct custom-tab-1\">\n            <ul role=\"tablist\" class=\"nav-tab\" id=\"dbEnvEditModalTabs\">\n              <li class=\"nav-tab-item active\" role=\"presentation\"><a class=\"nav-tab-link\" aria-expanded=\"true\"  data-toggle=\"tab\" role=\"tab\" id=\"dbEnvEditModalTab_1\" href=\"#dbEnvEditModalTabView_1\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "tab_1"), env.opts.autoescape);
output += "</a></li>\n              <li role=\"presentation\" class=\"nav-tab-item\"><a class=\"nav-tab-link\" data-toggle=\"tab\" id=\"dbEnvEditModalTab_2\" role=\"tab\" href=\"#dbEnvEditModalTabView_2\" aria-expanded=\"false\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "tab_2"), env.opts.autoescape);
output += "</a></li>\n            </ul>\n            <div class=\"tab-content\" id=\"dbEnvEditModalTabContent\">\n              <div  id=\"dbEnvEditModalTabView_1\" class=\"tab-pane fade active in\" role=\"tabpanel\">\n                <p id=\"dbEnvEditModalLabel1\" class=\"mt-10 mb-10 text-grey1\"></p>\n                <div class=\"text-center mt-20\">\n                  <div class=\"position-relative d-inline-block\">\n                    <div id=\"dbEnvEditModalRange\"></div>\n                    <div class=\"rs-slider-shadow\"></div>\n                  </div>\n                </div>\n              </div>\n              <div  id=\"dbEnvEditModalTabView_2\" class=\"tab-pane fade\" role=\"tabpanel\">\n                <div class=\"form-group\">\n                  <label id=\"dbEnvEditModalLabel2\" class=\"control-label\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "selectLabel"), env.opts.autoescape);
output += "</label>\n                  <select id=\"dbEnvEditModalCurveId\" class=\"selectpicker mb-10\" data-style=\"form-control btn-default btn-outline\"></select>\n                </div>\n                <div id=\"dbEnvEditModalCurveChart\"></div>\n              </div>\n            </div>\n          </div>\n        </div>\n        <div class=\"form-group has-error\">\n          <div class=\"help-block with-errors\"></div>\n        </div>\n        <div class=\"mt-15\" id=\"dbModalDependencies\"></div>\n      </div>\n      <div class=\"modal-footer\">\n        <button type=\"button\" class=\"btn btn-default\" data-dismiss=\"modal\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cancel"), env.opts.autoescape);
output += "</button>\n        ";
if(!runtime.contextOrFrameLookup(context, frame, "readonly")) {
output += "\n          <button type=\"button\" class=\"btn btn-primary btn-apply\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "apply"), env.opts.autoescape);
output += "</button>\n        ";
;
}
output += "\n      </div>\n    </div>\n  </div>\n</div>";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["DialogEng"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "\n";
output += "\n";
output += "\n\n<div id=\"dbEngEditModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"dbEngEditModalLabel\" aria-hidden=\"true\">\n  <div class=\"modal-dialog modal-dialog-centered\">\n    <div class=\"modal-content\">\n      <div class=\"d-flex justify-content-end\">\n        <button class=\"btn-close\" type=\"button\" data-dismiss=\"modal\" aria-label=\"Close\"></button>\n      </div>\n      <div class=\"modal-body\">\n        <div class=\"d-flex justify-content-between w-100 mb-30\">\n          <div class=\"pr-20\">\n            <h5 class=\"text-dark modal-title\" id=\"dbEngEditModalLabel\"></h5>\n          </div>\n        </div>\n        <p class=\"mb-20 text-grey1 db-modal-text\"></p>\n        <div class=\"db-modal-body\">\n          <div id=\"dbEngEditModalRange\" class=\"switch-field mode-change\" ></div>\n        </div>\n        <div class=\"form-group has-error\">\n          <div class=\"help-block with-errors\"></div>\n        </div>\n      </div>\n      <div class=\"modal-footer\">\n        <button type=\"button\" class=\"btn btn-default\" data-dismiss=\"modal\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cancel"), env.opts.autoescape);
output += "</button>\n        ";
if(!runtime.contextOrFrameLookup(context, frame, "readonly")) {
output += "\n          <button type=\"button\" class=\"btn btn-primary btn-apply\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "apply"), env.opts.autoescape);
output += "</button>\n        ";
;
}
output += "\n      </div>\n    </div>\n  </div>\n</div>";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["Sim"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("buttons", false, "Sim", false, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
t_1.getExported(function(t_3,t_1) {
if(t_3) { cb(t_3); return; }
context.setVariable("buttons", t_1);
var macro_t_4 = runtime.makeMacro(
["label", "description", "value", "textClass", "button", "page", "time", "errorText"], 
[], 
function (l_label, l_description, l_value, l_textClass, l_button, l_page, l_time, l_errorText, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("label", l_label);
frame.set("description", l_description);
frame.set("value", l_value);
frame.set("textClass", l_textClass);
frame.set("button", l_button);
frame.set("page", l_page);
frame.set("time", l_time);
frame.set("errorText", l_errorText);
var t_5 = "";t_5 += "<div class=\"overflow-hidden bg-white shadow-lg card-widget ";
t_5 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "hasHandler")?"clickable":""), env.opts.autoescape);
t_5 += "\" @click=\"";
t_5 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "hasHandler"), env.opts.autoescape);
t_5 += "\">\n    <div class=\"\">\n      <div class=\"mb-20\">\n        <div class=\"mr-auto\">\n          <img\n              src=\"/res/img/widgets/sim.svg\"\n              alt=\"icon\"\n              width=\"64\"\n              height=\"64\"\n              class=\"mr-15 card-widget-icon\"\n              style=\"position: absolute; top: 40%; right: 0; transform: scale(2); opacity: .5;\"\n          >\n        </div>\n      </div>\n      <div class=\"pb-15 position-relative\">\n        <h4 class=\"word-break text-dark\">";
t_5 += runtime.suppressValue(l_label, env.opts.autoescape);
t_5 += "</h4>\n        <p class=\"lh-1 mt-10 text-grey1\">";
t_5 += runtime.suppressValue(l_description, env.opts.autoescape);
t_5 += "</p>\n      </div>\n    </div>\n    <div class=\"position-relative\">\n      <div class=\"mt-auto w-100\">\n        <h4 class=\"";
t_5 += runtime.suppressValue(l_textClass, env.opts.autoescape);
t_5 += "\">";
t_5 += runtime.suppressValue(l_value, env.opts.autoescape);
t_5 += "</h4>\n        ";
if(l_errorText) {
t_5 += "\n          <h5 class=\"text-danger mt-5\">";
t_5 += runtime.suppressValue(l_errorText, env.opts.autoescape);
t_5 += "</h5>\n        ";
;
}
t_5 += "\n      </div>\n    </div>\n  </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_5);
});
context.addExport("myheat");
context.setVariable("myheat", macro_t_4);
var macro_t_6 = runtime.makeMacro(
["id"], 
["classes"], 
function (l_id, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("id", l_id);
frame.set("classes", Object.prototype.hasOwnProperty.call(kwargs, "classes") ? kwargs["classes"] : []);var t_7 = "";t_7 += "<div class=\"card-widget-go ";
t_7 += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "classes")," "), env.opts.autoescape);
t_7 += " ";
t_7 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "hasHandler")?"clickable":""), env.opts.autoescape);
t_7 += "\" id=\"";
t_7 += runtime.suppressValue(l_id, env.opts.autoescape);
t_7 += "\" @click=\"";
t_7 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "hasHandler"), env.opts.autoescape);
t_7 += "\">\n    <div class=\"content\">\n      <p class=\"card-widget-go-label mb-5 word-break\"></p>\n      <p class=\"card-widget-go-value\"></p>\n    </div>\n    <div class=\"icon sim\">\n      <img src=\"\" alt=\"icon\">\n    </div>\n  </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_7);
});
context.addExport("go");
context.setVariable("go", macro_t_6);
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "simple")?(lineno = 45, colno = 6, runtime.callWrap(macro_t_6, "go", context, [])):(lineno = 46, colno = 15, runtime.callWrap(macro_t_4, "myheat", context, [runtime.contextOrFrameLookup(context, frame, "label"),runtime.contextOrFrameLookup(context, frame, "description"),runtime.contextOrFrameLookup(context, frame, "value"),runtime.contextOrFrameLookup(context, frame, "textClass"),runtime.contextOrFrameLookup(context, frame, "button"),runtime.contextOrFrameLookup(context, frame, "page"),runtime.contextOrFrameLookup(context, frame, "time"),runtime.contextOrFrameLookup(context, frame, "errorText")]))), env.opts.autoescape);
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["Weather"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var macro_t_1 = runtime.makeMacro(
["city", "icon", "temperature", "title", "description"], 
[], 
function (l_city, l_icon, l_temperature, l_title, l_description, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("city", l_city);
frame.set("icon", l_icon);
frame.set("temperature", l_temperature);
frame.set("title", l_title);
frame.set("description", l_description);
var t_2 = "";t_2 += "<div class=\"overflow-hidden bg-white shadow-lg card-widget\">\n    <div class=\"\">\n      <div class=\"mb-20\">\n        <div class=\"mr-auto\">\n          <img\n              src=\"/res/img/widgets/";
t_2 += runtime.suppressValue(l_icon, env.opts.autoescape);
t_2 += ".svg\"\n              alt=\"icon\"\n              width=\"64\"\n              height=\"64\"\n              class=\"mr-15 card-widget-icon\"\n              style=\"position: absolute; top: 40%; right: 0; transform: scale(2); opacity: .5;\"\n          >\n        </div>\n      </div>\n      <div class=\"pb-15 position-relative\">\n        <h4 class=\"word-break text-dark\">";
t_2 += runtime.suppressValue(l_title, env.opts.autoescape);
t_2 += "</h4>\n        <p class=\"lh-1 mt-10 text-grey1\">";
t_2 += runtime.suppressValue(l_city, env.opts.autoescape);
t_2 += "</p>\n      </div>\n    </div>\n    <div class=\"position-relative\">\n      <div class=\"mt-auto w-100\">\n        <h4 class=\"text-primary\">";
t_2 += runtime.suppressValue(l_temperature, env.opts.autoescape);
t_2 += "</h4>\n      </div>\n    </div>\n  </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("myheat");
context.setVariable("myheat", macro_t_1);
var macro_t_3 = runtime.makeMacro(
["city", "temperature"], 
[], 
function (l_city, l_temperature, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("city", l_city);
frame.set("temperature", l_temperature);
var t_4 = "";t_4 += "<div class=\"card-widget-go\">\n    <div class=\"content\">\n      <p class=\"card-widget-go-label mb-5 word-break\">";
t_4 += runtime.suppressValue(l_city, env.opts.autoescape);
t_4 += "</p>\n      <p class=\"card-widget-go-value\">";
t_4 += runtime.suppressValue(l_temperature, env.opts.autoescape);
t_4 += "</p>\n    </div>\n    <div class=\"icon\">\n      <img src=\"/res/img/widgets/";
t_4 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "icon"), env.opts.autoescape);
t_4 += ".svg\" alt=\"icon\">\n    </div>\n  </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_4);
});
context.addExport("go");
context.setVariable("go", macro_t_3);
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "simple")?(lineno = 40, colno = 6, runtime.callWrap(macro_t_3, "go", context, [runtime.contextOrFrameLookup(context, frame, "city"),runtime.contextOrFrameLookup(context, frame, "temperature")])):(lineno = 41, colno = 15, runtime.callWrap(macro_t_1, "myheat", context, [runtime.contextOrFrameLookup(context, frame, "city"),runtime.contextOrFrameLookup(context, frame, "icon"),runtime.contextOrFrameLookup(context, frame, "temperature"),runtime.contextOrFrameLookup(context, frame, "title"),runtime.contextOrFrameLookup(context, frame, "description")]))), env.opts.autoescape);
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["Update"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var macro_t_1 = runtime.makeMacro(
["hasUpdate", "label", "description", "value", "hasHandler"], 
[], 
function (l_hasUpdate, l_label, l_description, l_value, l_hasHandler, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("hasUpdate", l_hasUpdate);
frame.set("label", l_label);
frame.set("description", l_description);
frame.set("value", l_value);
frame.set("hasHandler", l_hasHandler);
var t_2 = "";t_2 += "<div\n      class=\"overflow-hidden bg-white shadow-lg card-widget ";
t_2 += runtime.suppressValue((l_hasHandler?"clickable":""), env.opts.autoescape);
t_2 += "\"\n      @click=\"";
t_2 += runtime.suppressValue(l_hasHandler, env.opts.autoescape);
t_2 += "\"\n  >\n    <div>\n      <div class=\"mb-20\">\n        <div\n            class=\"";
t_2 += runtime.suppressValue((l_hasUpdate?"flare-animation":""), env.opts.autoescape);
t_2 += " mr-auto\"\n            style=\"position: absolute; top: 0; left: 0; right: 0; bottom: 0\"\n        >\n          <img\n              src=\"/res/img/widgets/update.svg\"\n              alt=\"icon\"\n              width=\"64\"\n              height=\"64\"\n              class=\"mr-15 card-widget-icon\"\n              style=\"position: absolute; top: 40%; right: 0; transform: scale(2); opacity: .5;\"\n          >\n        </div>\n      </div>\n      <div class=\"pb-15 position-relative\">\n        <h4 class=\"word-break text-dark\">";
t_2 += runtime.suppressValue(l_label, env.opts.autoescape);
t_2 += "</h4>\n        <p class=\"lh-1 mt-10 text-grey1\">";
t_2 += runtime.suppressValue(l_description, env.opts.autoescape);
t_2 += "</p>\n      </div>\n    </div>\n    <div class=\"position-relative\">\n      <div class=\"mt-auto w-100\">\n        <h4 class=\"text-primary\">";
t_2 += runtime.suppressValue(l_value, env.opts.autoescape);
t_2 += "</h4>\n      </div>\n    </div>\n  </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("myheat");
context.setVariable("myheat", macro_t_1);
var macro_t_3 = runtime.makeMacro(
["label", "description", "value", "hasUpdate", "hasHandler"], 
[], 
function (l_label, l_description, l_value, l_hasUpdate, l_hasHandler, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("label", l_label);
frame.set("description", l_description);
frame.set("value", l_value);
frame.set("hasUpdate", l_hasUpdate);
frame.set("hasHandler", l_hasHandler);
var t_4 = "";t_4 += "<div\n      class=\"card-widget-go ";
t_4 += runtime.suppressValue((l_hasUpdate?"has-update clickable":""), env.opts.autoescape);
t_4 += "\"\n      id=\"db_system_update\"\n      @click=\"";
t_4 += runtime.suppressValue(l_hasHandler, env.opts.autoescape);
t_4 += "\"\n  >\n    <div class=\"content\">\n      <p class=\"card-widget-go-label mb-5 word-break\">";
t_4 += runtime.suppressValue(l_label, env.opts.autoescape);
t_4 += "</p>\n      <p class=\"card-widget-go-value\">";
t_4 += runtime.suppressValue((l_value?l_value:l_description), env.opts.autoescape);
t_4 += "</p>\n    </div>\n    <i class=\"fa fa-refresh\"></i>\n  </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_4);
});
context.addExport("go");
context.setVariable("go", macro_t_3);
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "simple")?(lineno = 48, colno = 6, runtime.callWrap(macro_t_3, "go", context, [runtime.contextOrFrameLookup(context, frame, "label"),runtime.contextOrFrameLookup(context, frame, "description"),runtime.contextOrFrameLookup(context, frame, "value"),runtime.contextOrFrameLookup(context, frame, "hasUpdate"),runtime.contextOrFrameLookup(context, frame, "hasHandler")])):(lineno = 49, colno = 15, runtime.callWrap(macro_t_1, "myheat", context, [runtime.contextOrFrameLookup(context, frame, "hasUpdate"),runtime.contextOrFrameLookup(context, frame, "label"),runtime.contextOrFrameLookup(context, frame, "description"),runtime.contextOrFrameLookup(context, frame, "value"),runtime.contextOrFrameLookup(context, frame, "hasHandler")]))), env.opts.autoescape);
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["SearchDevice"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"pt-20 pl-20 pb-20 pr-20 mb-10 rounded db-device bg-sev bg-sev-";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "severity"), env.opts.autoescape);
output += "\">\n  <div class=\"d-flex justify-content-between\">\n    <div class=\"pr-15\">\n      <p class=\"text-caption text-dark\">\n        ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "name"), env.opts.autoescape);
output += "\n        ";
if(runtime.contextOrFrameLookup(context, frame, "required")) {
output += "\n          <i\n              class=\"fa fa-user font-10 text-danger ml-5\"\n              style=\"vertical-align: top\"\n          ></i>\n        ";
;
}
output += "\n      </p>\n      <p class=\"mt-5 mb-15 lh-1 small\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "description"), env.opts.autoescape);
output += "</p>\n      <p class=\"d-flex align-items-center lh-1 text-dark\">\n        <i class=\"fa fa-map-marker mr-10\" aria-hidden=\"true\"></i>\n        ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "city"), env.opts.autoescape);
output += "\n      </p>\n    </div>\n    <div class=\"flex-column justify-content-center\">\n      ";
if(runtime.contextOrFrameLookup(context, frame, "page")) {
output += "\n        <button\n            type=\"button\"\n            class=\"btn-none pt-10 pb-10 pr-10 pl-10 d-flex align-items-center justify-content-center\"\n            style=\"border-radius: 50%; border-color: inherit; border-width: 1px; border-style: solid; width: 36px; height: 36px\"\n            @click=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "page"), env.opts.autoescape);
output += "\"\n        >\n          <i class=\"zmdi zmdi-chevron-right\"></i>\n        </button>\n      ";
;
}
output += "\n    </div>\n  </div>\n</div>";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["HeatingModeInfo"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "\n<div\n    class=\"heating-mode-info\"\n    style=\"background: ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "color"), env.opts.autoescape);
output += "1A; border: 1px solid ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "color"), env.opts.autoescape);
output += "80;\">\n  <div>\n    <div class=\"heating-mode-info-inner\">\n      <div>\n        <i\n            style=\"color: ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "color"), env.opts.autoescape);
output += ";\"\n            class=\"zmdi zmdi-info\"\n        ></i>\n      </div>\n      <div>\n        <span>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "over"), env.opts.autoescape);
output += "</span>\n        <p class=\"mb-0 lh-1\">\n          ";
frame = frame.push();
var t_3 = runtime.contextOrFrameLookup(context, frame, "modes");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("mode", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "\n            <strong>\n              ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"index") > 1?" → ":""), env.opts.autoescape);
output += runtime.suppressValue(runtime.memberLookup((t_4),"label"), env.opts.autoescape);
output += " «";
output += runtime.suppressValue(runtime.memberLookup((t_4),"name"), env.opts.autoescape);
output += "»\n            </strong>\n          ";
;
}
}
frame = frame.pop();
output += "\n        </p>\n      </div>\n    </div>\n  </div>\n</div>";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["Dependence"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "\n";
env.getTemplate("utils", false, "Dependence", false, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
t_1.getExported(function(t_3,t_1) {
if(t_3) { cb(t_3); return; }
context.setVariable("utils", t_1);
output += "\n\n";
if(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "dependencies"))) {
output += "\n  <div class=\"d-flex flex-column gap-5\">\n    ";
frame = frame.push();
var t_6 = runtime.contextOrFrameLookup(context, frame, "dependencies");
if(t_6) {t_6 = runtime.fromIterator(t_6);
var t_5 = t_6.length;
for(var t_4=0; t_4 < t_6.length; t_4++) {
var t_7 = t_6[t_4];
frame.set("dependence", t_7);
frame.set("loop.index", t_4 + 1);
frame.set("loop.index0", t_4);
frame.set("loop.revindex", t_5 - t_4);
frame.set("loop.revindex0", t_5 - t_4 - 1);
frame.set("loop.first", t_4 === 0);
frame.set("loop.last", t_4 === t_5 - 1);
frame.set("loop.length", t_5);
output += "\n      ";
output += runtime.suppressValue((lineno = 6, colno = 25, runtime.callWrap(runtime.memberLookup((t_1),"dependence"), "utils[\"dependence\"]", context, [t_7])), env.opts.autoescape);
output += "\n    ";
;
}
}
frame = frame.pop();
output += "\n  </div>\n";
;
}
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
