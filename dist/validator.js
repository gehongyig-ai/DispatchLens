var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP210ShiChengxu11MoonEdifact11ParseLimits(param0, param1, param2, param3, param4, param5) {
  this.max_input_bytes = param0;
  this.max_segments = param1;
  this.max_segment_bytes = param2;
  this.max_elements = param3;
  this.max_components = param4;
  this.max_diagnostics = param5;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGyE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGUsiEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB4IterGsE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRP212dispatchlens9validator6SourceE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGzbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP212dispatchlens9validator4NodeE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP212dispatchlens9validator8ExpectedE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGzbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function $bytes_equal(a, b) {
    if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}
function _M0TPB5EntryGsRP212dispatchlens9validator3SumE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsiEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsRP212dispatchlens9validator4NodeEE(param0) {
  this.val = param0;
}
var $bytes_literal$0 = new Uint8Array();
function _M0TPC15bytes9BytesView(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC16buffer6Buffer(param0, param1) {
  this.data = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGyE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
var _M0FPC28encoding4utf823decode__utf8__lossy__js = ((preserveBOMDecoder, dropBOMDecoder) => function(bytes, start, len, preserveBOM) {
   const end = start + len;
   const slice = bytes.subarray(start, end);
   const decoder = preserveBOM ? preserveBOMDecoder : dropBOMDecoder;
   return decoder.decode(slice);
 })(
   new TextDecoder("utf-8", { ignoreBOM: true }),
   new TextDecoder("utf-8", { ignoreBOM: false }),
 );
function _M0TP210ShiChengxu11MoonEdifact10Diagnostic(param0, param1, param2, param3, param4, param5, param6) {
  this.code = param0;
  this.layer = param1;
  this.span = param2;
  this.segment_index = param3;
  this.severity = param4;
  this.message = param5;
  this.hint = param6;
}
function _M0TP210ShiChengxu11MoonEdifact10SourceSpan(param0, param1) {
  this.start = param0;
  this.end = param1;
}
function _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE2Ok.prototype.$tag = 1;
function _M0TP210ShiChengxu11MoonEdifact13SyntaxProfile(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.component = param0;
  this.element = param1;
  this.decimal = param2;
  this.release = param3;
  this.reserved = param4;
  this.terminator = param5;
  this.charset = param6;
  this.version = param7;
  this.explicit_una = param8;
  this.body_start = param9;
}
function _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact7ElementE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP210ShiChengxu11MoonEdifact7Segment(param0, param1, param2, param3) {
  this.tag = param0;
  this.index = param1;
  this.elements = param2;
  this.span = param3;
}
function _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact9ComponentE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP210ShiChengxu11MoonEdifact9Component(param0, param1) {
  this.value = param0;
  this.span = param1;
}
function _M0TP210ShiChengxu11MoonEdifact7Element(param0, param1) {
  this.components = param0;
  this.span = param1;
}
function _M0TP210ShiChengxu11MoonEdifact14EnvelopeResult(param0, param1, param2) {
  this.interchange = param0;
  this.diagnostics = param1;
  this.status = param2;
}
function _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact10DiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP210ShiChengxu11MoonEdifact14DiagnosticSink(param0, param1, param2) {
  this.items = param0;
  this.limit = param1;
  this.exhausted = param2;
}
function _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact7MessageE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUzbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP210ShiChengxu11MoonEdifact7Message(param0, param1, param2, param3) {
  this.reference = param0;
  this.first_segment = param1;
  this.last_segment = param2;
  this.span = param3;
}
function _M0TP210ShiChengxu11MoonEdifact11Interchange(param0, param1) {
  this.messages = param0;
  this.span = param1;
}
function _M0TP210ShiChengxu11MoonEdifact11ParseResult(param0, param1, param2, param3, param4, param5) {
  this.document = param0;
  this.interchange = param1;
  this.diagnostics = param2;
  this.syntax = param3;
  this.envelope = param4;
  this.rules = param5;
}
function _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact7SegmentE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP210ShiChengxu11MoonEdifact8Document(param0, param1, param2) {
  this.profile = param0;
  this.segments = param1;
  this.span = param2;
}
function _M0TP212dispatchlens9validator6Source(param0, param1, param2) {
  this.segment = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP212dispatchlens9validator5Issue(param0, param1, param2, param3, param4, param5, param6) {
  this.layer = param0;
  this.kind = param1;
  this.code = param2;
  this.zh = param3;
  this.en = param4;
  this.source = param5;
  this.row = param6;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP212dispatchlens9validator3Sum(param0, param1) {
  this.amount = param0;
  this.refs = param1;
}
function _M0TP212dispatchlens9validator5Entry(param0, param1, param2, param3, param4, param5) {
  this.cps = param0;
  this.line = param1;
  this.key = param2;
  this.raw_quantity = param3;
  this.lin = param4;
  this.qty = param5;
}
function _M0TP212dispatchlens9validator8Expected(param0, param1) {
  this.amount = param0;
  this.row = param1;
}
function _M0TPB9ArrayViewGUsRP212dispatchlens9validator8ExpectedEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP212dispatchlens9validator5Total(param0, param1, param2, param3, param4, param5, param6) {
  this.key = param0;
  this.actual = param1;
  this.expected = param2;
  this.delta = param3;
  this.csv_row = param4;
  this.outcome = param5;
  this.rows = param6;
}
function _M0TPB5ArrayGRP212dispatchlens9validator4NodeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP212dispatchlens9validator7Package(param0, param1, param2, param3, param4, param5, param6) {
  this.id = param0;
  this.parent = param1;
  this.depth = param2;
  this.count = param3;
  this.package_type = param4;
  this.cps = param5;
  this.pac = param6;
}
function _M0TPB9ArrayViewGUsRP212dispatchlens9validator4NodeEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP212dispatchlens9validator4Node(param0, param1, param2, param3, param4, param5, param6) {
  this.id = param0;
  this.parent = param1;
  this.cps = param2;
  this.body = param3;
  this.children = param4;
  this.depth = param5;
  this.color = param6;
}
function _M0TPB9ArrayViewGUsRP212dispatchlens9validator3SumEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP212dispatchlens9validator6Report(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
  this.schema = param0;
  this.profile = param1;
  this.status = param2;
  this.syntax = param3;
  this.envelope = param4;
  this.upstream_rules = param5;
  this.business = param6;
  this.reconciliation = param7;
  this.shipment = param8;
  this.messages = param9;
  this.segments = param10;
  this.packages = param11;
  this.entities = param12;
  this.lines = param13;
  this.totals = param14;
  this.issues = param15;
  this.truncated = param16;
}
function _M0TPB5ArrayGRP212dispatchlens9validator7PackageE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP212dispatchlens9validator5EntryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP212dispatchlens9validator5TotalE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP212dispatchlens9validator5IssueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS550GyE = 0;
var _M0MPB4Iter4nextN6constrS551GyE = 0;
var _M0MPB4Iter4nextN6constrS558GUsiEE = 0;
var _M0MPB4Iter4nextN6constrS559GUsiEE = 0;
var _M0MPB4Iter4nextN6constrS582GcE = 0;
var _M0MPB4Iter4nextN6constrS583GcE = 0;
var _M0MPB4Iter4IterN6constrS626GyE = 0;
var _M0MPB4Iter4IterN6constrS632GUsiEE = 0;
var _M0MPB4Iter4IterN6constrS650GcE = 0;
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP212dispatchlens9validator9hierarchyN6recordS2719 = new _M0TPC16string10StringView("0", 0, 1);
var _M0FP212dispatchlens9validator9hierarchyN6recordS2720 = new _M0TPC16string10StringView("0", 0, 1);
var _M0FP212dispatchlens9validator7decimalN6recordS2619 = new _M0TPC16string10StringView("0", 0, 1);
var _M0MPC16string10StringView4findN6constrS838 = 0;
var _M0MP212dispatchlens9validator6Report18difference_2einnerN7_2abindS2627 = "manifest";
var _M0FP212dispatchlens9validator14read__manifestN6recordS2635 = new _M0TPC16string10StringView("\r\n", 0, 2);
var _M0FP212dispatchlens9validator14read__manifestN6recordS2636 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP212dispatchlens9validator14read__manifestN6recordS2637 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP212dispatchlens9validator14read__manifestN6recordS2638 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP212dispatchlens9validator14read__manifestN6recordS2639 = new _M0TPC16string10StringView("shipment,scheme,item,unit,quantity", 0, 34);
var _M0FP212dispatchlens9validator14read__manifestN6constrS2640 = 1;
var _M0FP212dispatchlens9validator14read__manifestN6recordS2641 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP212dispatchlens9validator9reconcileN7_2abindS2659 = "0";
var _M0FP212dispatchlens9validator9reconcileN7_2abindS2660 = "MISSING";
var _M0FP212dispatchlens9validator11scan__linesN6recordS2593 = new _M0TPC16string10StringView("0", 0, 1);
var _M0FP212dispatchlens9validator12unb__problemN7_2abindS2816 = "envelope";
var _M0FP212dispatchlens9validator12unb__problemN7_2abindS2817 = "failed";
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS2337 = { _0: 1, _1: 0 };
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS2338 = { _0: 2, _1: 0 };
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS2339 = { _0: 3, _1: 0 };
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS2340 = { _0: 3, _1: 1 };
var _M0FP212dispatchlens9validator8evaluateN6recordS2841 = new _M0TP210ShiChengxu11MoonEdifact11ParseLimits(1048576, 20000, 4096, 32, 16, 40);
var _M0FP212dispatchlens9validator8evaluateN6recordS2842 = new _M0TPC16string10StringView("UNSUPPORTED", 0, 11);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP210ShiChengxu11MoonEdifact10DiagnosticE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP210ShiChengxu11MoonEdifact10DiagnosticE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP210ShiChengxu11MoonEdifact10DiagnosticE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Uint8Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGlE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGlE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_2(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP210ShiChengxu11MoonEdifact10DiagnosticE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP210ShiChengxu11MoonEdifact10DiagnosticE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS489(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS489((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS489((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPB6Hasher7combineGzE(self, value) {
  _M0IPC15bytes5BytesPB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGRPC15bytes9BytesViewE(self, value) {
  _M0IPC15bytes9BytesViewPB4Hash13hash__combine(value, self);
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGzE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGzE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGlE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC15int645Int64PB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGyE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS551GyE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS550GyE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGUsiEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS559GUsiEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS558GUsiEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS583GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS582GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGyE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS626GyE;
  }
  return new _M0TPB4IterGyE(f, size_hint$2);
}
function _M0MPB4Iter4IterGUsiEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS632GUsiEE;
  }
  return new _M0TPB4IterGUsiEE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS650GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String28unsafe__exact__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start >= 0 && start <= len) {
    const pos = base + start | 0;
    if (start > 0 && start < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String26unsafe__exact__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end >= rel_lo && end <= len) {
    const pos = base + end | 0;
    if (end > rel_lo && end < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS838;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String4find(self, str) {
  return _M0MPC16string10StringView4find(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRPC16string10StringViewE([], 0) : new _M0TPB5ArrayGRPC16string10StringViewE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP210ShiChengxu11MoonEdifact10DiagnosticE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP210ShiChengxu11MoonEdifact10DiagnosticE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP210ShiChengxu11MoonEdifact10DiagnosticE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP210ShiChengxu11MoonEdifact10DiagnosticE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP210ShiChengxu11MoonEdifact10DiagnosticE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP210ShiChengxu11MoonEdifact10DiagnosticE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP210ShiChengxu11MoonEdifact10DiagnosticE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView19trim__start_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView24trim__start__with__chars(self, chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, self.end);
  }
}
function _M0MPC16string6String19trim__start_2einner(self, chars) {
  return _M0MPC16string10StringView19trim__start_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string10StringView17trim__end_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(self, chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const end = _M0FPB24string__trim__end__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, self.start, end);
  }
}
function _M0MPB4Iter3mapGRPC16string10StringViewsE(self, f) {
  return new _M0TPB4IterGsE(() => {
    const _bind = _M0MPB4Iter4nextGUsiEE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGUsiEE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0MPB4Iter9to__arrayGRPC16string10StringViewE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsiEE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0MPC16string6String12replace__all(self, old, new$$) {
  const len = self.length;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(len);
  const old_len = old.end - old.start | 0;
  const new$2 = _M0MPC16string10StringView9to__owned(new$$);
  if (old_len === 0) {
    buf.val = `${buf.val}${new$2}`;
    const _bind = self.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        buf.val = `${buf.val}${new$2}`;
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  } else {
    const first_end = _M0MPC16string6String4find(self, old);
    if (first_end === undefined) {
      return self;
    } else {
      const _Some = first_end;
      const _end = _Some;
      let _tmp = new _M0TPC16string10StringView(self, 0, self.length);
      let _tmp$2 = _end;
      while (true) {
        const view = _tmp;
        const end = _tmp$2;
        const seg = _M0MPC16string10StringView12unsafe__view(view, 0, end);
        _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, seg.str, seg.start, seg.end - seg.start | 0);
        buf.val = `${buf.val}${new$2}`;
        if ((end + old_len | 0) <= len) {
          const next_view = _M0MPC16string10StringView12unsafe__view(view, end + old_len | 0, view.end - view.start | 0);
          const _bind = _M0MPC16string10StringView4find(next_view, old);
          if (_bind === undefined) {
            _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, next_view.str, next_view.start, next_view.end - next_view.start | 0);
            break;
          } else {
            const _Some$2 = _bind;
            const _next_end = _Some$2;
            _tmp = next_view;
            _tmp$2 = _next_end;
            continue;
          }
        } else {
          break;
        }
      }
      return buf.val;
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0IPC15int645Int64PB4Show10to__string(self) {
  return _M0MPC15int645Int6418to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(len) {
  return new _M0TPB5ArrayGRP212dispatchlens9validator6SourceE(new Array(len), len);
}
function _M0MPC16option6Option10unwrap__orGzE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGzbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGzbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGzbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGzbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGzbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGzbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGzbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGzbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGzbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGzbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGzbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGzbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGzbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP212dispatchlens9validator4NodeE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP212dispatchlens9validator4NodeE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP212dispatchlens9validator4NodeE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP212dispatchlens9validator8ExpectedE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP212dispatchlens9validator8ExpectedE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP212dispatchlens9validator8ExpectedE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGzbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGzbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGzbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGzbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && $bytes_equal(_curr_entry.key, key)) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGzbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGzbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGzbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGzbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP212dispatchlens9validator3SumE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP212dispatchlens9validator3SumE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP212dispatchlens9validator3SumE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP212dispatchlens9validator4NodeE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP212dispatchlens9validator4NodeE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP212dispatchlens9validator8ExpectedE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP212dispatchlens9validator8ExpectedE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGzbE(self, key, value) {
  _M0MPB3Map15set__with__hashGzbE(self, key, value, _M0IP016_24default__implPB4Hash4hashGzE(key));
}
function _M0MPB3Map3setGsRP212dispatchlens9validator3SumE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP212dispatchlens9validator3SumE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP212dispatchlens9validator4NodeE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP212dispatchlens9validator4NodeE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP212dispatchlens9validator8ExpectedE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP212dispatchlens9validator8ExpectedE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGzbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGzbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGzbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP212dispatchlens9validator3SumE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP212dispatchlens9validator3SumE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRP212dispatchlens9validator4NodeE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP212dispatchlens9validator8ExpectedE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map2atGsRP212dispatchlens9validator4NodeE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      $panic();
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i <= _entry.psl) {
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      } else {
        $panic();
      }
    }
    continue;
  }
}
function _M0MPB3Map16get__or__defaultGsiE(self, key, default$$) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return default$$;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return default$$;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13get__or__initGsRP212dispatchlens9validator3SumE(self, key, default$$) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        break;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
  const new_value = default$$();
  _M0MPB3Map15set__with__hashGsRP212dispatchlens9validator3SumE(self, key, new_value, hash);
  return new_value;
}
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP212dispatchlens9validator8ExpectedE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGzbE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGzE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && $bytes_equal(_entry.key, key)) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP212dispatchlens9validator3SumE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPC15array10FixedArray12fill_2einnerGORPB5EntryGsiEE(self, value, start, end) {
  const array_length = self.length;
  if (array_length > 0) {
    if (start >= 0 && start < array_length) {
      let length;
      if (end === undefined) {
        length = array_length - start | 0;
      } else {
        const _Some = end;
        const _e = _Some;
        length = _e >= start && _e <= array_length ? _e - start | 0 : $panic();
      }
      self.fill(value, start, start + length);
      return;
    } else {
      $panic();
      return;
    }
  } else {
    return;
  }
}
function _M0MPB3Map5clearGsiE(self) {
  _M0MPC15array10FixedArray12fill_2einnerGORPB5EntryGsiEE(self.entries, undefined, 0, undefined);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
}
function _M0MPB3Map4iterGsiE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsiEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsiEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsiEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsiE(self) {
  return _M0MPB3Map4iterGsiE(self);
}
function _M0MPB3Map5iter2GsRP212dispatchlens9validator8ExpectedE(self) {
  return _M0MPB3Map4iterGsRPC14json4JsonE(self);
}
function _M0MPB3Map6valuesGsRP212dispatchlens9validator4NodeE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRP212dispatchlens9validator4NodeEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsiEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _value;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB5Iter24nextGsiE(self) {
  return _M0MPB4Iter4nextGUsiEE(self);
}
function _M0MPB5Iter24nextGsRP212dispatchlens9validator8ExpectedE(self) {
  return _M0MPB4Iter4nextGUsiEE(self);
}
function _M0MPB6Hasher8consume1(self, input) {
  const _p = (self.acc >>> 0) + ((Math.imul(input, 374761393) | 0) >>> 0) | 0;
  self.acc = Math.imul(_p << 11 | (_p >>> 21 | 0), -1640531535) | 0;
}
function _M0MPB6Hasher13combine__byte(self, value) {
  _M0MPB6Hasher8consume1(self, value);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC15bytes9BytesViewPB4Hash13hash__combine(self, hasher) {
  const _bind = self.buf;
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  let _tmp = _bind$2;
  while (true) {
    const data_start = _tmp;
    if ((_bind$3 - data_start | 0) >= 4) {
      const _x = _M0MPC15bytes5Bytes24unsafe__read__uint32__le(_bind, data_start);
      const _bind$4 = data_start + 4 | 0;
      _M0MPB6Hasher13combine__uint(hasher, _x);
      _tmp = _bind$4;
      continue;
    } else {
      if ((_bind$3 - data_start | 0) >= 1) {
        const _b0 = _bind[data_start];
        const _x_start = data_start + 1 | 0;
        _M0MPB6Hasher13combine__byte(hasher, _b0);
        if ((_bind$3 - _x_start | 0) >= 1) {
          const _b1 = _bind[_x_start];
          const _x_start$2 = _x_start + 1 | 0;
          _M0MPB6Hasher13combine__byte(hasher, _b1);
          if ((_bind$3 - _x_start$2 | 0) >= 1) {
            const _b2 = _bind[_x_start$2];
            _M0MPB6Hasher13combine__byte(hasher, _b2);
          }
        }
      }
      return;
    }
  }
}
function _M0MPC15array10FixedArray23unsafe__make__and__blitGyE(src, allocate_len, init, src_offset, dst_offset, blit_len) {
  const dst = $makebytes(allocate_len, init);
  _M0MPC15array10FixedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPC15array10FixedArray23make__and__blit_2einnerGyE(src, allocate_len, init, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPC15array10FixedArray23unsafe__make__and__blitGyE(src, allocate_len, init, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15bytes5Bytes24unsafe__read__uint32__le(bytes, index) {
  const _p = bytes[index];
  const _p$2 = bytes[index + 1 | 0];
  const _tmp = _p | _p$2 << 8;
  const _p$3 = bytes[index + 2 | 0];
  const _tmp$2 = _tmp | _p$3 << 16;
  const _p$4 = bytes[index + 3 | 0];
  return _tmp$2 | _p$4 << 24;
}
function _M0MPC15bytes5Bytes11from__array(arr) {
  const len = arr.end - arr.start | 0;
  if (len === 0) {
    return $bytes_literal$0;
  }
  const result = _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(arr.buf, len, arr.start, 0, len);
  return result;
}
function _M0MPC15bytes5Bytes4iter(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.length;
  return _M0MPB4Iter4IterGyE(() => {
    if (i.val < len) {
      const c = self[i.val];
      i.val = i.val + 1 | 0;
      return c;
    } else {
      return -1;
    }
  }, len);
}
function _M0IPC15bytes5BytesPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher7combineGRPC15bytes9BytesViewE(hasher, new _M0TPC15bytes9BytesView(self, 0, self.length));
}
function _M0MPC15array5Array3popGRPC16string10StringViewE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array3getGRP212dispatchlens9validator6SourceE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? self.buf[index] : undefined;
}
function _M0MPC15array5Array5clearGRP212dispatchlens9validator7PackageE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0FPC16buffer24buffer__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Buffer capacity overflow");
  }
  let _tmp = current > 8 ? current : 8;
  while (true) {
    const space = _tmp;
    if (space >= required) {
      return space;
    }
    const next = Math.imul(space, 2) | 0;
    if (next <= space) {
      return required;
    }
    _tmp = next;
    continue;
  }
}
function _M0MPC16buffer6Buffer4grow(self, required) {
  const new_capacity = _M0FPC16buffer24buffer__growth__capacity(self.data.length, self.len, required);
  const new_data = _M0MPC15array10FixedArray23make__and__blit_2einnerGyE(self.data, new_capacity, 0, self.len, 0, 0);
  self.data = new_data;
}
function _M0MPC16buffer6Buffer14Buffer_2einner(capacity) {
  if (capacity >= 0) {
    const data = $makebytes(capacity, 0);
    return new _M0TPC16buffer6Buffer(data, 0);
  } else {
    return $panic("capacity must be non-negative");
  }
}
function _M0MPC16buffer6Buffer11write__byte(self, value) {
  if (self.len >= self.data.length) {
    _M0MPC16buffer6Buffer4grow(self, self.len + 1 | 0);
  }
  self.data[self.len] = value;
  self.len = self.len + 1 | 0;
}
function _M0MPC16buffer6Buffer9to__bytes(self) {
  const _bind = self.data;
  const _bind$2 = self.len;
  const _bind$3 = _bind.length;
  const _bind$4 = 0 > _bind$3 ? _bind$3 : 0;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
  return _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(_bind, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4));
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRP212dispatchlens9validator6ReportE(value) {
  return _M0IP212dispatchlens9validator6ReportPC14json6ToJson8to__json(value);
}
function _M0IPC14bool4BoolPC14json6ToJson8to__json(self) {
  return self ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__;
}
function _M0IPC13int3IntPC14json6ToJson8to__json(self) {
  const _p = self + 0;
  const _p$2 = undefined;
  return new _M0DTPC14json4Json6Number(_p, _p$2);
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator7PackageE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP212dispatchlens9validator7PackagePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator6SourceE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP212dispatchlens9validator6SourcePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator5IssueE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP212dispatchlens9validator5IssuePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator5TotalE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP212dispatchlens9validator5TotalPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator5EntryE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP212dispatchlens9validator5EntryPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPB3MapPC14json6ToJson8to__jsonGsiE(self) {
  const _bind = [];
  const object = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), self.size);
  const _it = _M0MPB3Map5iter2GsiE(self);
  while (true) {
    const _bind$2 = _M0MPB5Iter24nextGsiE(_it);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      const _k = _x._0;
      const _v = _x._1;
      _M0MPB3Map3setGsRPC14json4JsonE(object, _k, _M0IPC13int3IntPC14json6ToJson8to__json(_v));
      continue;
    }
  }
  return new _M0DTPC14json4Json6Object(object);
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        const _bind$2 = run_start;
        const _bind$3 = str.length;
        const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
        const _bind$5 = _M0MPC16string6String26unsafe__exact__end__offset(str, 0, _bind$4, _bind$3, i);
        _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$5));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = run_start;
  const _bind$3 = str.length;
  const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
  _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$3));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC16string10StringViewE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsiEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC16string10StringViewE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0FPC28encoding4utf821decode__lossy_2einner(bytes, ignore_bom) {
  return _M0FPC28encoding4utf823decode__utf8__lossy__js(bytes.buf, bytes.start, bytes.end - bytes.start | 0, !ignore_bom);
}
function _M0IP210ShiChengxu11MoonEdifact11CheckStatusPB2Eq5equal(_x_175, _x_176) {
  switch (_x_175) {
    case 0: {
      if (_x_176 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_176 === 1) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_176 === 2) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0FP210ShiChengxu11MoonEdifact11ascii__text(input, start, end) {
  const text = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = i >>> 0 < input.length ? input[i] : $oob();
      _M0IPB13StringBuilderPB6Logger11write__char(text, _p);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return text.val;
}
function _M0FP210ShiChengxu11MoonEdifact10diagnostic(code, layer, start, end, hint, segment_index) {
  return new _M0TP210ShiChengxu11MoonEdifact10Diagnostic(code, layer, new _M0TP210ShiChengxu11MoonEdifact10SourceSpan(start, end), segment_index, "error", hint, undefined);
}
function _M0FP210ShiChengxu11MoonEdifact14detect__syntax(input) {
  const explicit_una = input.length >= 3 && ((0 >>> 0 < input.length ? input[0] : $oob()) === 85 && ((1 >>> 0 < input.length ? input[1] : $oob()) === 78 && (2 >>> 0 < input.length ? input[2] : $oob()) === 65));
  if (explicit_una && input.length < 9) {
    return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_UNA_TRUNCATED", 0, 0, input.length, "UNA requires exactly six service characters.", undefined));
  }
  const component = explicit_una ? (3 >>> 0 < input.length ? input[3] : $oob()) : 58;
  const element = explicit_una ? (4 >>> 0 < input.length ? input[4] : $oob()) : 43;
  const decimal = explicit_una ? (5 >>> 0 < input.length ? input[5] : $oob()) : 46;
  const release = explicit_una ? (6 >>> 0 < input.length ? input[6] : $oob()) : 63;
  const reserved = explicit_una ? (7 >>> 0 < input.length ? input[7] : $oob()) : 32;
  const terminator = explicit_una ? (8 >>> 0 < input.length ? input[8] : $oob()) : 39;
  let services_buf = new Uint8Array([component, element, decimal, release, terminator]);
  let services_len = 5;
  let positions_buf = [3, 4, 5, 6, 8];
  let positions_len = 5;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < services_len) {
      if (i < 0 || i >= services_len) {
        $panic();
      }
      const b = services_buf[i];
      if (b < 33 || (b > 126 || (b >= 48 && b <= 57 || (b >= 65 && b <= 90 || b >= 97 && b <= 122)))) {
        if (i < 0 || i >= positions_len) {
          $panic();
        }
        const _tmp$2 = positions_buf[i];
        if (i < 0 || i >= positions_len) {
          $panic();
        }
        return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_SERVICE_INVALID", 0, _tmp$2, positions_buf[i] + 1 | 0, "Service characters must be distinct printable ASCII punctuation.", undefined));
      }
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < i) {
          if (j < 0 || j >= services_len) {
            $panic();
          }
          if (services_buf[j] === b) {
            if (i < 0 || i >= positions_len) {
              $panic();
            }
            const _tmp$3 = positions_buf[i];
            if (i < 0 || i >= positions_len) {
              $panic();
            }
            return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_SERVICE_DUPLICATE", 0, _tmp$3, positions_buf[i] + 1 | 0, "Service characters must be distinct.", undefined));
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (decimal !== 46 && decimal !== 44) {
    return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_DECIMAL_INVALID", 0, 5, 6, "The decimal mark must be dot or comma.", undefined));
  }
  let body_start = explicit_una ? 9 : 0;
  while (true) {
    let _tmp$2;
    if (body_start < input.length) {
      let _tmp$3;
      const _tmp$4 = body_start;
      if ((_tmp$4 >>> 0 < input.length ? input[_tmp$4] : $oob()) === 13) {
        _tmp$3 = true;
      } else {
        const _tmp$5 = body_start;
        _tmp$3 = (_tmp$5 >>> 0 < input.length ? input[_tmp$5] : $oob()) === 10;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      body_start = body_start + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2;
  if ((input.length - body_start | 0) >= 3) {
    let _tmp$3;
    const _tmp$4 = body_start;
    if ((_tmp$4 >>> 0 < input.length ? input[_tmp$4] : $oob()) === 85) {
      let _tmp$5;
      const _tmp$6 = body_start + 1 | 0;
      if ((_tmp$6 >>> 0 < input.length ? input[_tmp$6] : $oob()) === 73) {
        let _tmp$7;
        const _tmp$8 = body_start + 2 | 0;
        if ((_tmp$8 >>> 0 < input.length ? input[_tmp$8] : $oob()) === 66) {
          _tmp$7 = true;
        } else {
          let _tmp$9;
          const _tmp$10 = body_start + 2 | 0;
          if ((_tmp$10 >>> 0 < input.length ? input[_tmp$10] : $oob()) === 72) {
            _tmp$9 = true;
          } else {
            let _tmp$11;
            const _tmp$12 = body_start + 2 | 0;
            if ((_tmp$12 >>> 0 < input.length ? input[_tmp$12] : $oob()) === 84) {
              _tmp$11 = true;
            } else {
              const _tmp$13 = body_start + 2 | 0;
              _tmp$11 = (_tmp$13 >>> 0 < input.length ? input[_tmp$13] : $oob()) === 90;
            }
            _tmp$9 = _tmp$11;
          }
          _tmp$7 = _tmp$9;
        }
        _tmp$5 = _tmp$7;
      } else {
        _tmp$5 = false;
      }
      _tmp$3 = _tmp$5;
    } else {
      _tmp$3 = false;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_INTERACTIVE_UNSUPPORTED", 0, body_start, body_start + 3 | 0, "Interactive EDIFACT syntax is not supported in 0.1.0.", undefined));
  }
  let _tmp$3;
  if ((input.length - body_start | 0) < 4) {
    _tmp$3 = true;
  } else {
    let _tmp$4;
    const _tmp$5 = body_start;
    if ((_tmp$5 >>> 0 < input.length ? input[_tmp$5] : $oob()) !== 85) {
      _tmp$4 = true;
    } else {
      let _tmp$6;
      const _tmp$7 = body_start + 1 | 0;
      if ((_tmp$7 >>> 0 < input.length ? input[_tmp$7] : $oob()) !== 78) {
        _tmp$6 = true;
      } else {
        let _tmp$8;
        const _tmp$9 = body_start + 2 | 0;
        if ((_tmp$9 >>> 0 < input.length ? input[_tmp$9] : $oob()) !== 66) {
          _tmp$8 = true;
        } else {
          const _tmp$10 = body_start + 3 | 0;
          _tmp$8 = (_tmp$10 >>> 0 < input.length ? input[_tmp$10] : $oob()) !== element;
        }
        _tmp$6 = _tmp$8;
      }
      _tmp$4 = _tmp$6;
    }
    _tmp$3 = _tmp$4;
  }
  if (_tmp$3) {
    const _tmp$4 = body_start;
    const _tmp$5 = body_start;
    const _p = input.length - body_start | 0;
    return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_UNB_MISSING", 0, _tmp$4, _tmp$5 + (_p < 4 ? _p : 4) | 0, "Expected UNB as the first segment.", undefined));
  }
  const start = body_start + 4 | 0;
  let _tmp$4;
  if ((input.length - start | 0) < 7) {
    _tmp$4 = true;
  } else {
    let _tmp$5;
    const _tmp$6 = start + 4 | 0;
    if ((_tmp$6 >>> 0 < input.length ? input[_tmp$6] : $oob()) !== component) {
      _tmp$5 = true;
    } else {
      let _tmp$7;
      const _tmp$8 = start + 6 | 0;
      if ((_tmp$8 >>> 0 < input.length ? input[_tmp$8] : $oob()) !== element) {
        const _tmp$9 = start + 6 | 0;
        _tmp$7 = (_tmp$9 >>> 0 < input.length ? input[_tmp$9] : $oob()) !== terminator;
      } else {
        _tmp$7 = false;
      }
      _tmp$5 = _tmp$7;
    }
    _tmp$4 = _tmp$5;
  }
  if (_tmp$4) {
    const _p = input.length - start | 0;
    return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_SYNTAX_DECLARATION", 0, start, start + (_p < 7 ? _p : 7) | 0, "Expected a four-letter syntax identifier and one syntax version digit.", undefined));
  }
  const name = _M0FP210ShiChengxu11MoonEdifact11ascii__text(input, start, start + 4 | 0);
  let _tmp$5;
  const _p = "UNOA";
  if (!(name === _p)) {
    const _p$2 = "UNOB";
    _tmp$5 = !(name === _p$2);
  } else {
    _tmp$5 = false;
  }
  if (_tmp$5) {
    return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_CHARSET_UNSUPPORTED", 0, start, start + 4 | 0, "Only UNOA and the printable ASCII subset of UNOB are supported.", undefined));
  }
  const _tmp$6 = start + 5 | 0;
  if ((_tmp$6 >>> 0 < input.length ? input[_tmp$6] : $oob()) !== 51) {
    return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_VERSION_UNSUPPORTED", 0, start + 5 | 0, start + 6 | 0, "Only syntax version 3 is supported.", undefined));
  }
  if (reserved !== 32) {
    return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_UNA_RESERVED", 0, 7, 8, "Syntax 3 requires a space at UNA position 5.", undefined));
  }
  return new _M0DTPB6ResultGRP210ShiChengxu11MoonEdifact13SyntaxProfileRP210ShiChengxu11MoonEdifact10DiagnosticE2Ok(new _M0TP210ShiChengxu11MoonEdifact13SyntaxProfile(component, element, decimal, release, reserved, terminator, name, 3, explicit_una, body_start));
}
function _M0FP210ShiChengxu11MoonEdifact20value__byte__allowed(b, p) {
  if (b < 32 || b > 126) {
    return false;
  }
  if (p.charset === "UNOB") {
    return true;
  }
  return b >= 65 && b <= 90 || (b >= 48 && b <= 57 || (b === 32 || (b === 46 || (b === 44 || (b === 45 || (b === 40 || (b === 41 || (b === 47 || (b === 61 || (b === p.component || (b === p.element || (b === p.decimal || (b === p.release || b === p.terminator)))))))))))));
}
function _M0FP210ShiChengxu11MoonEdifact14released__byte(b, p) {
  return b === p.component || (b === p.element || (b === p.decimal || (b === p.release || b === p.terminator)));
}
function _M0FP210ShiChengxu11MoonEdifact13scan__segment(input, start, p, limits, index) {
  const len = input.length;
  if ((len - start | 0) < 4) {
    return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_SEGMENT_UNTERMINATED", 0, start, len, "A segment requires a tag and terminator.", index));
  }
  let _tmp = 0;
  while (true) {
    const offset = _tmp;
    if (offset < 3) {
      const _tmp$2 = start + offset | 0;
      const b = _tmp$2 >>> 0 < input.length ? input[_tmp$2] : $oob();
      if (b < 65 || b > 90) {
        return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_TAG_INVALID", 0, start, start + 3 | 0, "Segment tags must have exactly three uppercase letters.", index));
      }
      _tmp = offset + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2;
  const _tmp$3 = start + 3 | 0;
  if ((_tmp$3 >>> 0 < input.length ? input[_tmp$3] : $oob()) !== p.element) {
    const _tmp$4 = start + 3 | 0;
    _tmp$2 = (_tmp$4 >>> 0 < input.length ? input[_tmp$4] : $oob()) !== p.terminator;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_TAG_INVALID", 0, start, start + 4 | 0, "Expected a data separator or terminator after the tag.", index));
  }
  if (limits.max_segment_bytes < 4) {
    return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_SEGMENT_BYTES", 2, start, start + 4 | 0, "Segment exceeds the configured byte budget.", index));
  }
  const tag = _M0FP210ShiChengxu11MoonEdifact11ascii__text(input, start, start + 3 | 0);
  const elements = new _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact7ElementE([], 0);
  let pos = start + 3 | 0;
  const _tmp$4 = pos;
  if ((_tmp$4 >>> 0 < input.length ? input[_tmp$4] : $oob()) === p.terminator) {
    return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE2Ok({ _0: new _M0TP210ShiChengxu11MoonEdifact7Segment(tag, index, elements, new _M0TP210ShiChengxu11MoonEdifact10SourceSpan(start, pos + 1 | 0)), _1: pos + 1 | 0 });
  }
  pos = pos + 1 | 0;
  while (true) {
    if (pos <= len) {
      if (elements.len >= limits.max_elements) {
        return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_ELEMENTS", 2, pos, pos, "Data element count exceeds the configured budget.", index));
      }
      const element_start = pos;
      const components = new _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact9ComponentE([], 0);
      let component_start = pos;
      let value = _M0MPC16buffer6Buffer14Buffer_2einner(0);
      while (true) {
        if (pos >= len) {
          return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_SEGMENT_UNTERMINATED", 0, start, len, "Segment terminator is missing.", index));
        }
        if ((pos - start | 0) >= limits.max_segment_bytes) {
          return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_SEGMENT_BYTES", 2, start, pos + 1 | 0, "Segment exceeds the configured byte budget.", index));
        }
        const _tmp$5 = pos;
        const b = _tmp$5 >>> 0 < input.length ? input[_tmp$5] : $oob();
        if (b === p.release) {
          if ((len - pos | 0) < 2) {
            return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_RELEASE_TRUNCATED", 0, pos, pos + 1 | 0, "Release character has no following byte.", index));
          }
          if (((pos + 1 | 0) - start | 0) >= limits.max_segment_bytes) {
            return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_SEGMENT_BYTES", 2, start, pos + 2 | 0, "Segment exceeds the configured byte budget.", index));
          }
          const _tmp$6 = pos + 1 | 0;
          if (!_M0FP210ShiChengxu11MoonEdifact14released__byte(_tmp$6 >>> 0 < input.length ? input[_tmp$6] : $oob(), p)) {
            return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_RELEASE_INVALID", 0, pos, pos + 2 | 0, "Release must precede a service character.", index));
          }
          const _tmp$7 = value;
          const _tmp$8 = pos + 1 | 0;
          _M0MPC16buffer6Buffer11write__byte(_tmp$7, _tmp$8 >>> 0 < input.length ? input[_tmp$8] : $oob());
          pos = pos + 2 | 0;
          continue;
        }
        if (b === p.component || (b === p.element || b === p.terminator)) {
          if (components.len >= limits.max_components) {
            return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_COMPONENTS", 2, component_start, pos, "Component count exceeds the configured budget.", index));
          }
          _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(components, new _M0TP210ShiChengxu11MoonEdifact9Component(_M0MPC16buffer6Buffer9to__bytes(value), new _M0TP210ShiChengxu11MoonEdifact10SourceSpan(component_start, pos)));
          if (b === p.component) {
            pos = pos + 1 | 0;
            if (components.len >= limits.max_components) {
              return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_COMPONENTS", 2, pos, pos, "Component count exceeds the configured budget.", index));
            }
            component_start = pos;
            value = _M0MPC16buffer6Buffer14Buffer_2einner(0);
            continue;
          }
          _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(elements, new _M0TP210ShiChengxu11MoonEdifact7Element(components, new _M0TP210ShiChengxu11MoonEdifact10SourceSpan(element_start, pos)));
          pos = pos + 1 | 0;
          if (b === p.terminator) {
            return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE2Ok({ _0: new _M0TP210ShiChengxu11MoonEdifact7Segment(tag, index, elements, new _M0TP210ShiChengxu11MoonEdifact10SourceSpan(start, pos)), _1: pos });
          }
          break;
        }
        if (!_M0FP210ShiChengxu11MoonEdifact20value__byte__allowed(b, p)) {
          return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_CHARACTER_INVALID", 0, pos, pos + 1 | 0, "Byte is outside the supported character set.", index));
        }
        _M0MPC16buffer6Buffer11write__byte(value, b);
        pos = pos + 1 | 0;
        continue;
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGURP210ShiChengxu11MoonEdifact7SegmentiERP210ShiChengxu11MoonEdifact10DiagnosticE3Err(_M0FP210ShiChengxu11MoonEdifact10diagnostic("S_SEGMENT_UNTERMINATED", 0, start, len, "Segment terminator is missing.", index));
}
function _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink3add(self, error) {
  if (self.exhausted) {
    return undefined;
  }
  if (self.items.len < self.limit) {
    _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(self.items, error);
    return;
  } else {
    const _bind = self.items;
    const _bind$2 = self.limit - 1 | 0;
    const _bind$3 = _M0FP210ShiChengxu11MoonEdifact10diagnostic("R_DIAGNOSTICS", 2, error.span.start, error.span.end, "Diagnostic budget exhausted; validation stopped.", error.segment_index);
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    _bind.buf[_bind$2] = _bind$3;
    self.exhausted = true;
    return;
  }
}
function _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(self, code, segment, span, hint) {
  _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink3add(self, _M0FP210ShiChengxu11MoonEdifact10diagnostic(code, 1, span.start, span.end, hint, segment.index));
}
function _M0FP210ShiChengxu11MoonEdifact11field__span(s, element) {
  if (element < s.elements.len) {
    const _bind = s.elements;
    if (element < 0 || element >= _bind.len) {
      $panic();
    }
    return _bind.buf[element].span;
  } else {
    return new _M0TP210ShiChengxu11MoonEdifact10SourceSpan(s.span.end - 1 | 0, s.span.end - 1 | 0);
  }
}
function _M0FP210ShiChengxu11MoonEdifact20mandatory__component(s, element, component, sink) {
  let _tmp;
  if (element < s.elements.len) {
    const _bind = s.elements;
    if (element < 0 || element >= _bind.len) {
      $panic();
    }
    _tmp = component < _bind.buf[element].components.len;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = s.elements;
    if (element < 0 || element >= _bind.len) {
      $panic();
    }
    const _bind$2 = _bind.buf[element].components;
    if (component < 0 || component >= _bind$2.len) {
      $panic();
    }
    const c = _bind$2.buf[component];
    const _p = c.value;
    if (!(_p.length === 0)) {
      return c.value;
    }
  }
  _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_FIELD_REQUIRED", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, element), "A mandatory service field is missing or empty.");
  return undefined;
}
function _M0FP210ShiChengxu11MoonEdifact17mandatory__simple(s, element, sink) {
  const value = _M0FP210ShiChengxu11MoonEdifact20mandatory__component(s, element, 0, sink);
  let _tmp;
  if (element < s.elements.len) {
    const _bind = s.elements;
    if (element < 0 || element >= _bind.len) {
      $panic();
    }
    _tmp = _bind.buf[element].components.len !== 1;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_SERVICE_STRUCTURE", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, element), "This service field must be a simple data element.");
    return undefined;
  }
  return value;
}
function _M0FP210ShiChengxu11MoonEdifact16reference__value(s, element, sink) {
  const value = _M0FP210ShiChengxu11MoonEdifact17mandatory__simple(s, element, sink);
  if (value === undefined) {
  } else {
    const _Some = value;
    const _bytes = _Some;
    if (_bytes.length > 14) {
      _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_REFERENCE_INVALID", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, element), "Syntax 3 references must contain 1 to 14 characters.");
      return undefined;
    }
  }
  return value;
}
function _M0FP210ShiChengxu11MoonEdifact14control__count(s, sink) {
  const value = _M0FP210ShiChengxu11MoonEdifact17mandatory__simple(s, 0, sink);
  if (value === undefined) {
    return undefined;
  } else {
    const _Some = value;
    const _bytes = _Some;
    if (_bytes.length > 6) {
      _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_COUNT_INVALID", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, 0), "Syntax 3 counts require 1 to 6 decimal digits.");
      return undefined;
    }
    let count = 0;
    const _it = _M0MPC15bytes5Bytes4iter(_bytes);
    while (true) {
      const _bind = _M0MPB4Iter4nextGyE(_it);
      if (_bind === -1) {
        break;
      } else {
        const _Some$2 = _bind;
        const _b = _Some$2;
        if (_b < 48 || _b > 57) {
          _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_COUNT_INVALID", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, 0), "Service count must contain decimal digits only.");
          return undefined;
        }
        count = (Math.imul(count, 10) | 0) + (_b - 48 | 0) | 0;
        continue;
      }
    }
    return count;
  }
}
function _M0FP210ShiChengxu11MoonEdifact10check__unb(s, sink) {
  let _bind_buf = [_M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS2337, _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS2338, _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS2339, _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS2340];
  let _bind_len = 4;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _e = _foreach_element._0;
      const _c = _foreach_element._1;
      _M0FP210ShiChengxu11MoonEdifact20mandatory__component(s, _e, _c, sink);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210ShiChengxu11MoonEdifact16reference__value(s, 4, sink);
}
function _M0FP210ShiChengxu11MoonEdifact10check__unh(s, sink) {
  const reference = _M0FP210ShiChengxu11MoonEdifact16reference__value(s, 0, sink);
  let _tmp = 0;
  while (true) {
    const c = _tmp;
    if (c < 4) {
      _M0FP210ShiChengxu11MoonEdifact20mandatory__component(s, 1, c, sink);
      _tmp = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return reference;
}
function _M0FP210ShiChengxu11MoonEdifact14check__trailer(s, sink) {
  if (s.elements.len !== 2) {
    _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_SERVICE_STRUCTURE", s, s.span, "A trailer must contain exactly a count and reference.");
  }
  return { _0: _M0FP210ShiChengxu11MoonEdifact14control__count(s, sink), _1: _M0FP210ShiChengxu11MoonEdifact16reference__value(s, 1, sink) };
}
function _M0FP210ShiChengxu11MoonEdifact26validate__envelope_2einner(document, max_diagnostics) {
  if (max_diagnostics <= 0) {
    return new _M0TP210ShiChengxu11MoonEdifact14EnvelopeResult(undefined, new _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact10DiagnosticE([_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_LIMITS_INVALID", 2, 0, 0, "Diagnostic limit must be positive.", undefined)], 1), 1);
  }
  const sink = new _M0TP210ShiChengxu11MoonEdifact14DiagnosticSink(new _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact10DiagnosticE([], 0), max_diagnostics, false);
  const segments = document.segments;
  let _tmp;
  if (segments.len === 0) {
    _tmp = true;
  } else {
    if (0 >= segments.len) {
      $panic();
    }
    const _p = segments.buf[0].tag;
    const _p$2 = "UNB";
    _tmp = !(_p === _p$2);
  }
  if (_tmp) {
    _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink3add(sink, _M0FP210ShiChengxu11MoonEdifact10diagnostic("E_UNB_MISSING", 1, document.span.start, document.span.start, "Interchange header UNB is missing.", undefined));
    return new _M0TP210ShiChengxu11MoonEdifact14EnvelopeResult(undefined, sink.items, 1);
  }
  if (0 >= segments.len) {
    $panic();
  }
  const interchange_reference = _M0FP210ShiChengxu11MoonEdifact10check__unb(segments.buf[0], sink);
  const messages = new _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact7MessageE([], 0);
  const _bind = [];
  const seen = _M0MPB3Map3MapGzbE(new _M0TPB9ArrayViewGUzbEE(_bind, 0, 0), undefined);
  let active = undefined;
  let active_reference = undefined;
  let message_headers = 0;
  let closed = false;
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < segments.len) {
      _L: {
        if (sink.exhausted) {
          break;
        }
        if (i < 0 || i >= segments.len) {
          $panic();
        }
        const s = segments.buf[i];
        if (closed) {
          _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_TRAILING_SEGMENT", s, s.span, "Only one interchange is supported; segments after UNZ are rejected.");
          break _L;
        }
        _L$2: {
          _L$3: {
            _L$4: {
              _L$5: {
                const _bind$2 = s.tag;
                switch (_bind$2) {
                  case "UNH": {
                    const _bind$3 = active;
                    if (_bind$3 === undefined) {
                    } else {
                      _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_UNT_MISSING", s, s.span, "A message header occurred before the previous message trailer.");
                    }
                    active = i;
                    message_headers = message_headers + 1 | 0;
                    active_reference = _M0FP210ShiChengxu11MoonEdifact10check__unh(s, sink);
                    const _bind$4 = active_reference;
                    if (_bind$4 === undefined) {
                    } else {
                      const _Some = _bind$4;
                      const _reference = _Some;
                      if (_M0MPB3Map8containsGzbE(seen, _reference)) {
                        _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_MESSAGE_REFERENCE_DUPLICATE", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, 0), "Message references must be unique within the interchange.");
                      }
                      _M0MPB3Map3setGzbE(seen, _reference, true);
                    }
                    break;
                  }
                  case "UNT": {
                    const _bind$5 = _M0FP210ShiChengxu11MoonEdifact14check__trailer(s, sink);
                    const _count = _bind$5._0;
                    const _reference = _bind$5._1;
                    const _bind$6 = active;
                    if (_bind$6 === undefined) {
                      _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_UNH_MISSING", s, s.span, "Message trailer has no matching UNH.");
                    } else {
                      const _Some = _bind$6;
                      const _first = _Some;
                      if (_count === undefined) {
                      } else {
                        const _Some$2 = _count;
                        const _n = _Some$2;
                        if (_n !== ((i - _first | 0) + 1 | 0)) {
                          _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_MESSAGE_COUNT", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, 0), "UNT count must include UNH, business segments and UNT.");
                        }
                      }
                      if (_reference === undefined) {
                      } else {
                        const _Some$2 = _reference;
                        const _r = _Some$2;
                        const _bind$7 = active_reference;
                        if (_bind$7 === undefined) {
                        } else {
                          const _Some$3 = _bind$7;
                          const _h = _Some$3;
                          if (!$bytes_equal(_r, _h)) {
                            _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_MESSAGE_REFERENCE", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, 1), "UNT reference does not match UNH.");
                          }
                        }
                      }
                      const _tmp$3 = _M0MPC16option6Option10unwrap__orGzE(active_reference, $bytes_literal$0);
                      const _tmp$4 = _first + 1 | 0;
                      const _tmp$5 = i + 1 | 0;
                      if (_first < 0 || _first >= segments.len) {
                        $panic();
                      }
                      _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(messages, new _M0TP210ShiChengxu11MoonEdifact7Message(_tmp$3, _tmp$4, _tmp$5, new _M0TP210ShiChengxu11MoonEdifact10SourceSpan(segments.buf[_first].span.start, s.span.end)));
                      active = undefined;
                      active_reference = undefined;
                    }
                    break;
                  }
                  case "UNZ": {
                    const _bind$7 = active;
                    if (_bind$7 === undefined) {
                    } else {
                      _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_UNT_MISSING", s, s.span, "UNZ occurred before the message trailer.");
                      active = undefined;
                    }
                    const _bind$8 = _M0FP210ShiChengxu11MoonEdifact14check__trailer(s, sink);
                    const _count$2 = _bind$8._0;
                    const _reference$2 = _bind$8._1;
                    if (_count$2 === undefined) {
                    } else {
                      const _Some = _count$2;
                      const _n = _Some;
                      if (_n !== message_headers) {
                        _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_INTERCHANGE_COUNT", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, 0), "UNZ count must equal the number of direct message headers.");
                      }
                    }
                    if (_reference$2 === undefined) {
                    } else {
                      const _Some = _reference$2;
                      const _r = _Some;
                      if (interchange_reference === undefined) {
                      } else {
                        const _Some$2 = interchange_reference;
                        const _h = _Some$2;
                        if (!$bytes_equal(_r, _h)) {
                          _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_INTERCHANGE_REFERENCE", s, _M0FP210ShiChengxu11MoonEdifact11field__span(s, 1), "UNZ reference does not match UNB.");
                        }
                      }
                    }
                    closed = true;
                    break;
                  }
                  case "UNB": {
                    _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_UNB_NESTED", s, s.span, "Nested or repeated UNB is unsupported.");
                    break;
                  }
                  case "UNA": {
                    _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_UNA_POSITION", s, s.span, "UNA is only allowed before UNB.");
                    break;
                  }
                  case "UNG": {
                    break _L$5;
                  }
                  case "UNE": {
                    break _L$5;
                  }
                  case "UIB": {
                    break _L$3;
                  }
                  case "UIH": {
                    break _L$3;
                  }
                  case "UIT": {
                    break _L$3;
                  }
                  case "UIZ": {
                    break _L$3;
                  }
                  default: {
                    const _bind$9 = active;
                    if (_bind$9 === undefined) {
                      _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_SEGMENT_OUTSIDE_MESSAGE", s, s.span, "Business segments must occur inside UNH/UNT.");
                    }
                  }
                }
                break _L$4;
              }
              _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_GROUP_UNSUPPORTED", s, s.span, "Functional groups are not supported in 0.1.0.");
            }
            break _L$2;
          }
          _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_INTERACTIVE_UNSUPPORTED", s, s.span, "Interactive envelopes are not supported in 0.1.0.");
        }
        break _L;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!sink.exhausted) {
    const _bind$2 = active;
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const _first = _Some;
      if (_first < 0 || _first >= segments.len) {
        $panic();
      }
      _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink7problem(sink, "E_UNT_MISSING", segments.buf[_first], new _M0TP210ShiChengxu11MoonEdifact10SourceSpan(document.span.end, document.span.end), "The message trailer UNT is missing.");
    }
    if (!closed) {
      _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink3add(sink, _M0FP210ShiChengxu11MoonEdifact10diagnostic("E_UNZ_MISSING", 1, document.span.end, document.span.end, "The interchange trailer UNZ is missing.", undefined));
    }
    if (message_headers === 0) {
      _M0MP210ShiChengxu11MoonEdifact14DiagnosticSink3add(sink, _M0FP210ShiChengxu11MoonEdifact10diagnostic("E_MESSAGE_MISSING", 1, document.span.start, document.span.end, "At least one direct message is required.", undefined));
    }
  }
  const _tmp$3 = new _M0TP210ShiChengxu11MoonEdifact11Interchange(messages, document.span);
  const _tmp$4 = sink.items;
  let _tmp$5;
  const _p = sink.items;
  if (_p.len === 0) {
    _tmp$5 = 0;
  } else {
    _tmp$5 = 1;
  }
  return new _M0TP210ShiChengxu11MoonEdifact14EnvelopeResult(_tmp$3, _tmp$4, _tmp$5);
}
function _M0FP210ShiChengxu11MoonEdifact14parse__failure(error) {
  return new _M0TP210ShiChengxu11MoonEdifact11ParseResult(undefined, undefined, new _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact10DiagnosticE([error], 1), 1, 2, 2);
}
function _M0FP210ShiChengxu11MoonEdifact13parse_2einner(input, limits) {
  if (limits.max_input_bytes <= 0 || (limits.max_segments <= 0 || (limits.max_segment_bytes <= 0 || (limits.max_elements <= 0 || (limits.max_components <= 0 || limits.max_diagnostics <= 0))))) {
    return _M0FP210ShiChengxu11MoonEdifact14parse__failure(_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_LIMITS_INVALID", 2, 0, 0, "All resource limits must be positive.", undefined));
  }
  if (input.length > limits.max_input_bytes) {
    return _M0FP210ShiChengxu11MoonEdifact14parse__failure(_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_INPUT_BYTES", 2, 0, input.length, "Input exceeds the configured byte budget.", undefined));
  }
  const _bind = _M0FP210ShiChengxu11MoonEdifact14detect__syntax(input);
  let profile;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    profile = _Ok._0;
  } else {
    const _Err = _bind;
    const _error = _Err._0;
    return _M0FP210ShiChengxu11MoonEdifact14parse__failure(_error);
  }
  const segments = new _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact7SegmentE([], 0);
  let pos = profile.body_start;
  while (true) {
    if (pos < input.length) {
      let _tmp;
      const _tmp$2 = pos;
      if ((_tmp$2 >>> 0 < input.length ? input[_tmp$2] : $oob()) === 13) {
        _tmp = true;
      } else {
        const _tmp$3 = pos;
        _tmp = (_tmp$3 >>> 0 < input.length ? input[_tmp$3] : $oob()) === 10;
      }
      if (_tmp) {
        pos = pos + 1 | 0;
        continue;
      }
      if (segments.len >= limits.max_segments) {
        const _tmp$3 = pos;
        const _tmp$4 = pos;
        const _p = input.length - pos | 0;
        return _M0FP210ShiChengxu11MoonEdifact14parse__failure(_M0FP210ShiChengxu11MoonEdifact10diagnostic("R_SEGMENTS", 2, _tmp$3, _tmp$4 + (_p < 3 ? _p : 3) | 0, "Segment count exceeds the configured budget.", segments.len + 1 | 0));
      }
      const _bind$2 = _M0FP210ShiChengxu11MoonEdifact13scan__segment(input, pos, profile, limits, segments.len + 1 | 0);
      if (_bind$2.$tag === 0) {
        const _Err = _bind$2;
        const _error = _Err._0;
        return _M0FP210ShiChengxu11MoonEdifact14parse__failure(_error);
      } else {
        const _Ok = _bind$2;
        const _x = _Ok._0;
        const _segment = _x._0;
        const _next = _x._1;
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(segments, _segment);
        pos = _next;
      }
      continue;
    } else {
      break;
    }
  }
  let end;
  if (segments.len === 0) {
    end = profile.body_start;
  } else {
    const _bind$2 = segments.len - 1 | 0;
    if (_bind$2 < 0 || _bind$2 >= segments.len) {
      $panic();
    }
    end = segments.buf[_bind$2].span.end;
  }
  const document = new _M0TP210ShiChengxu11MoonEdifact8Document(profile, segments, new _M0TP210ShiChengxu11MoonEdifact10SourceSpan(profile.body_start, end));
  const envelope = _M0FP210ShiChengxu11MoonEdifact26validate__envelope_2einner(document, limits.max_diagnostics);
  return new _M0TP210ShiChengxu11MoonEdifact11ParseResult(document, envelope.interchange, envelope.diagnostics, 0, envelope.status, 2);
}
function _M0IP212dispatchlens9validator7PackagePC14json6ToJson8to__json(_x_217) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_217.id;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "id", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_217.parent;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "parent", new _M0DTPC14json4Json6String(_p$2));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "depth", _M0IPC13int3IntPC14json6ToJson8to__json(_x_217.depth));
  const _p$3 = _x_217.count;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "count", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = _x_217.package_type;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "package_type", new _M0DTPC14json4Json6String(_p$4));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cps", _M0IP212dispatchlens9validator6SourcePC14json6ToJson8to__json(_x_217.cps));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "pac", _M0IP212dispatchlens9validator6SourcePC14json6ToJson8to__json(_x_217.pac));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP212dispatchlens9validator6SourcePC14json6ToJson8to__json(_x_213) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _bind$2 = _x_213.segment;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "segment", _M0IPC13int3IntPC14json6ToJson8to__json(_$36$inner));
  }
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "start", _M0IPC13int3IntPC14json6ToJson8to__json(_x_213.start));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "end", _M0IPC13int3IntPC14json6ToJson8to__json(_x_213.end));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP212dispatchlens9validator5IssuePC14json6ToJson8to__json(_x_208) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_208.layer;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "layer", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_208.kind;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "kind", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_208.code;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "code", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = _x_208.zh;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "zh", new _M0DTPC14json4Json6String(_p$4));
  const _p$5 = _x_208.en;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "en", new _M0DTPC14json4Json6String(_p$5));
  const _bind$2 = _x_208.source;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "source", _M0IP212dispatchlens9validator6SourcePC14json6ToJson8to__json(_$36$inner));
  }
  const _bind$3 = _x_208.row;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "row", _M0IPC13int3IntPC14json6ToJson8to__json(_$36$inner));
  }
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP212dispatchlens9validator5TotalPC14json6ToJson8to__json(_x_202) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_202.key;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "key", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_202.actual;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "actual", new _M0DTPC14json4Json6String(_p$2));
  const _bind$2 = _x_202.expected;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "expected", new _M0DTPC14json4Json6String(_$36$inner));
  }
  const _bind$3 = _x_202.delta;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "delta", new _M0DTPC14json4Json6String(_$36$inner));
  }
  const _bind$4 = _x_202.csv_row;
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "csv_row", _M0IPC13int3IntPC14json6ToJson8to__json(_$36$inner));
  }
  const _p$3 = _x_202.outcome;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "outcome", new _M0DTPC14json4Json6String(_p$3));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "rows", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator6SourceE(_x_202.rows));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP212dispatchlens9validator5EntryPC14json6ToJson8to__json(_x_199) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_199.cps;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cps", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_199.line;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "line", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_199.key;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "key", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = _x_199.raw_quantity;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "raw_quantity", new _M0DTPC14json4Json6String(_p$4));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "lin", _M0IP212dispatchlens9validator6SourcePC14json6ToJson8to__json(_x_199.lin));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "qty", _M0IP212dispatchlens9validator6SourcePC14json6ToJson8to__json(_x_199.qty));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP212dispatchlens9validator6ReportPC14json6ToJson8to__json(_x_195) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_195.schema;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "schema", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_195.profile;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "profile", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_195.status;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "status", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = _x_195.syntax;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "syntax", new _M0DTPC14json4Json6String(_p$4));
  const _p$5 = _x_195.envelope;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "envelope", new _M0DTPC14json4Json6String(_p$5));
  const _p$6 = _x_195.upstream_rules;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "upstream_rules", new _M0DTPC14json4Json6String(_p$6));
  const _p$7 = _x_195.business;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "business", new _M0DTPC14json4Json6String(_p$7));
  const _p$8 = _x_195.reconciliation;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reconciliation", new _M0DTPC14json4Json6String(_p$8));
  const _p$9 = _x_195.shipment;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "shipment", new _M0DTPC14json4Json6String(_p$9));
  const _bind$2 = _x_195.messages;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "messages", _M0IPC13int3IntPC14json6ToJson8to__json(_$36$inner));
  }
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "segments", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator6SourceE(_x_195.segments));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "packages", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator7PackageE(_x_195.packages));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "entities", _M0IPB3MapPC14json6ToJson8to__jsonGsiE(_x_195.entities));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "lines", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator5EntryE(_x_195.lines));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "totals", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator5TotalE(_x_195.totals));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "issues", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP212dispatchlens9validator5IssueE(_x_195.issues));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "truncated", _M0IPC14bool4BoolPC14json6ToJson8to__json(_x_195.truncated));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0FP212dispatchlens9validator8location(s) {
  const _bind = s.segment;
  let id;
  if (_bind === undefined) {
    id = "";
  } else {
    const _Some = _bind;
    const _i = _Some;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "#";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _i);
    const _p$2 = " ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    id = _string_builder.val;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
  const _p = "[";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, s.start);
  const _p$2 = ",";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, s.end);
  const _p$3 = ")";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  return _string_builder.val;
}
function _M0FP212dispatchlens9validator6render(r, zh) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const heading = zh ? "教学规则检查" : "Training profile";
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "DispatchLens · ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, heading);
  const _p$2 = " · ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, r.status);
  const _p$3 = "\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  out.val = `${out.val}${_p$4}`;
  if (zh) {
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$5 = "语法 ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, r.syntax);
    const _p$6 = "  封套 ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, r.envelope);
    const _p$7 = "  业务 ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, r.business);
    const _p$8 = "  清册 ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, r.reconciliation);
    const _p$9 = "\n";
    _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
    const _p$10 = _string_builder$2.val;
    out.val = `${out.val}${_p$10}`;
  } else {
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$5 = "Syntax ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, r.syntax);
    const _p$6 = "  Envelope ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, r.envelope);
    const _p$7 = "  Business ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, r.business);
    const _p$8 = "  Manifest ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, r.reconciliation);
    const _p$9 = "\n";
    _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
    const _p$10 = _string_builder$2.val;
    out.val = `${out.val}${_p$10}`;
  }
  if (r.business === "passed") {
    const heading$2 = zh ? "批次" : "Shipment";
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, heading$2);
    const _p$5 = " ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, r.shipment);
    const _p$6 = "\n";
    _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
    const _p$7 = _string_builder$2.val;
    out.val = `${out.val}${_p$7}`;
    const _bind = r.packages;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const p = _bind$3[_];
        const _p$8 = p.depth;
        const pad = _M0MPC16string6String6repeat("  ", _p$8 < 12 ? _p$8 : 12);
        let link;
        if (p.parent === "") {
          link = zh ? "汇总" : "summary";
        } else {
          const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$9 = "← ";
          _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, p.parent);
          link = _string_builder$3.val;
        }
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, pad);
        const _p$9 = "CPS ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, p.id);
        const _p$10 = " ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, link);
        const _p$11 = "  ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, p.count);
        const _p$12 = " × ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, p.package_type);
        const _p$13 = "  ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP212dispatchlens9validator8location(p.pac));
        const _p$14 = "\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
        const _p$15 = _string_builder$3.val;
        out.val = `${out.val}${_p$15}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = r.lines;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const e = _bind$6[_];
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$8 = "CPS ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, e.cps);
        const _p$9 = "  LIN ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, e.line);
        const _p$10 = "  ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, e.key);
        const _p$11 = "  ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, e.raw_quantity);
        const _p$12 = "  ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP212dispatchlens9validator8location(e.qty));
        const _p$13 = "\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
        const _p$14 = _string_builder$3.val;
        out.val = `${out.val}${_p$14}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$7 = r.totals;
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$8) {
        const t = _bind$9[_];
        const expected = _M0MPC16option6Option10unwrap__orGzE(t.expected, "—");
        const delta = _M0MPC16option6Option10unwrap__orGzE(t.delta, "—");
        const label = zh ? "报文 / 清册 / 差额" : "advised / expected / delta";
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, t.outcome);
        const _p$8 = "  ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, t.key);
        const _p$9 = "  ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, label);
        const _p$10 = "  ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, t.actual);
        const _p$11 = " / ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, expected);
        const _p$12 = " / ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, delta);
        const _p$13 = "\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
        const _p$14 = _string_builder$3.val;
        out.val = `${out.val}${_p$14}`;
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _bind = r.issues;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      const _bind$4 = d.source;
      let loc;
      if (_bind$4 === undefined) {
        loc = "";
      } else {
        const _Some = _bind$4;
        const _s = _Some;
        loc = _M0FP212dispatchlens9validator8location(_s);
      }
      const _bind$5 = d.row;
      let row;
      if (_bind$5 === undefined) {
        row = "";
      } else {
        const _Some = _bind$5;
        const _i = _Some;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$5 = " CSV #";
        _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _i);
        row = _string_builder$2.val;
      }
      const reason = zh ? d.zh : d.en;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, d.code);
      const _p$5 = " ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, loc);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, row);
      const _p$6 = "  ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, reason);
      const _p$7 = "\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      const _p$8 = _string_builder$2.val;
      out.val = `${out.val}${_p$8}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (r.truncated) {
    const _p$5 = zh ? "诊断已截断\n" : "Diagnostics truncated\n";
    out.val = `${out.val}${_p$5}`;
  }
  return out.val;
}
function _M0FP212dispatchlens9validator6digits(s, limit) {
  if (s.length === 0 || s.length > limit) {
    return false;
  }
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char < 48 || _decoded_char > 57) {
        return false;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP212dispatchlens9validator13field_2einner(s, e, c) {
  let _tmp;
  if (e >= s.elements.len) {
    _tmp = true;
  } else {
    const _bind = s.elements;
    if (e < 0 || e >= _bind.len) {
      $panic();
    }
    _tmp = c >= _bind.buf[e].components.len;
  }
  if (_tmp) {
    return "";
  }
  const _bind = s.elements;
  if (e < 0 || e >= _bind.len) {
    $panic();
  }
  const _bind$2 = _bind.buf[e].components;
  if (c < 0 || c >= _bind$2.len) {
    $panic();
  }
  const _bind$3 = _bind$2.buf[c].value;
  return _M0FPC28encoding4utf821decode__lossy_2einner(new _M0TPC15bytes9BytesView(_bind$3, 0, _bind$3.length), false);
}
function _M0FP212dispatchlens9validator8key__for(shipment, scheme, item, unit) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, shipment);
  const _p = "/";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, scheme);
  const _p$2 = ":";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, item);
  const _p$3 = "/";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, unit);
  return _string_builder.val;
}
function _M0FP212dispatchlens9validator5milli(s, mark) {
  let n = 0n;
  let count = 0;
  let places = -1;
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === mark && (count > 0 && places < 0)) {
        places = 0;
      } else {
        if (_decoded_char >= 48 && (_decoded_char <= 57 && (count < 15 && places < 3))) {
          n = BigInt.asUintN(64, BigInt.asUintN(64, n * 10n) + BigInt.asUintN(64, BigInt(_decoded_char - 48 | 0)));
          count = count + 1 | 0;
          if (places >= 0) {
            places = places + 1 | 0;
          }
        } else {
          return undefined;
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (places === 0 || BigInt.asUintN(64, n) === BigInt.asUintN(64, 0n)) {
    return undefined;
  }
  const _tmp$2 = n;
  const _bind$2 = places;
  let _tmp$3;
  switch (_bind$2) {
    case 1: {
      _tmp$3 = 100n;
      break;
    }
    case 2: {
      _tmp$3 = 10n;
      break;
    }
    case 3: {
      _tmp$3 = 1n;
      break;
    }
    default: {
      _tmp$3 = 1000n;
    }
  }
  return BigInt.asUintN(64, _tmp$2 * _tmp$3);
}
function _M0FP212dispatchlens9validator5shape(s, counts) {
  if (s.elements.len !== counts.len) {
    return false;
  }
  const _bind = counts.len;
  const _bind$2 = counts.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const n = _bind$2[i];
      const _bind$3 = s.elements;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[i].components.len !== n) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP212dispatchlens9validator6source(s) {
  return new _M0TP212dispatchlens9validator6Source(s.index, s.span.start, s.span.end);
}
function _M0FP212dispatchlens9validator5token(s, limit) {
  if (s.length === 0 || s.length > limit) {
    return false;
  }
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (!(_decoded_char >= 48 && _decoded_char <= 57 || (_decoded_char >= 65 && _decoded_char <= 90 || (_decoded_char === 45 || _decoded_char === 46)))) {
        return false;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP212dispatchlens9validator6Report12stop_2einner(self, s, code, zh, en, kind) {
  self.status = kind;
  self.business = kind;
  _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(self.issues, new _M0TP212dispatchlens9validator5Issue("business", kind, code, zh, en, _M0FP212dispatchlens9validator6source(s), undefined));
}
function _M0FP212dispatchlens9validator11scan__lines(r, n, sums, ids, mark) {
  const body = n.body;
  if (n.children === 0 && body.len === 1) {
    return _M0MP212dispatchlens9validator6Report12stop_2einner(r, n.cps, "LEAF_EMPTY", "叶包装缺少商品行", "Leaf requires item lines", "unknown");
  }
  let i = 1;
  while (true) {
    if (i < body.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= body.len) {
        $panic();
      }
      const lin = body.buf[_bind];
      if (lin.tag === "QTY") {
        if (i === 1) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, lin, "PAC_QTY", "包装级 QTY 不参与发货量", "Package-level QTY is outside the shipment calculation", "unsupported");
        }
        const _p = _M0FP212dispatchlens9validator13field_2einner(lin, 0, 0);
        const _p$2 = "12";
        if (!(_p === _p$2)) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, lin, "QTY_QUALIFIER", "仅处理限定符 12", "Only dispatch qualifier 12 is supported", "unsupported");
        }
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, lin, "QTY_REPEAT", "同一行有多个发货数量", "Multiple despatch quantities on one line", "unknown");
      }
      if (n.children !== 0) {
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, lin, "NONLEAF_LIN", "只允许叶节点承载商品行", "Only leaf nodes carry lines", "unsupported");
      }
      const line = _M0FP212dispatchlens9validator13field_2einner(lin, 0, 0);
      const item = _M0FP212dispatchlens9validator13field_2einner(lin, 2, 0);
      const scheme = _M0FP212dispatchlens9validator13field_2einner(lin, 2, 1);
      let _tmp;
      const _p = lin.tag;
      const _p$2 = "LIN";
      if (!(_p === _p$2)) {
        _tmp = true;
      } else {
        let _tmp$2;
        if (!_M0FP212dispatchlens9validator5shape(lin, new _M0TPB5ArrayGiE([1, 1, 2], 3))) {
          _tmp$2 = true;
        } else {
          let _tmp$3;
          if (!_M0FP212dispatchlens9validator6digits(line, 6)) {
            _tmp$3 = true;
          } else {
            let _tmp$4;
            const _p$3 = _M0FP212dispatchlens9validator13field_2einner(lin, 1, 0);
            const _p$4 = "";
            if (!(_p$3 === _p$4)) {
              _tmp$4 = true;
            } else {
              _tmp$4 = !_M0FP212dispatchlens9validator5token(item, 35) || !(scheme === "SA" || (scheme === "BP" || scheme === "EN"));
            }
            _tmp$3 = _tmp$4;
          }
          _tmp$2 = _tmp$3;
        }
        _tmp = _tmp$2;
      }
      if (_tmp) {
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, lin, "LIN_FIELDS", "需要行号和 SA、BP 或 EN 商品标识", "Expected line number and SA, BP or EN item id", "unsupported");
      }
      const canonical = _M0MPC16string10StringView9to__owned(_M0MPC16string6String19trim__start_2einner(line, _M0FP212dispatchlens9validator11scan__linesN6recordS2593));
      if (_M0MPB3Map8containsGsbE(ids, canonical)) {
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, lin, "LIN_REPEAT", "同一报文内行号重复", "Duplicate line number within message", "unknown");
      }
      _M0MPB3Map3setGsbE(ids, canonical, true);
      let _tmp$2;
      if ((i + 1 | 0) >= body.len) {
        _tmp$2 = true;
      } else {
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= body.len) {
          $panic();
        }
        const _p$3 = body.buf[_bind$2].tag;
        const _p$4 = "QTY";
        _tmp$2 = !(_p$3 === _p$4);
      }
      if (_tmp$2) {
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, lin, "QTY_MISSING", "缺少直接归属的 QTY+12", "No direct QTY+12 for line", "unknown");
      }
      const _bind$2 = i + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= body.len) {
        $panic();
      }
      const q = body.buf[_bind$2];
      const _p$3 = _M0FP212dispatchlens9validator13field_2einner(q, 0, 0);
      const _p$4 = "12";
      if (!(_p$3 === _p$4)) {
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, q, "QTY_QUALIFIER", "只接受发货数量限定符 12", "Only dispatch qualifier 12 is supported", "unsupported");
      }
      const unit = _M0FP212dispatchlens9validator13field_2einner(q, 0, 2);
      if (!_M0FP212dispatchlens9validator5shape(q, new _M0TPB5ArrayGiE([3], 1)) || !(unit === "PCE" || unit === "KGM")) {
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, q, "QTY_UNIT", "要求明确单位 PCE 或 KGM，不换算", "Explicit PCE or KGM required, no conversion", "unsupported");
      }
      const raw = _M0FP212dispatchlens9validator13field_2einner(q, 0, 1);
      const _bind$3 = _M0FP212dispatchlens9validator5milli(raw, mark);
      if (_bind$3 === undefined) {
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, q, "QTY_NUMBER", "仅处理正数量，最多 15 位数字、3 位小数，须匹配小数点", "Expected positive quantity, at most 15 digits and 3 decimals with matching decimal mark", "unsupported");
      } else {
        const _Some = _bind$3;
        const _amount = _Some;
        let _tmp$3;
        if (unit === "PCE") {
          if (1000n === 0n) {
            $panic();
          }
          _tmp$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, _amount) % BigInt.asIntN(64, 1000n))) !== BigInt.asUintN(64, 0n);
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, q, "QTY_PIECES", "件数应为整数", "Whole pieces required", "unsupported");
        }
        const key = _M0FP212dispatchlens9validator8key__for(r.shipment, scheme, item, unit);
        const sum = _M0MPB3Map13get__or__initGsRP212dispatchlens9validator3SumE(sums, key, () => new _M0TP212dispatchlens9validator3Sum(0n, new _M0TPB5ArrayGRP212dispatchlens9validator6SourceE([], 0)));
        if (BigInt.asIntN(64, sum.amount) > BigInt.asIntN(64, BigInt.asUintN(64, 9223372036854775807n - _amount))) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, q, "SUM_OVERFLOW", "累加超出精确表示范围", "Scaled sum exceeds signed 64-bit range", "unsupported");
        }
        sum.amount = BigInt.asUintN(64, sum.amount + _amount);
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(sum.refs, _M0FP212dispatchlens9validator6source(q));
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(r.lines, new _M0TP212dispatchlens9validator5Entry(n.id, line, key, raw, _M0FP212dispatchlens9validator6source(lin), _M0FP212dispatchlens9validator6source(q)));
        i = i + 2 | 0;
      }
      continue;
    } else {
      return;
    }
  }
}
function _M0FP212dispatchlens9validator12status__name(x) {
  switch (x) {
    case 0: {
      return "passed";
    }
    case 1: {
      return "failed";
    }
    default: {
      return "not_checked";
    }
  }
}
function _M0FP212dispatchlens9validator7decimal(n) {
  if (1000n === 0n) {
    $panic();
  }
  const whole = BigInt.asUintN(64, BigInt.asIntN(64, n) / BigInt.asIntN(64, 1000n));
  if (1000n === 0n) {
    $panic();
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, n) % BigInt.asIntN(64, 1000n))) === BigInt.asUintN(64, 0n)) {
    return _M0MPC15int645Int6418to__string_2einner(whole, 10);
  }
  if (1000n === 0n) {
    $panic();
  }
  const _bind = _M0MPC15int645Int6418to__string_2einner(BigInt.asUintN(64, 1000n + BigInt.asUintN(64, BigInt.asIntN(64, n) % BigInt.asIntN(64, 1000n))), 10);
  const _bind$2 = _bind.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$2, 1);
  const suffix = _M0MPC16string10StringView17trim__end_2einner(new _M0TPC16string10StringView(_bind, _bind$3, _bind$2), _M0FP212dispatchlens9validator7decimalN6recordS2619);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGlE(_string_builder, whole);
  const _p = ".";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, suffix);
  return _string_builder.val;
}
function _M0MP212dispatchlens9validator6Report18difference_2einner(self, code, zh, en, row, src, kind) {
  self.status = kind;
  self.reconciliation = kind;
  if (self.issues.len >= 40) {
    self.truncated = true;
    return undefined;
  }
  _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(self.issues, new _M0TP212dispatchlens9validator5Issue(_M0MP212dispatchlens9validator6Report18difference_2einnerN7_2abindS2627, kind, code, zh, en, src, row));
}
function _M0FP212dispatchlens9validator14read__manifest(r, csv, dest) {
  if (csv.length > 262144) {
    return _M0MP212dispatchlens9validator6Report18difference_2einner(r, "CSV_SIZE", "清册过大", "Manifest too large", undefined, undefined, "unsupported");
  }
  const rows = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(_M0MPC16string6String12replace__all(csv, _M0FP212dispatchlens9validator14read__manifestN6recordS2635, _M0FP212dispatchlens9validator14read__manifestN6recordS2636), _M0FP212dispatchlens9validator14read__manifestN6recordS2637));
  if (_M0MPC16string6String11has__suffix(csv, _M0FP212dispatchlens9validator14read__manifestN6recordS2638)) {
    _M0MPC15array5Array3popGRPC16string10StringViewE(rows);
  }
  let _tmp;
  if (rows.len < 2) {
    _tmp = true;
  } else {
    if (0 >= rows.len) {
      $panic();
    }
    _tmp = _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(rows.buf[0], _M0FP212dispatchlens9validator14read__manifestN6recordS2639);
  }
  if (_tmp) {
    return _M0MP212dispatchlens9validator6Report18difference_2einner(r, "CSV_HEADER", "要求固定表头和至少一行数据", "Expected exact CSV header and at least one row", _M0FP212dispatchlens9validator14read__manifestN6constrS2640, undefined, "unsupported");
  }
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < rows.len) {
      if (i < 0 || i >= rows.len) {
        $panic();
      }
      const parts = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPB4Iter3mapGRPC16string10StringViewsE(_M0MPC16string10StringView5split(rows.buf[i], _M0FP212dispatchlens9validator14read__manifestN6recordS2641), (v) => _M0MPC16string10StringView9to__owned(v)));
      const row = i + 1 | 0;
      let _tmp$3;
      if (parts.len !== 5) {
        _tmp$3 = true;
      } else {
        let _tmp$4;
        if (1 >= parts.len) {
          $panic();
        }
        const _p = parts.buf[1];
        if (!(_p === "SA" || (_p === "BP" || _p === "EN"))) {
          _tmp$4 = true;
        } else {
          let _tmp$5;
          if (2 >= parts.len) {
            $panic();
          }
          if (!_M0FP212dispatchlens9validator5token(parts.buf[2], 35)) {
            _tmp$5 = true;
          } else {
            if (3 >= parts.len) {
              $panic();
            }
            const _p$2 = parts.buf[3];
            _tmp$5 = !(_p$2 === "PCE" || _p$2 === "KGM");
          }
          _tmp$4 = _tmp$5;
        }
        _tmp$3 = _tmp$4;
      }
      if (_tmp$3) {
        return _M0MP212dispatchlens9validator6Report18difference_2einner(r, "CSV_FIELDS", "清册列数、商品或单位无法识别", "Unsupported CSV fields, scheme or unit", row, undefined, "unsupported");
      }
      if (0 >= parts.len) {
        $panic();
      }
      const _p = parts.buf[0];
      const _p$2 = r.shipment;
      if (!(_p === _p$2)) {
        return _M0MP212dispatchlens9validator6Report18difference_2einner(r, "CSV_SHIPMENT", "清册批次与 BGM 不一致", "Manifest shipment differs from BGM", row, undefined, "unknown");
      }
      if (0 >= parts.len) {
        $panic();
      }
      const _tmp$4 = parts.buf[0];
      if (1 >= parts.len) {
        $panic();
      }
      const _tmp$5 = parts.buf[1];
      if (2 >= parts.len) {
        $panic();
      }
      const _tmp$6 = parts.buf[2];
      if (3 >= parts.len) {
        $panic();
      }
      const key = _M0FP212dispatchlens9validator8key__for(_tmp$4, _tmp$5, _tmp$6, parts.buf[3]);
      _L: {
        _L$2: {
          if (4 >= parts.len) {
            $panic();
          }
          const _bind = _M0FP212dispatchlens9validator5milli(parts.buf[4], 46);
          if (_bind === undefined) {
            break _L$2;
          } else {
            const _Some = _bind;
            const _amount = _Some;
            _L$3: {
              if (3 >= parts.len) {
                $panic();
              }
              const _p$3 = parts.buf[3];
              const _p$4 = "PCE";
              if (!(_p$3 === _p$4)) {
                break _L$3;
              } else {
                if (1000n === 0n) {
                  $panic();
                }
                if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, _amount) % BigInt.asIntN(64, 1000n))) === BigInt.asUintN(64, 0n)) {
                  break _L$3;
                } else {
                  break _L$2;
                }
              }
            }
            if (_M0MPB3Map8containsGsRP212dispatchlens9validator8ExpectedE(dest, key)) {
              return _M0MP212dispatchlens9validator6Report18difference_2einner(r, "CSV_DUPLICATE", "清册键重复，无法唯一核对", "Duplicate manifest key", row, undefined, "unknown");
            }
            _M0MPB3Map3setGsRP212dispatchlens9validator8ExpectedE(dest, key, new _M0TP212dispatchlens9validator8Expected(_amount, i + 1 | 0));
          }
          break _L;
        }
        return _M0MP212dispatchlens9validator6Report18difference_2einner(r, "CSV_QUANTITY", "清册数量格式不支持", "Unsupported manifest quantity", row, undefined, "unsupported");
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP212dispatchlens9validator18signed__difference(actual, expected) {
  return BigInt.asIntN(64, actual) < BigInt.asIntN(64, expected) ? `-${_M0FP212dispatchlens9validator7decimal(BigInt.asUintN(64, expected - actual))}` : BigInt.asIntN(64, actual) > BigInt.asIntN(64, expected) ? `+${_M0FP212dispatchlens9validator7decimal(BigInt.asUintN(64, actual - expected))}` : "0";
}
function _M0FP212dispatchlens9validator9reconcile(r, sums, csv, supplied) {
  const _bind = [];
  const expected = _M0MPB3Map3MapGsRP212dispatchlens9validator8ExpectedE(new _M0TPB9ArrayViewGUsRP212dispatchlens9validator8ExpectedEE(_bind, 0, 0), undefined);
  if (supplied) {
    _M0FP212dispatchlens9validator14read__manifest(r, csv, expected);
    const _p = r.issues;
    if (!(_p.len === 0)) {
      return undefined;
    }
    r.reconciliation = "passed";
  }
  const _it = _M0MPB3Map5iter2GsRP212dispatchlens9validator8ExpectedE(sums);
  while (true) {
    const _bind$2 = _M0MPB5Iter24nextGsRP212dispatchlens9validator8ExpectedE(_it);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      const _key = _x._0;
      const _sum = _x._1;
      const actual = _M0FP212dispatchlens9validator7decimal(_sum.amount);
      const refs = _sum.refs;
      const _bind$3 = _M0MPB3Map3getGsRP212dispatchlens9validator8ExpectedE(expected, _key);
      if (_bind$3 === undefined) {
        if (supplied) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "清册未列该商品或单位 ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _key);
          const _tmp = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "Unlisted item or unit ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _key);
          _M0MP212dispatchlens9validator6Report18difference_2einner(r, "UNLISTED", _tmp, _string_builder$2.val, undefined, _M0MPC15array5Array3getGRP212dispatchlens9validator6SourceE(refs, 0), "failed");
        }
        const _tmp = r.totals;
        const _bind$4 = undefined;
        const _bind$5 = undefined;
        const _bind$6 = undefined;
        const _bind$7 = supplied ? "UNLISTED" : "OBSERVED";
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(_tmp, new _M0TP212dispatchlens9validator5Total(_key, actual, _bind$4, _bind$6, _bind$5, _bind$7, refs));
      } else {
        const _Some$2 = _bind$3;
        const _e = _Some$2;
        const want = _M0FP212dispatchlens9validator7decimal(_e.amount);
        const outcome = BigInt.asIntN(64, _sum.amount) < BigInt.asIntN(64, _e.amount) ? "SHORT" : BigInt.asIntN(64, _sum.amount) > BigInt.asIntN(64, _e.amount) ? "OVER" : "MATCH";
        const _p = "MATCH";
        if (!(outcome === _p)) {
          const label = outcome === "SHORT" ? "缺发" : "超发";
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, label);
          const _p$2 = " ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _key);
          const _p$3 = "，应发 ";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, want);
          const _p$4 = "，报文数量 ";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, actual);
          const _tmp = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _key);
          const _p$5 = " expected ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, want);
          const _p$6 = ", advised ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, actual);
          _M0MP212dispatchlens9validator6Report18difference_2einner(r, outcome, _tmp, _string_builder$2.val, _e.row, _M0MPC15array5Array3getGRP212dispatchlens9validator6SourceE(refs, 0), "failed");
        }
        const _tmp = r.totals;
        const _bind$4 = want;
        const _bind$5 = _e.row;
        const _bind$6 = _M0FP212dispatchlens9validator18signed__difference(_sum.amount, _e.amount);
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(_tmp, new _M0TP212dispatchlens9validator5Total(_key, actual, _bind$4, _bind$6, _bind$5, outcome, refs));
      }
      continue;
    }
  }
  const _it$2 = _M0MPB3Map5iter2GsRP212dispatchlens9validator8ExpectedE(expected);
  while (true) {
    const _bind$2 = _M0MPB5Iter24nextGsRP212dispatchlens9validator8ExpectedE(_it$2);
    if (_bind$2 === undefined) {
      return;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      const _key = _x._0;
      const _e = _x._1;
      if (!_M0MPB3Map8containsGsRP212dispatchlens9validator3SumE(sums, _key)) {
        const want = _M0FP212dispatchlens9validator7decimal(_e.amount);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "未见清册商品及单位 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _key);
        const _p$2 = "，应发 ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, want);
        const _tmp = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$3 = "Missing ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _key);
        const _p$4 = ", expected ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, want);
        _M0MP212dispatchlens9validator6Report18difference_2einner(r, "MISSING", _tmp, _string_builder$2.val, _e.row, undefined, "failed");
        const _tmp$2 = r.totals;
        const _bind$3 = want;
        const _bind$4 = _e.row;
        const _bind$5 = _M0FP212dispatchlens9validator18signed__difference(0n, _e.amount);
        const _bind$6 = new _M0TPB5ArrayGRP212dispatchlens9validator6SourceE([], 0);
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(_tmp$2, new _M0TP212dispatchlens9validator5Total(_key, _M0FP212dispatchlens9validator9reconcileN7_2abindS2659, _bind$3, _bind$5, _bind$4, _M0FP212dispatchlens9validator9reconcileN7_2abindS2660, _bind$6));
      }
      continue;
    }
  }
}
function _M0FP212dispatchlens9validator11integer__at(s, pos, width) {
  let n = 0;
  let _tmp = pos;
  while (true) {
    const i = _tmp;
    if (i < (pos + width | 0)) {
      n = ((Math.imul(10, n) | 0) + (i >>> 0 < s.length ? s.charCodeAt(i) : $oob()) | 0) - 48 | 0;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return n;
}
function _M0FP212dispatchlens9validator13calendar__day(s) {
  if (s.length !== 8 || !_M0FP212dispatchlens9validator6digits(s, 8)) {
    return false;
  }
  const y = _M0FP212dispatchlens9validator11integer__at(s, 0, 4);
  const m = _M0FP212dispatchlens9validator11integer__at(s, 4, 2);
  const d = _M0FP212dispatchlens9validator11integer__at(s, 6, 2);
  const leap = (y % 400 | 0) === 0 || (y % 4 | 0) === 0 && (y % 100 | 0) !== 0;
  let max_day;
  switch (m) {
    case 2: {
      max_day = leap ? 29 : 28;
      break;
    }
    case 4: {
      max_day = 30;
      break;
    }
    case 6: {
      max_day = 30;
      break;
    }
    case 9: {
      max_day = 30;
      break;
    }
    case 11: {
      max_day = 30;
      break;
    }
    case 1: {
      max_day = 31;
      break;
    }
    case 3: {
      max_day = 31;
      break;
    }
    case 5: {
      max_day = 31;
      break;
    }
    case 7: {
      max_day = 31;
      break;
    }
    case 8: {
      max_day = 31;
      break;
    }
    case 10: {
      max_day = 31;
      break;
    }
    case 12: {
      max_day = 31;
      break;
    }
    default: {
      max_day = 0;
    }
  }
  return y > 0 && (d > 0 && d <= max_day);
}
function _M0FP212dispatchlens9validator9hierarchy(nodes, r) {
  const roots = new _M0TPB5ArrayGRP212dispatchlens9validator4NodeE([], 0);
  const _it = _M0MPB3Map6valuesGsRP212dispatchlens9validator4NodeE(nodes);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsiEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _n = _Some;
      if (_n.parent === "") {
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(roots, _n);
      } else {
        const _bind$2 = _M0MPB3Map3getGsRP212dispatchlens9validator4NodeE(nodes, _n.parent);
        if (_bind$2 === undefined) {
          const _tmp = _n.cps;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "父节点 ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _n.parent);
          const _p$2 = " 未声明";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          const _tmp$2 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$3 = "Undeclared parent ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _n.parent);
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _tmp, "CPS_ORPHAN", _tmp$2, _string_builder$2.val, "failed");
        } else {
          const _Some$2 = _bind$2;
          const _p = _Some$2;
          _p.children = _p.children + 1 | 0;
        }
      }
      continue;
    }
  }
  const _it$2 = _M0MPB3Map6valuesGsRP212dispatchlens9validator4NodeE(nodes);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsiEE(_it$2);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _n = _Some;
      const path = new _M0TPB5ArrayGRP212dispatchlens9validator4NodeE([], 0);
      let cursor = _n;
      while (true) {
        if (cursor.color === 0) {
          cursor.color = 1;
          _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(path, cursor);
          if (cursor.parent === "") {
            break;
          }
          cursor = _M0MPB3Map2atGsRP212dispatchlens9validator4NodeE(nodes, cursor.parent);
          continue;
        } else {
          break;
        }
      }
      let _tmp;
      if (cursor.color === 1) {
        const _p = cursor.parent;
        const _p$2 = "";
        _tmp = !(_p === _p$2);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const _tmp$2 = cursor.cps;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "节点 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, cursor.id);
        const _p$2 = " 位于环中";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        const _tmp$3 = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$3 = "Parent cycle at ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, cursor.id);
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _tmp$2, "CPS_CYCLE", _tmp$3, _string_builder$2.val, "failed");
      }
      const _bind$2 = path.len;
      const _bind$3 = path.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const x = _bind$3[_];
          x.color = 2;
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
  }
  if (roots.len !== 1) {
    if (1 >= roots.len) {
      $panic();
    }
    return _M0MP212dispatchlens9validator6Report12stop_2einner(r, roots.buf[1].cps, "ROOT_SCOPE", "仅支持一个逻辑根", "Expected one logical root", "unsupported");
  }
  const _it$3 = _M0MPB3Map6valuesGsRP212dispatchlens9validator4NodeE(nodes);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsiEE(_it$3);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _n = _Some;
      let _tmp;
      const _p = _n.parent;
      const _p$2 = "";
      if (!(_p === _p$2)) {
        _tmp = _M0MPB3Map2atGsRP212dispatchlens9validator4NodeE(nodes, _n.parent).cps.index >= _n.cps.index;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _n.cps, "CPS_FORWARD", "约定父节点先声明", "Profile requires parent before child", "unsupported");
      }
      const _bind$2 = _n.body;
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$3) {
          const s = _bind$4[i];
          if (i > 0 && s.tag === "PAC") {
            return _M0MP212dispatchlens9validator6Report12stop_2einner(r, s, "PAC_REPEAT", "同层多个 PAC 归属不明确", "Multiple PAC groups are ambiguous", "unsupported");
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
  }
  if (0 >= roots.len) {
    $panic();
  }
  const root = roots.buf[0];
  let root_type = "";
  const _it$4 = _M0MPB3Map6valuesGsRP212dispatchlens9validator4NodeE(nodes);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsiEE(_it$4);
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _n = _Some;
      const _p = _n.parent;
      const _p$2 = "";
      if (!(_p === _p$2)) {
        const p = _M0MPB3Map2atGsRP212dispatchlens9validator4NodeE(nodes, _n.parent);
        if (p.cps.index >= _n.cps.index) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _n.cps, "CPS_FORWARD", "约定父节点先声明", "Profile requires parent before child", "unsupported");
        }
        _n.depth = p.depth + 1 | 0;
      }
      const _bind$2 = _M0MPC15array5Array3getGRP212dispatchlens9validator6SourceE(_n.body, 0);
      if (_bind$2 === undefined) {
        return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _n.cps, "PAC_MISSING", "每层需一个 PAC", "One PAC required per CPS", "unsupported");
      } else {
        const _Some$2 = _bind$2;
        const _pac = _Some$2;
        const _p$3 = _pac.tag;
        const _p$4 = "PAC";
        if (!(_p$3 === _p$4)) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _pac, "PAC_MISSING", "每个 CPS 后应紧跟 PAC", "Expected PAC immediately after CPS", "unsupported");
        }
        const count = _M0FP212dispatchlens9validator13field_2einner(_pac, 0, 0);
        const typ = _M0FP212dispatchlens9validator13field_2einner(_pac, 2, 0);
        let _tmp;
        if (!_M0FP212dispatchlens9validator5shape(_pac, new _M0TPB5ArrayGiE([1, 1, 1], 3))) {
          _tmp = true;
        } else {
          let _tmp$2;
          const _p$5 = _M0FP212dispatchlens9validator13field_2einner(_pac, 1, 0);
          const _p$6 = "";
          if (!(_p$5 === _p$6)) {
            _tmp$2 = true;
          } else {
            let _tmp$3;
            const _p$7 = "CT";
            if (!(typ === _p$7)) {
              const _p$8 = "PX";
              _tmp$3 = !(typ === _p$8);
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          }
          _tmp = _tmp$2;
        }
        if (_tmp) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _pac, "PAC_TYPE", "只支持 PAC+数量++CT 或 PX", "Expected PAC+count++CT or PX", "unsupported");
        }
        let _tmp$2;
        if (!_M0FP212dispatchlens9validator6digits(count, 8)) {
          _tmp$2 = true;
        } else {
          const _p$5 = _M0MPC16string6String19trim__start_2einner(count, _M0FP212dispatchlens9validator9hierarchyN6recordS2719);
          _tmp$2 = (_p$5.end - _p$5.start | 0) === 0;
        }
        if (_tmp$2) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _pac, "PAC_COUNT", "包装数应为 1 至 8 位正整数", "Package count must be a positive integer of up to eight digits", "failed");
        }
        const normalized = _M0MPC16string10StringView9to__owned(_M0MPC16string6String19trim__start_2einner(count, _M0FP212dispatchlens9validator9hierarchyN6recordS2720));
        if (_n.parent === "") {
          if (_n.children === 0) {
            return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _n.cps, "ROOT_ONLY", "根为逻辑汇总，需下设实体包装", "Logical root needs physical children", "unsupported");
          }
          root_type = typ;
          const _p$5 = _M0MPC13int3Int18to__string_2einner(root.children, 10);
          if (!(normalized === _p$5)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$6 = "根声明 ";
            _string_builder.val = `${_string_builder.val}${_p$6}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, count);
            const _p$7 = "，直接子包装为 ";
            _string_builder.val = `${_string_builder.val}${_p$7}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, root.children);
            const _tmp$3 = _string_builder.val;
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$8 = "Root declares ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, count);
            const _p$9 = ", found ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, root.children);
            const _p$10 = " direct children";
            _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
            return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _pac, "ROOT_COUNT", _tmp$3, _string_builder$2.val, "failed");
          }
        } else {
          const _p$5 = "1";
          if (!(normalized === _p$5)) {
            return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _pac, "ENTITY_COUNT", "每个非根节点仅代表一个实体包装", "One physical package per non-root CPS", "unsupported");
          }
          let _tmp$3;
          if (_n.depth === 1) {
            const _p$6 = root_type;
            _tmp$3 = !(typ === _p$6);
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$6 = "直接子包装与根声明类型 ";
            _string_builder.val = `${_string_builder.val}${_p$6}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, root_type);
            const _p$7 = " 不符";
            _string_builder.val = `${_string_builder.val}${_p$7}`;
            const _tmp$4 = _string_builder.val;
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$8 = "Direct child disagrees with declared root type ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, root_type);
            return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _pac, "ROOT_TYPE", _tmp$4, _string_builder$2.val, "failed");
          }
          _M0MPB3Map3setGsiE(r.entities, typ, _M0MPB3Map16get__or__defaultGsiE(r.entities, typ, 0) + 1 | 0);
        }
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(r.packages, new _M0TP212dispatchlens9validator7Package(_n.id, _n.parent, _n.depth, count, typ, _M0FP212dispatchlens9validator6source(_n.cps), _M0FP212dispatchlens9validator6source(_pac)));
      }
      continue;
    }
  }
}
function _M0FP212dispatchlens9validator7analyze(doc, r, csv, supplied) {
  const ss = doc.segments;
  if (0 >= ss.len) {
    $panic();
  }
  if (!_M0FP212dispatchlens9validator5shape(ss.buf[0], new _M0TPB5ArrayGiE([2, 1, 1, 2, 1], 5))) {
    if (0 >= ss.len) {
      $panic();
    }
    return _M0MP212dispatchlens9validator6Report12stop_2einner(r, ss.buf[0], "UNB_SCOPE", "仅接受基础交换头，不处理额外参数", "Only the minimal UNB fields are supported", "unsupported");
  }
  if (1 >= ss.len) {
    $panic();
  }
  const h = ss.buf[1];
  let _tmp;
  if (!_M0FP212dispatchlens9validator5shape(h, new _M0TPB5ArrayGiE([1, 4], 2))) {
    _tmp = true;
  } else {
    let _tmp$2;
    const _p = _M0FP212dispatchlens9validator13field_2einner(h, 1, 0);
    const _p$2 = "DESADV";
    if (!(_p === _p$2)) {
      _tmp$2 = true;
    } else {
      let _tmp$3;
      const _p$3 = _M0FP212dispatchlens9validator13field_2einner(h, 1, 1);
      const _p$4 = "D";
      if (!(_p$3 === _p$4)) {
        _tmp$3 = true;
      } else {
        let _tmp$4;
        const _p$5 = _M0FP212dispatchlens9validator13field_2einner(h, 1, 2);
        const _p$6 = "96A";
        if (!(_p$5 === _p$6)) {
          _tmp$4 = true;
        } else {
          const _p$7 = _M0FP212dispatchlens9validator13field_2einner(h, 1, 3);
          const _p$8 = "UN";
          _tmp$4 = !(_p$7 === _p$8);
        }
        _tmp$3 = _tmp$4;
      }
      _tmp$2 = _tmp$3;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    return _M0MP212dispatchlens9validator6Report12stop_2einner(r, h, "MESSAGE_TYPE", "仅处理 DESADV:D:96A:UN", "Expected DESADV:D:96A:UN", "unsupported");
  }
  if (2 >= ss.len) {
    $panic();
  }
  const b = ss.buf[2];
  let _tmp$2;
  const _p = b.tag;
  const _p$2 = "BGM";
  if (!(_p === _p$2)) {
    _tmp$2 = true;
  } else {
    let _tmp$3;
    if (!_M0FP212dispatchlens9validator5shape(b, new _M0TPB5ArrayGiE([1, 1, 1], 3))) {
      _tmp$3 = true;
    } else {
      let _tmp$4;
      const _p$3 = _M0FP212dispatchlens9validator13field_2einner(b, 0, 0);
      const _p$4 = "351";
      if (!(_p$3 === _p$4)) {
        _tmp$4 = true;
      } else {
        let _tmp$5;
        if (!_M0FP212dispatchlens9validator5token(_M0FP212dispatchlens9validator13field_2einner(b, 1, 0), 35)) {
          _tmp$5 = true;
        } else {
          const _p$5 = _M0FP212dispatchlens9validator13field_2einner(b, 2, 0);
          const _p$6 = "9";
          _tmp$5 = !(_p$5 === _p$6);
        }
        _tmp$4 = _tmp$5;
      }
      _tmp$3 = _tmp$4;
    }
    _tmp$2 = _tmp$3;
  }
  if (_tmp$2) {
    return _M0MP212dispatchlens9validator6Report12stop_2einner(r, b, "BGM_SCOPE", "要求 BGM+351+批次标识+9", "Expected BGM+351+shipment+9", "unsupported");
  }
  r.shipment = _M0FP212dispatchlens9validator13field_2einner(b, 1, 0);
  const _bind = [];
  const nodes = _M0MPB3Map3MapGsRP212dispatchlens9validator4NodeE(new _M0TPB9ArrayViewGUsRP212dispatchlens9validator4NodeEE(_bind, 0, 0), undefined);
  let current = undefined;
  if (3 >= ss.len) {
    $panic();
  }
  const dtm = ss.buf[3];
  const _p$3 = dtm.tag;
  const _p$4 = "DTM";
  if (!(_p$3 === _p$4)) {
    return _M0MP212dispatchlens9validator6Report12stop_2einner(r, dtm, "DTM_MISSING", "BGM 后需要一条通知日期 DTM", "Document date DTM required immediately after BGM", "failed");
  }
  let _tmp$3;
  if (!_M0FP212dispatchlens9validator5shape(dtm, new _M0TPB5ArrayGiE([3], 1))) {
    _tmp$3 = true;
  } else {
    let _tmp$4;
    const _p$5 = _M0FP212dispatchlens9validator13field_2einner(dtm, 0, 0);
    const _p$6 = "137";
    if (!(_p$5 === _p$6)) {
      _tmp$4 = true;
    } else {
      const _p$7 = _M0FP212dispatchlens9validator13field_2einner(dtm, 0, 2);
      const _p$8 = "102";
      _tmp$4 = !(_p$7 === _p$8);
    }
    _tmp$3 = _tmp$4;
  }
  if (_tmp$3) {
    return _M0MP212dispatchlens9validator6Report12stop_2einner(r, dtm, "DTM_SCOPE", "仅支持 DTM+137:YYYYMMDD:102", "Only DTM+137:YYYYMMDD:102 is supported", "unsupported");
  }
  if (!_M0FP212dispatchlens9validator13calendar__day(_M0FP212dispatchlens9validator13field_2einner(dtm, 0, 1))) {
    return _M0MP212dispatchlens9validator6Report12stop_2einner(r, dtm, "DTM_DATE", "通知日期须为有效公历日期 YYYYMMDD", "Expected a real Gregorian date YYYYMMDD", "failed");
  }
  let _tmp$4 = 4;
  while (true) {
    const i = _tmp$4;
    if (i < (ss.len - 2 | 0)) {
      if (i < 0 || i >= ss.len) {
        $panic();
      }
      const s = ss.buf[i];
      if (s.tag === "CPS") {
        const id = _M0FP212dispatchlens9validator13field_2einner(s, 0, 0);
        const parent = _M0FP212dispatchlens9validator13field_2einner(s, 1, 0);
        let _tmp$5;
        if (!(_M0FP212dispatchlens9validator5shape(s, new _M0TPB5ArrayGiE([1], 1)) || _M0FP212dispatchlens9validator5shape(s, new _M0TPB5ArrayGiE([1, 1], 2)))) {
          _tmp$5 = true;
        } else {
          let _tmp$6;
          if (!_M0FP212dispatchlens9validator5token(id, 12)) {
            _tmp$6 = true;
          } else {
            let _tmp$7;
            const _p$5 = "";
            if (!(parent === _p$5)) {
              _tmp$7 = !_M0FP212dispatchlens9validator5token(parent, 12);
            } else {
              _tmp$7 = false;
            }
            _tmp$6 = _tmp$7;
          }
          _tmp$5 = _tmp$6;
        }
        if (_tmp$5) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, s, "CPS_FIELDS", "仅支持 CPS 标识和可选父标识", "Expected CPS id and optional parent only", "unsupported");
        }
        const _bind$2 = _M0MPB3Map3getGsRP212dispatchlens9validator4NodeE(nodes, id);
        if (_bind$2 === undefined) {
        } else {
          const _Some = _bind$2;
          const _prev = _Some;
          const code = _prev.parent === parent ? "CPS_DUPLICATE" : "CPS_CONFLICT";
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$5 = "节点 ";
          _string_builder.val = `${_string_builder.val}${_p$5}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
          const _p$6 = " 重复，首次见段 ";
          _string_builder.val = `${_string_builder.val}${_p$6}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, _prev.cps.index);
          const _tmp$6 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$7 = "Duplicate node ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, id);
          const _p$8 = ", first seen at segment ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _prev.cps.index);
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, s, code, _tmp$6, _string_builder$2.val, "failed");
        }
        const n = new _M0TP212dispatchlens9validator4Node(id, parent, s, new _M0TPB5ArrayGRP210ShiChengxu11MoonEdifact7SegmentE([], 0), 0, 0, 0);
        _M0MPB3Map3setGsRP212dispatchlens9validator4NodeE(nodes, id, n);
        current = n;
      } else {
        const _bind$2 = current;
        if (_bind$2 === undefined) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, s, "NO_CPS", "本段不在受支持的 CPS 分组内", "Segment outside a supported CPS group", "unsupported");
        } else {
          const _Some = _bind$2;
          const _n = _Some;
          let _tmp$5;
          const _p$5 = s.tag;
          const _p$6 = "PAC";
          if (!(_p$5 === _p$6)) {
            let _tmp$6;
            const _p$7 = s.tag;
            const _p$8 = "LIN";
            if (!(_p$7 === _p$8)) {
              const _p$9 = s.tag;
              const _p$10 = "QTY";
              _tmp$6 = !(_p$9 === _p$10);
            } else {
              _tmp$6 = false;
            }
            _tmp$5 = _tmp$6;
          } else {
            _tmp$5 = false;
          }
          if (_tmp$5) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$7 = "不支持 ";
            _string_builder.val = `${_string_builder.val}${_p$7}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, s.tag);
            const _p$8 = "，停止解释后续数量";
            _string_builder.val = `${_string_builder.val}${_p$8}`;
            const _tmp$6 = _string_builder.val;
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$9 = "Unsupported ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, s.tag);
            const _p$10 = ", QTY context uncertain";
            _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
            return _M0MP212dispatchlens9validator6Report12stop_2einner(r, s, "SEGMENT_SCOPE", _tmp$6, _string_builder$2.val, "unsupported");
          }
          _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(_n.body, s);
        }
      }
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (nodes.size === 0) {
    return _M0MP212dispatchlens9validator6Report12stop_2einner(r, b, "NO_CPS", "缺少包装层级", "No packing hierarchy", "unsupported");
  }
  _M0FP212dispatchlens9validator9hierarchy(nodes, r);
  const _p$5 = r.issues;
  if (!(_p$5.len === 0)) {
    return undefined;
  }
  const _bind$2 = [];
  const sums = _M0MPB3Map3MapGsRP212dispatchlens9validator3SumE(new _M0TPB9ArrayViewGUsRP212dispatchlens9validator3SumEE(_bind$2, 0, 0), undefined);
  const _bind$3 = [];
  const ids = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$3, 0, 0), undefined);
  const mark = doc.profile.decimal === 44 ? 44 : 46;
  const _it = _M0MPB3Map6valuesGsRP212dispatchlens9validator4NodeE(nodes);
  while (true) {
    const _bind$4 = _M0MPB4Iter4nextGUsiEE(_it);
    if (_bind$4 === undefined) {
      break;
    } else {
      const _Some = _bind$4;
      const _n = _Some;
      _M0FP212dispatchlens9validator11scan__lines(r, _n, sums, ids, mark);
      const _p$6 = r.issues;
      if (!(_p$6.len === 0)) {
        return undefined;
      }
      continue;
    }
  }
  r.business = "passed";
  r.status = "passed";
  _M0FP212dispatchlens9validator9reconcile(r, sums, csv, supplied);
}
function _M0FP212dispatchlens9validator12unb__problem(r, s, e, c, code, zh, en) {
  const _bind = s.elements;
  if (e < 0 || e >= _bind.len) {
    $panic();
  }
  const _bind$2 = _bind.buf[e].components;
  if (c < 0 || c >= _bind$2.len) {
    $panic();
  }
  const span = _bind$2.buf[c].span;
  r.status = "failed";
  r.envelope = "failed";
  const _tmp = r.issues;
  const _bind$3 = undefined;
  const _bind$4 = new _M0TP212dispatchlens9validator6Source(s.index, span.start, span.end);
  _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(_tmp, new _M0TP212dispatchlens9validator5Issue(_M0FP212dispatchlens9validator12unb__problemN7_2abindS2816, _M0FP212dispatchlens9validator12unb__problemN7_2abindS2817, code, zh, en, _bind$4, _bind$3));
}
function _M0FP212dispatchlens9validator13check__header(r, s) {
  let _bind_buf = [1, 2];
  let _bind_len = 2;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const i = _bind$2[_];
      if (_M0FP212dispatchlens9validator13field_2einner(s, i, 0).length > 35) {
        return _M0FP212dispatchlens9validator12unb__problem(r, s, i, 0, "UNB_PARTY_LENGTH", "UNB 发件方及收件方标识最多 35 字符", "UNB sender and recipient identifiers are limited to 35 characters");
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const date = _M0FP212dispatchlens9validator13field_2einner(s, 3, 0);
  const time = _M0FP212dispatchlens9validator13field_2einner(s, 3, 1);
  if (date.length !== 6 || !_M0FP212dispatchlens9validator6digits(date, 6)) {
    return _M0FP212dispatchlens9validator12unb__problem(r, s, 3, 0, "UNB_DATE", "UNB 日期要求 6 位数字 YYMMDD", "UNB date requires six digits YYMMDD");
  }
  if (time.length !== 4 || (!_M0FP212dispatchlens9validator6digits(time, 4) || (_M0FP212dispatchlens9validator11integer__at(time, 0, 2) > 23 || _M0FP212dispatchlens9validator11integer__at(time, 2, 2) > 59))) {
    _M0FP212dispatchlens9validator12unb__problem(r, s, 3, 1, "UNB_TIME", "UNB 时间要求四位数字 HHMM，范围 0000 至 2359", "UNB time must be a four-digit HHMM value within 0000 to 2359");
    return;
  } else {
    return;
  }
}
function _M0FP212dispatchlens9validator8evaluate(raw, manifest, supplied) {
  const p = _M0FP210ShiChengxu11MoonEdifact13parse_2einner(raw, _M0FP212dispatchlens9validator8evaluateN6recordS2841);
  const _tmp = _M0FP212dispatchlens9validator12status__name(p.syntax);
  const _tmp$2 = _M0FP212dispatchlens9validator12status__name(p.envelope);
  const _tmp$3 = _M0FP212dispatchlens9validator12status__name(p.rules);
  const _tmp$4 = supplied ? "not_checked" : "not_requested";
  const _bind = p.document;
  let _tmp$5;
  if (_bind === undefined) {
    _tmp$5 = new _M0TPB5ArrayGRP212dispatchlens9validator6SourceE([], 0);
  } else {
    const _Some = _bind;
    const _doc = _Some;
    const _p = _doc.segments;
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(_p.len);
    const _p$3 = _p.len;
    const _p$4 = _p.buf;
    let _tmp$6 = 0;
    while (true) {
      const _p$5 = _tmp$6;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = _M0FP212dispatchlens9validator6source(_p$6);
        _p$2.buf[_p$5] = _p$7;
        _tmp$6 = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _tmp$5 = _p$2;
  }
  const _tmp$6 = _tmp$5;
  const _tmp$7 = new _M0TPB5ArrayGRP212dispatchlens9validator7PackageE([], 0);
  const _bind$2 = [];
  const r = new _M0TP212dispatchlens9validator6Report("dispatchlens/1", "DL-D96A/1", "not_checked", _tmp, _tmp$2, _tmp$3, "not_checked", _tmp$4, "", undefined, _tmp$6, _tmp$7, _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$2, 0, 0), undefined), new _M0TPB5ArrayGRP212dispatchlens9validator5EntryE([], 0), new _M0TPB5ArrayGRP212dispatchlens9validator5TotalE([], 0), new _M0TPB5ArrayGRP212dispatchlens9validator5IssueE([], 0), false);
  const _bind$3 = p.diagnostics;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$8 = 0;
  while (true) {
    const _ = _tmp$8;
    if (_ < _bind$4) {
      const d = _bind$5[_];
      if (d.code === "R_DIAGNOSTICS") {
        r.truncated = true;
      }
      const _bind$6 = d.layer;
      let layer;
      switch (_bind$6) {
        case 0: {
          layer = "syntax";
          break;
        }
        case 1: {
          layer = "envelope";
          break;
        }
        default: {
          layer = "resource";
        }
      }
      const kind = _M0MPC16string6String8contains(d.code, _M0FP212dispatchlens9validator8evaluateN6recordS2842) || layer === "resource" ? "unsupported" : "failed";
      const _p = r.status;
      const _p$2 = "failed";
      if (!(_p === _p$2)) {
        r.status = kind;
      }
      const _bind$7 = d.code;
      let zh;
      switch (_bind$7) {
        case "S_CHARSET_UNSUPPORTED": {
          zh = "仅支持 UNOA 或可打印 ASCII 范围的 UNOB";
          break;
        }
        case "E_MESSAGE_COUNT": {
          zh = "UNT 所列段数与 UNH 至 UNT 实际段数不符";
          break;
        }
        case "E_INTERCHANGE_COUNT": {
          zh = "UNZ 所列报文数与实际数不符";
          break;
        }
        case "E_MESSAGE_REFERENCE": {
          zh = "UNH 和 UNT 的报文编号不一致";
          break;
        }
        case "E_INTERCHANGE_REFERENCE": {
          zh = "UNB 和 UNZ 的交换编号不一致";
          break;
        }
        default: {
          switch (layer) {
            case "resource": {
              zh = "超过解析资源上限";
              break;
            }
            case "syntax": {
              zh = "语法层无法解析，请检查服务字符、字符集和段终止符";
              break;
            }
            default: {
              zh = "封套层未通过，请检查必填字段、顺序和控制编号";
            }
          }
        }
      }
      const _tmp$9 = r.issues;
      const _bind$8 = d.code;
      const _bind$9 = d.message;
      const _bind$10 = new _M0TP212dispatchlens9validator6Source(d.segment_index, d.span.start, d.span.end);
      const _bind$11 = undefined;
      _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(_tmp$9, new _M0TP212dispatchlens9validator5Issue(layer, kind, _bind$8, zh, _bind$9, _bind$10, _bind$11));
      _tmp$8 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$9;
  if (_M0IP210ShiChengxu11MoonEdifact11CheckStatusPB2Eq5equal(p.syntax, 0)) {
    let _tmp$10;
    if (_M0IP210ShiChengxu11MoonEdifact11CheckStatusPB2Eq5equal(p.envelope, 0)) {
      const _p = p.diagnostics;
      _tmp$10 = _p.len === 0;
    } else {
      _tmp$10 = false;
    }
    _tmp$9 = _tmp$10;
  } else {
    _tmp$9 = false;
  }
  if (_tmp$9) {
    const _bind$6 = p.document;
    if (_bind$6 === undefined) {
      return r;
    } else {
      const _Some = _bind$6;
      const _doc = _Some;
      const _bind$7 = p.interchange;
      if (_bind$7 === undefined) {
        return r;
      } else {
        const _Some$2 = _bind$7;
        const _exchange = _Some$2;
        r.messages = _exchange.messages.len;
        if (_exchange.messages.len !== 1) {
          const _bind$8 = _doc.segments;
          if (0 >= _bind$8.len) {
            $panic();
          }
          _M0MP212dispatchlens9validator6Report12stop_2einner(r, _bind$8.buf[0], "MESSAGE_SCOPE", "限定单个报文", "Exactly one message per interchange", "unsupported");
          return r;
        }
        const _bind$8 = _doc.segments;
        if (0 >= _bind$8.len) {
          $panic();
        }
        _M0FP212dispatchlens9validator13check__header(r, _bind$8.buf[0]);
        const _p = r.issues;
        if (!(_p.len === 0)) {
          return r;
        }
        _M0FP212dispatchlens9validator7analyze(_doc, r, manifest, supplied);
        const _p$2 = r.business;
        const _p$3 = "passed";
        if (!(_p$2 === _p$3)) {
          _M0MPC15array5Array5clearGRP212dispatchlens9validator7PackageE(r.packages);
          _M0MPB3Map5clearGsiE(r.entities);
          _M0MPC15array5Array5clearGRP212dispatchlens9validator7PackageE(r.lines);
        }
        return r;
      }
    }
  } else {
    return r;
  }
}
function _M0FP212dispatchlens9validator5check(raw, manifest, supplied, mode) {
  const r = _M0FP212dispatchlens9validator8evaluate(raw, manifest, supplied);
  return mode === "json" ? _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP212dispatchlens9validator6ReportE(r), false, 0, undefined) : _M0FP212dispatchlens9validator6render(r, mode === "zh");
}
export { _M0FP212dispatchlens9validator5check as check }
