var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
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
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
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
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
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
function _M0TPB5EntryGsRP312dispatchlens9validator7cartons4NodeE(param0, param1, param2, param3, param4, param5) {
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
function _M0TPB5EntryGsRP312dispatchlens9validator7cartons5GroupE(param0, param1, param2, param3, param4, param5) {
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
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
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
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError.prototype.$tag = 7;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 6;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 5;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 4;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 3;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 2;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC14json13DecodeContext4Root() {}
_M0DTPC14json13DecodeContext4Root.prototype.$tag = 0;
var _M0DTPC14json13DecodeContext4Root__ = new _M0DTPC14json13DecodeContext4Root();
function _M0DTPC14json13DecodeContext3Key(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json13DecodeContext3Key.prototype.$tag = 1;
function _M0DTPC14json13DecodeContext5Index(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json13DecodeContext5Index.prototype.$tag = 2;
function _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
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
function _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4LineERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4LineERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4LineERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4LineERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons9BaseIssueERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons9BaseIssueERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons9BaseIssueERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons9BaseIssueERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
var _M0FPC28encoding4utf816encode__utf8__js = (() => {
   const encoder = new TextEncoder();
   return function(src, start, len, bom) {
     const end = start + len;
     const encoded = encoder.encode(src.slice(start, end));
     if (!bom) {
       return encoded;
     }
     const result = new Uint8Array(encoded.length + 3);
     result[0] = 0xEF;
     result[1] = 0xBB;
     result[2] = 0xBF;
     result.set(encoded, 3);
     return result;
   };
 })();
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
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP312dispatchlens9validator7cartons4Node(param0, param1, param2, param3, param4) {
  this.id = param0;
  this.parent = param1;
  this.package_type = param2;
  this.cps = param3;
  this.pac = param4;
}
function _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP312dispatchlens9validator7cartons8Shipment(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.profile = param0;
  this.status = param1;
  this.business = param2;
  this.shipment = param3;
  this.packages = param4;
  this.lines = param5;
  this.issues = param6;
  this.truncated = param7;
}
function _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP312dispatchlens9validator7cartons4Line(param0, param1, param2, param3, param4, param5) {
  this.cps = param0;
  this.line = param1;
  this.key = param2;
  this.raw_quantity = param3;
  this.lin = param4;
  this.qty = param5;
}
function _M0DTPC16option6OptionGORPC14json4JsonE4None() {}
_M0DTPC16option6OptionGORPC14json4JsonE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGORPC14json4JsonE4None__ = new _M0DTPC16option6OptionGORPC14json4JsonE4None();
function _M0DTPC16option6OptionGORPC14json4JsonE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGORPC14json4JsonE4Some.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons9BaseIssueRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP312dispatchlens9validator7cartons9BaseIssueRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons9BaseIssueRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP312dispatchlens9validator7cartons9BaseIssueRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP312dispatchlens9validator7cartons9BaseIssue(param0, param1, param2, param3) {
  this.code = param0;
  this.zh = param1;
  this.en = param2;
  this.source = param3;
}
function _M0TP312dispatchlens9validator7cartons7Problem(param0, param1, param2, param3, param4, param5) {
  this.code = param0;
  this.zh = param1;
  this.en = param2;
  this.plan_row = param3;
  this.first_row = param4;
  this.source = param5;
}
function _M0TP312dispatchlens9validator7cartons5Group(param0, param1, param2, param3, param4, param5) {
  this.node = param0;
  this.key = param1;
  this.actual = param2;
  this.lines = param3;
  this.expected = param4;
  this.row = param5;
}
function _M0TPB5ArrayGRP312dispatchlens9validator7cartons4LineE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP312dispatchlens9validator7cartons4NodeEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRP312dispatchlens9validator7cartons5GroupEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP312dispatchlens9validator7cartons3Row(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.cps = param0;
  this.key = param1;
  this.actual = param2;
  this.expected = param3;
  this.delta = param4;
  this.outcome = param5;
  this.plan_row = param6;
  this.cps_source = param7;
  this.pac_source = param8;
  this.lines = param9;
}
function _M0TP312dispatchlens9validator7cartons10Comparison(param0, param1, param2, param3, param4, param5) {
  this.schema = param0;
  this.profile = param1;
  this.shipment = param2;
  this.status = param3;
  this.issue = param4;
  this.rows = param5;
}
function _M0TPB5ArrayGRP312dispatchlens9validator7cartons3RowE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS653 = 4294967295n;
var _M0MPB4Iter4nextN6constrS707GyE = 0;
var _M0MPB4Iter4nextN6constrS708GyE = 0;
var _M0MPB4Iter4nextN6constrS715GUsiEE = 0;
var _M0MPB4Iter4nextN6constrS716GUsiEE = 0;
var _M0MPB4Iter4nextN6constrS739GcE = 0;
var _M0MPB4Iter4nextN6constrS740GcE = 0;
var _M0MPB4Iter4IterN6constrS791GyE = 0;
var _M0MPB4Iter4IterN6constrS797GUsiEE = 0;
var _M0MPB4Iter4IterN6constrS815GcE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2717 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2718 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2719 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2720 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2721 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2722 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2723 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2724 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2725 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2726 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2727 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2728 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2729 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2730 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2731 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2732 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2733 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2734 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2735 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2736 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2737 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2738 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2739 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2740 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2741 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2742 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2743 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2744 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2745 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2746 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2747 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2748 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2749 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2750 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2751 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2752 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2753 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2754 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2755 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2756 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2757 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2758 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2759 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2760 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2761 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2762 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2763 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2764 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2765 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2766 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2767 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2768 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2769 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2770 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2771 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2772 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2773 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2774 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2775 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2776 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2777 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS2717, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2718, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2719, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2720, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2721, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2722, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2723, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2724, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2725, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2726, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2727, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2728, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2729, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2730, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2731, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2732, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2733, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2734, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2735, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2736, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2737, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2738, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2739, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2740, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2741, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2742, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2743, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2744, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2745, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2746, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2747, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2748, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2749, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2750, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2751, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2752, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2753, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2754, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2755, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2756, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2757, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2758, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2759, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2760, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2761, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2762, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2763, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2764, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2765, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2766, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2767, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2768, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2769, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2770, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2771, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2772, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2773, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2774, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2775, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2776, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2777];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS2943 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS3265 = 0n;
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP312dispatchlens9validator7cartons12text__reportN6recordS4808 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP312dispatchlens9validator7cartons12text__reportN6recordS4809 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP212dispatchlens9validator9hierarchyN6recordS4310 = new _M0TPC16string10StringView("0", 0, 1);
var _M0FP212dispatchlens9validator9hierarchyN6recordS4311 = new _M0TPC16string10StringView("0", 0, 1);
var _M0FP212dispatchlens9validator7decimalN6recordS4210 = new _M0TPC16string10StringView("0", 0, 1);
var _M0MPC16string10StringView4findN6constrS1039 = 0;
var _M0MP212dispatchlens9validator6Report18difference_2einnerN7_2abindS4218 = "manifest";
var _M0FP212dispatchlens9validator14read__manifestN6recordS4226 = new _M0TPC16string10StringView("\r\n", 0, 2);
var _M0FP212dispatchlens9validator14read__manifestN6recordS4227 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP212dispatchlens9validator14read__manifestN6recordS4228 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP212dispatchlens9validator14read__manifestN6recordS4229 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP212dispatchlens9validator14read__manifestN6recordS4230 = new _M0TPC16string10StringView("shipment,scheme,item,unit,quantity", 0, 34);
var _M0FP212dispatchlens9validator14read__manifestN6constrS4231 = 1;
var _M0FP212dispatchlens9validator14read__manifestN6recordS4232 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP212dispatchlens9validator9reconcileN7_2abindS4250 = "0";
var _M0FP212dispatchlens9validator9reconcileN7_2abindS4251 = "MISSING";
var _M0FP212dispatchlens9validator11scan__linesN6recordS4184 = new _M0TPC16string10StringView("0", 0, 1);
var _M0FP212dispatchlens9validator12unb__problemN7_2abindS4407 = "envelope";
var _M0FP212dispatchlens9validator12unb__problemN7_2abindS4408 = "failed";
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS3928 = { _0: 1, _1: 0 };
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS3929 = { _0: 2, _1: 0 };
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS3930 = { _0: 3, _1: 0 };
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS3931 = { _0: 3, _1: 1 };
var _M0FP212dispatchlens9validator8evaluateN6recordS4432 = new _M0TP210ShiChengxu11MoonEdifact11ParseLimits(1048576, 20000, 4096, 32, 16, 40);
var _M0FP212dispatchlens9validator8evaluateN6recordS4433 = new _M0TPC16string10StringView("UNSUPPORTED", 0, 11);
var _M0FP312dispatchlens9validator7cartons7decimalN6recordS4713 = new _M0TPC16string10StringView("0", 0, 1);
var _M0FP312dispatchlens9validator7cartons7compareN6recordS4722 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP312dispatchlens9validator7cartons7compareN6recordS4723 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP312dispatchlens9validator7cartons7compareN6recordS4724 = new _M0TPC16string10StringView("\r\n", 0, 2);
var _M0FP312dispatchlens9validator7cartons7compareN6recordS4725 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP312dispatchlens9validator7cartons7compareN6recordS4726 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP312dispatchlens9validator7cartons7compareN6recordS4727 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP312dispatchlens9validator7cartons7compareN6recordS4728 = new _M0TPC16string10StringView("shipment,cps,scheme,item,unit,quantity", 0, 38);
var _M0FP312dispatchlens9validator7cartons7compareN6constrS4729 = 1;
var _M0FP312dispatchlens9validator7cartons7compareN6recordS4730 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP312dispatchlens9validator7cartons7compareN6constrS4731 = "0";
var _M0FPC28internal7strconv17parse__scientificN8exp__numS2815 = 0n;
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
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP210ShiChengxu11MoonEdifact7ElementEE(dst, dst_offset, src, src_offset, len) {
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
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP210ShiChengxu11MoonEdifact7ElementEE(dst, dst_offset, src, src_offset, len);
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
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS634(i) {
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
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS634((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS634((b % 16 | 0) & 255));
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
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS653);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS653);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS653));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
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
    self.size_hint = _M0MPB4Iter4nextN6constrS708GyE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS707GyE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGUsiEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS716GUsiEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS715GUsiEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS740GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS739GcE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS791GyE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS797GUsiEE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS815GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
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
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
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
function _M0MPB13StringBuilder11write__iter(self, iter) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(iter);
    if (_bind === -1) {
      return;
    } else {
      const _Some = _bind;
      const _ch = _Some;
      _M0IPB13StringBuilderPB6Logger11write__char(self, _ch);
      continue;
    }
  }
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
      return _M0MPC16string10StringView4findN6constrS1039;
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
function _M0MPC16string6String7replace(self, old, new$$) {
  const _bind = _M0MPC16string6String4find(self, old);
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _end = _Some;
    const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new _M0TPC16string10StringView(self, 0, _end)));
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new$$));
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new _M0TPC16string10StringView(self, _end + (old.end - old.start | 0) | 0, self.length)));
    const _p = _self;
    return _p.val;
  }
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
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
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
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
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
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC14json4JsonsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGisE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP312dispatchlens9validator7cartons8ShipmentsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGlsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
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
function _M0MPB3Map15set__with__hashGsRP312dispatchlens9validator7cartons4NodeE(self, key, value, hash) {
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
      const entry = new _M0TPB5EntryGsRP312dispatchlens9validator7cartons4NodeE(_bind$2, _bind$3, psl, hash, key, value);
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
        const entry = new _M0TPB5EntryGsRP312dispatchlens9validator7cartons4NodeE(_bind$2, _bind$3, psl, hash, key, value);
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
function _M0MPB3Map15set__with__hashGsRP312dispatchlens9validator7cartons5GroupE(self, key, value, hash) {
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
      const entry = new _M0TPB5EntryGsRP312dispatchlens9validator7cartons5GroupE(_bind$2, _bind$3, psl, hash, key, value);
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
        const entry = new _M0TPB5EntryGsRP312dispatchlens9validator7cartons5GroupE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP212dispatchlens9validator4NodeE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP212dispatchlens9validator4NodeE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP312dispatchlens9validator7cartons4NodeE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP312dispatchlens9validator7cartons4NodeE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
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
function _M0MPB3Map3setGsRP312dispatchlens9validator7cartons5GroupE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP312dispatchlens9validator7cartons5GroupE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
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
function _M0MPB3Map3MapGsRP312dispatchlens9validator7cartons4NodeE(arr, capacity) {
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
      _M0MPB3Map3setGsRP312dispatchlens9validator7cartons4NodeE(m, e._0, e._1);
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
function _M0MPB3Map3MapGsRP312dispatchlens9validator7cartons5GroupE(arr, capacity) {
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
      _M0MPB3Map3setGsRP312dispatchlens9validator7cartons5GroupE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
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
function _M0MPB3Map3getGsRP312dispatchlens9validator7cartons4NodeE(self, key) {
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
function _M0MPB3Map2atGsRP312dispatchlens9validator7cartons4NodeE(self, key) {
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
function _M0MPB3Map13get__or__initGsRP312dispatchlens9validator7cartons5GroupE(self, key, default$$) {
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
  _M0MPB3Map15set__with__hashGsRP312dispatchlens9validator7cartons5GroupE(self, key, new_value, hash);
  return new_value;
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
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
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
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
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS2815, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_300;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS2943;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_219;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$3 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$4 = self.digits;
        const _tmp$5 = write_index;
        if (_tmp$5 >>> 0 < _tmp$4.length) {
          _tmp$4[_tmp$5] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json13DecodeContext4copy(self) {
  switch (self.$tag) {
    case 0: {
      return _M0DTPC14json13DecodeContext4Root__;
    }
    case 1: {
      const _Key = self;
      const _parent = _Key._0;
      const _key = _Key._1;
      return new _M0DTPC14json13DecodeContext3Key(_M0MPC14json13DecodeContext4copy(_parent), _key);
    }
    default: {
      const _Index = self;
      const _parent$2 = _Index._0;
      const _index = _Index._1;
      return new _M0DTPC14json13DecodeContext5Index(_M0MPC14json13DecodeContext4copy(_parent$2), _index);
    }
  }
}
function _M0MPC14json13DecodeContext5error(self, message) {
  return new _M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError({ _0: _M0MPC14json13DecodeContext4copy(self), _1: message });
}
function _M0FPC14json13decode__errorGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeEE(path, msg) {
  return new _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeERPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json13decode__errorGbE(path, msg) {
  return new _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json8to__jsonGRP312dispatchlens9validator7cartons10ComparisonE(value) {
  return _M0IP312dispatchlens9validator7cartons10ComparisonPC14json6ToJson8to__json(value);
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
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP312dispatchlens9validator7cartons3RowE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP312dispatchlens9validator7cartons3RowPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP312dispatchlens9validator7cartons4LineE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP312dispatchlens9validator7cartons4LinePC14json6ToJson8to__json(_p$5);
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
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS3265;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    const _tmp$3 = BigInt.asUintN(64, 9007199254740991n - digit);
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$4;
      if (negative) {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$4;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_447 = ctx.input;
          const _scanner_data_start_448 = _scanner_data_447.start;
          const _scan_cursor_453 = ctx.offset;
          if (_scan_cursor_453 >>> 0 > (_scanner_data_447.end - _scanner_data_447.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_444 = _scanner_data_start_448 + _scan_cursor_453 | 0;
          const _input_end_446 = _scanner_data_start_448 + (_scanner_data_447.end - _scanner_data_447.start | 0) | 0;
          const _start_445 = _cursor_444;
          let _accept_state_449 = -1;
          let _match_end_450 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_444 < _input_end_446) {
              const _next_char_452 = _scanner_data_447.str.charCodeAt(_cursor_444);
              _cursor_444 = _cursor_444 + 1 | 0;
              if (_next_char_452 < 93) {
                if (_next_char_452 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_444 < _input_end_446) {
                    if (_scanner_data_447.str.charCodeAt(_cursor_444) === 117) {
                      _cursor_444 = _cursor_444 + 1 | 0;
                      _accept_state_449 = 1;
                      _match_end_450 = _cursor_444;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_452 > 56319) {
                  if (_next_char_452 < 57344) {
                    _accept_state_449 = 0;
                    _match_end_450 = _cursor_444;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_449;
          switch (_bind$3) {
            case 1: {
              const _p = _match_end_450 - _scanner_data_start_448 | 0;
              ctx.offset = _p;
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$2 = _start_445 - _scanner_data_start_448 | 0;
              ctx.offset = _p$2;
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const _p = end - run_start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
  const _p$2 = ctx.input;
  const base = _p$2.start;
  const _p$3 = ctx.input;
  const input = _p$3.str;
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_266 = ctx.input;
  const _scanner_data_start_267 = _scanner_data_266.start;
  const _scan_cursor_301 = ctx.offset;
  if (_scan_cursor_301 >>> 0 > (_scanner_data_266.end - _scanner_data_266.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_263 = _scanner_data_start_267 + _scan_cursor_301 | 0;
  const _input_end_265 = _scanner_data_start_267 + (_scanner_data_266.end - _scanner_data_266.start | 0) | 0;
  const _start_264 = _cursor_263;
  let _accept_state_268 = -1;
  let _match_end_269 = -1;
  let _match_tag_saver_0_270 = -1;
  let _tag_0_283 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_283 = _cursor_263;
                          if (_cursor_263 < _input_end_265) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_287 = _scanner_data_266.str.charCodeAt(_cursor_263);
                              _cursor_263 = _cursor_263 + 1 | 0;
                              if (_next_char_287 < 58) {
                                if (_next_char_287 < 33) {
                                  if (_next_char_287 < 13) {
                                    if (_next_char_287 >= 9 && _next_char_287 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_287 > 13) {
                                      if (_next_char_287 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_287 > 33) {
                                    if (_next_char_287 < 46) {
                                      if (_next_char_287 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_287 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 47) {
                                        if (_next_char_287 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_287 > 90) {
                                  if (_next_char_287 < 116) {
                                    if (_next_char_287 < 103) {
                                      if (_next_char_287 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_287 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 109) {
                                        if (_next_char_287 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_287 > 116) {
                                      if (_next_char_287 < 124) {
                                        if (_next_char_287 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_287 > 56319) {
                                          if (_next_char_287 < 57344) {
                                            _accept_state_268 = 0;
                                            _match_end_269 = _cursor_263;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_283 = _cursor_263;
                              if (_cursor_263 < _input_end_265) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_285 = _scanner_data_266.str.charCodeAt(_cursor_263);
                                  _cursor_263 = _cursor_263 + 1 | 0;
                                  if (_next_char_285 < 49) {
                                    if (_next_char_285 < 33) {
                                      if (_next_char_285 < 13) {
                                        if (_next_char_285 >= 9 && _next_char_285 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_285 > 13) {
                                          if (_next_char_285 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_285 > 33) {
                                        if (_next_char_285 < 45) {
                                          if (_next_char_285 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_285 > 45) {
                                            if (_next_char_285 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_285 > 57) {
                                      if (_next_char_285 < 110) {
                                        if (_next_char_285 < 92) {
                                          if (_next_char_285 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_285 > 101) {
                                            if (_next_char_285 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_285 > 110) {
                                          if (_next_char_285 < 117) {
                                            if (_next_char_285 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_285 > 122) {
                                              if (_next_char_285 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_268 = 1;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_289 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_289 < 49) {
                            if (_next_char_289 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_289 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_270 = _tag_0_283;
                        _accept_state_268 = 2;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_291 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_291 < 58) {
                            if (_next_char_291 < 47) {
                              if (_next_char_291 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_291 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_291 > 68) {
                              if (_next_char_291 < 101) {
                                if (_next_char_291 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_291 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_268 = 3;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_270 = _tag_0_283;
                  _accept_state_268 = 2;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    const _next_char_292 = _scanner_data_266.str.charCodeAt(_cursor_263);
                    _cursor_263 = _cursor_263 + 1 | 0;
                    if (_next_char_292 < 69) {
                      if (_next_char_292 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_292 > 69) {
                        if (_next_char_292 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_268 = 4;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  const _next_char_295 = _scanner_data_266.str.charCodeAt(_cursor_263);
                  _cursor_263 = _cursor_263 + 1 | 0;
                  if (_next_char_295 >= 48 && _next_char_295 <= 57) {
                    while (true) {
                      _match_tag_saver_0_270 = _tag_0_283;
                      _accept_state_268 = 2;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        const _next_char_294 = _scanner_data_266.str.charCodeAt(_cursor_263);
                        _cursor_263 = _cursor_263 + 1 | 0;
                        if (_next_char_294 < 69) {
                          if (_next_char_294 >= 48 && _next_char_294 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_294 > 69) {
                            if (_next_char_294 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_268 = 5;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                if (_scanner_data_266.str.charCodeAt(_cursor_263) === 114) {
                  _cursor_263 = _cursor_263 + 1 | 0;
                  _accept_state_268 = 5;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
                      _cursor_263 = _cursor_263 + 1 | 0;
                      _accept_state_268 = 5;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                          _cursor_263 = _cursor_263 + 1 | 0;
                          _accept_state_268 = 6;
                          _match_end_269 = _cursor_263;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_268 = 7;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_297 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_297 < 45) {
                  if (_next_char_297 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_297 > 45) {
                    if (_next_char_297 >= 48 && _next_char_297 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_268 = 7;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                const _next_char_296 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_296 >= 48 && _next_char_296 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_270 = _tag_0_283;
            _accept_state_268 = 2;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              const _next_char_300 = _scanner_data_266.str.charCodeAt(_cursor_263);
              _cursor_263 = _cursor_263 + 1 | 0;
              if (_next_char_300 >= 48 && _next_char_300 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 8;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_268 = 9;
      _match_end_269 = _cursor_263;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_268 = 5;
    _match_end_269 = _cursor_263;
    if (_cursor_263 < _input_end_265) {
      if (_scanner_data_266.str.charCodeAt(_cursor_263) === 97) {
        _cursor_263 = _cursor_263 + 1 | 0;
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 115) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 10;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_268;
  switch (_bind) {
    case 9: {
      const _p = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_270;
      const num_end = _match_end_269;
      const _p$4 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_264 - _scanner_data_start_267 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_626 = ctx.input;
  const _scanner_data_start_627 = _scanner_data_626.start;
  const _scan_cursor_637 = ctx.offset;
  if (_scan_cursor_637 >>> 0 > (_scanner_data_626.end - _scanner_data_626.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_623 = _scanner_data_start_627 + _scan_cursor_637 | 0;
  const _input_end_625 = _scanner_data_start_627 + (_scanner_data_626.end - _scanner_data_626.start | 0) | 0;
  const _start_624 = _cursor_623;
  let _accept_state_628 = -1;
  let _match_end_629 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_623 < _input_end_625) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_635 = _scanner_data_626.str.charCodeAt(_cursor_623);
          _cursor_623 = _cursor_623 + 1 | 0;
          if (_next_char_635 < 32) {
            if (_next_char_635 < 11) {
              if (_next_char_635 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_635 > 12) {
                if (_next_char_635 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_635 > 32) {
              if (_next_char_635 < 35) {
                if (_next_char_635 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_635 > 56319) {
                  if (_next_char_635 < 57344) {
                    _accept_state_628 = 0;
                    _match_end_629 = _cursor_623;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_623 < _input_end_625) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_633 = _scanner_data_626.str.charCodeAt(_cursor_623);
              _cursor_623 = _cursor_623 + 1 | 0;
              if (_next_char_633 < 14) {
                if (_next_char_633 < 11) {
                  if (_next_char_633 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_633 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_633 > 31) {
                  if (_next_char_633 < 34) {
                    if (_next_char_633 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_633 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_628 = 1;
    _match_end_629 = _cursor_623;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_628;
  switch (_bind) {
    case 1: {
      const _p = _match_end_629 - _scanner_data_start_627 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_624 - _scanner_data_start_627 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_660 = ctx.input;
  const _scanner_data_start_661 = _scanner_data_660.start;
  const _scan_cursor_671 = ctx.offset;
  if (_scan_cursor_671 >>> 0 > (_scanner_data_660.end - _scanner_data_660.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_657 = _scanner_data_start_661 + _scan_cursor_671 | 0;
  const _input_end_659 = _scanner_data_start_661 + (_scanner_data_660.end - _scanner_data_660.start | 0) | 0;
  const _start_658 = _cursor_657;
  let _accept_state_662 = -1;
  let _match_end_663 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_657 < _input_end_659) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_669 = _scanner_data_660.str.charCodeAt(_cursor_657);
          _cursor_657 = _cursor_657 + 1 | 0;
          if (_next_char_669 < 32) {
            if (_next_char_669 < 11) {
              if (_next_char_669 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_669 > 12) {
                if (_next_char_669 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_669 > 32) {
              if (_next_char_669 < 59) {
                if (_next_char_669 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_669 > 56319) {
                  if (_next_char_669 < 57344) {
                    _accept_state_662 = 0;
                    _match_end_663 = _cursor_657;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_657 < _input_end_659) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_667 = _scanner_data_660.str.charCodeAt(_cursor_657);
              _cursor_657 = _cursor_657 + 1 | 0;
              if (_next_char_667 < 14) {
                if (_next_char_667 < 11) {
                  if (_next_char_667 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_667 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_667 > 31) {
                  if (_next_char_667 < 58) {
                    if (_next_char_667 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_667 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_662 = 1;
    _match_end_663 = _cursor_657;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_662;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_663 - _scanner_data_start_661 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_658 - _scanner_data_start_661 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = new _M0DTPC14json4Json6Object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = new _M0DTPC14json4Json5Array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(_vec, value$2);
          const _scanner_data_510 = ctx.input;
          const _scanner_data_start_511 = _scanner_data_510.start;
          const _scan_cursor_522 = ctx.offset;
          if (_scan_cursor_522 >>> 0 > (_scanner_data_510.end - _scanner_data_510.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_507 = _scanner_data_start_511 + _scan_cursor_522 | 0;
          const _input_end_509 = _scanner_data_start_511 + (_scanner_data_510.end - _scanner_data_510.start | 0) | 0;
          const _start_508 = _cursor_507;
          let _accept_state_512 = -1;
          let _match_end_513 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_507 < _input_end_509) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_520 = _scanner_data_510.str.charCodeAt(_cursor_507);
                    _cursor_507 = _cursor_507 + 1 | 0;
                    if (_next_char_520 < 33) {
                      if (_next_char_520 < 13) {
                        if (_next_char_520 >= 9 && _next_char_520 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_520 > 13) {
                          if (_next_char_520 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_520 > 43) {
                        if (_next_char_520 < 94) {
                          if (_next_char_520 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_520 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_520 > 56319) {
                            if (_next_char_520 < 57344) {
                              _accept_state_512 = 0;
                              _match_end_513 = _cursor_507;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_507 < _input_end_509) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_518 = _scanner_data_510.str.charCodeAt(_cursor_507);
                        _cursor_507 = _cursor_507 + 1 | 0;
                        if (_next_char_518 < 32) {
                          if (_next_char_518 < 11) {
                            if (_next_char_518 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_518 > 12) {
                              if (_next_char_518 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_518 > 32) {
                            if (_next_char_518 < 45) {
                              if (_next_char_518 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_518 > 92) {
                                if (_next_char_518 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_512 = 1;
              _match_end_513 = _cursor_507;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_512 = 2;
            _match_end_513 = _cursor_507;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_512;
          switch (_bind$3) {
            case 2: {
              const _p = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$2 = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p$2;
              _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$3 = _start_508 - _scanner_data_start_511 | 0;
              ctx.offset = _p$3;
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_548 = ctx.input;
          const _scanner_data_start_549 = _scanner_data_548.start;
          const _scan_cursor_560 = ctx.offset;
          if (_scan_cursor_560 >>> 0 > (_scanner_data_548.end - _scanner_data_548.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_545 = _scanner_data_start_549 + _scan_cursor_560 | 0;
          const _input_end_547 = _scanner_data_start_549 + (_scanner_data_548.end - _scanner_data_548.start | 0) | 0;
          const _start_546 = _cursor_545;
          let _accept_state_550 = -1;
          let _match_end_551 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_545 < _input_end_547) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_558 = _scanner_data_548.str.charCodeAt(_cursor_545);
                    _cursor_545 = _cursor_545 + 1 | 0;
                    if (_next_char_558 < 33) {
                      if (_next_char_558 < 13) {
                        if (_next_char_558 >= 9 && _next_char_558 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_558 > 13) {
                          if (_next_char_558 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_558 > 43) {
                        if (_next_char_558 < 126) {
                          if (_next_char_558 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_558 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_558 > 56319) {
                            if (_next_char_558 < 57344) {
                              _accept_state_550 = 0;
                              _match_end_551 = _cursor_545;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_545 < _input_end_547) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_556 = _scanner_data_548.str.charCodeAt(_cursor_545);
                        _cursor_545 = _cursor_545 + 1 | 0;
                        if (_next_char_556 < 32) {
                          if (_next_char_556 < 11) {
                            if (_next_char_556 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_556 > 12) {
                              if (_next_char_556 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_556 > 32) {
                            if (_next_char_556 < 45) {
                              if (_next_char_556 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_556 > 124) {
                                if (_next_char_556 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_550 = 1;
              _match_end_551 = _cursor_545;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_550 = 2;
            _match_end_551 = _cursor_545;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_550;
          switch (_bind$5) {
            case 2: {
              const _p$4 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$4;
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$5 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$5;
              _tmp$3 = new _M0DTPC14json4Json6Object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$6 = _start_546 - _scanner_data_start_549 | 0;
              ctx.offset = _p$6;
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(vec, value);
    const _scanner_data_590 = ctx.input;
    const _scanner_data_start_591 = _scanner_data_590.start;
    const _scan_cursor_602 = ctx.offset;
    if (_scan_cursor_602 >>> 0 > (_scanner_data_590.end - _scanner_data_590.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_587 = _scanner_data_start_591 + _scan_cursor_602 | 0;
    const _input_end_589 = _scanner_data_start_591 + (_scanner_data_590.end - _scanner_data_590.start | 0) | 0;
    const _start_588 = _cursor_587;
    let _accept_state_592 = -1;
    let _match_end_593 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_587 < _input_end_589) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_600 = _scanner_data_590.str.charCodeAt(_cursor_587);
              _cursor_587 = _cursor_587 + 1 | 0;
              if (_next_char_600 < 33) {
                if (_next_char_600 < 13) {
                  if (_next_char_600 >= 9 && _next_char_600 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_600 > 13) {
                    if (_next_char_600 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_600 > 43) {
                  if (_next_char_600 < 94) {
                    if (_next_char_600 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_600 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_600 > 56319) {
                      if (_next_char_600 < 57344) {
                        _accept_state_592 = 0;
                        _match_end_593 = _cursor_587;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_587 < _input_end_589) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_598 = _scanner_data_590.str.charCodeAt(_cursor_587);
                  _cursor_587 = _cursor_587 + 1 | 0;
                  if (_next_char_598 < 32) {
                    if (_next_char_598 < 11) {
                      if (_next_char_598 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_598 > 12) {
                        if (_next_char_598 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_598 > 32) {
                      if (_next_char_598 < 45) {
                        if (_next_char_598 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_598 > 92) {
                          if (_next_char_598 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_592 = 1;
        _match_end_593 = _cursor_587;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_592 = 2;
      _match_end_593 = _cursor_587;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_592;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_588 - _scanner_data_start_591 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_699 = ctx.input;
    const _scanner_data_start_700 = _scanner_data_699.start;
    const _scan_cursor_711 = ctx.offset;
    if (_scan_cursor_711 >>> 0 > (_scanner_data_699.end - _scanner_data_699.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_696 = _scanner_data_start_700 + _scan_cursor_711 | 0;
    const _input_end_698 = _scanner_data_start_700 + (_scanner_data_699.end - _scanner_data_699.start | 0) | 0;
    const _start_697 = _cursor_696;
    let _accept_state_701 = -1;
    let _match_end_702 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_696 < _input_end_698) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_709 = _scanner_data_699.str.charCodeAt(_cursor_696);
              _cursor_696 = _cursor_696 + 1 | 0;
              if (_next_char_709 < 33) {
                if (_next_char_709 < 13) {
                  if (_next_char_709 >= 9 && _next_char_709 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_709 > 13) {
                    if (_next_char_709 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_709 > 43) {
                  if (_next_char_709 < 126) {
                    if (_next_char_709 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_709 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_709 > 56319) {
                      if (_next_char_709 < 57344) {
                        _accept_state_701 = 0;
                        _match_end_702 = _cursor_696;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_696 < _input_end_698) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_707 = _scanner_data_699.str.charCodeAt(_cursor_696);
                  _cursor_696 = _cursor_696 + 1 | 0;
                  if (_next_char_707 < 32) {
                    if (_next_char_707 < 11) {
                      if (_next_char_707 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_707 > 12) {
                        if (_next_char_707 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_707 > 32) {
                      if (_next_char_707 < 45) {
                        if (_next_char_707 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_707 > 124) {
                          if (_next_char_707 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_701 = 1;
        _match_end_702 = _cursor_696;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_701 = 2;
      _match_end_702 = _cursor_696;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_701;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_697 - _scanner_data_start_700 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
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
function _M0FPC14json18from__json_2einnerGRP312dispatchlens9validator7cartons8ShipmentE(json, path) {
  return _M0IP312dispatchlens9validator7cartons8ShipmentPC14json8FromJson10from__json(json, path);
}
function _M0FPC14json10from__jsonGRP312dispatchlens9validator7cartons8ShipmentE(json, path$46$opt) {
  let path;
  if (path$46$opt === undefined) {
    path = _M0DTPC14json13DecodeContext4Root__;
  } else {
    const _Some = path$46$opt;
    path = _Some;
  }
  return _M0FPC14json18from__json_2einnerGRP312dispatchlens9validator7cartons8ShipmentE(json, path);
}
function _M0IPC14bool4BoolPC14json8FromJson10from__json(json, path) {
  switch (json.$tag) {
    case 1: {
      return new _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok(true);
    }
    case 2: {
      return new _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok(false);
    }
    default: {
      return _M0FPC14json13decode__errorGbE(path, "Bool::from_json: expected boolean");
    }
  }
}
function _M0IPC16string6StringPC14json8FromJson10from__json(json, path) {
  if (json.$tag === 4) {
    const _String = json;
    const _a = _String._0;
    return new _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok(_a);
  } else {
    return _M0FPC14json13decode__errorGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeEE(path, "String::from_json: expected string");
  }
}
function _M0FPC14json16decode__elementsGRP312dispatchlens9validator7cartons4LineE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IP312dispatchlens9validator7cartons4LinePC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4LineERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4LineERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGRP312dispatchlens9validator7cartons4NodeE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IP312dispatchlens9validator7cartons4NodePC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGRP312dispatchlens9validator7cartons9BaseIssueE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IP312dispatchlens9validator7cartons9BaseIssuePC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons9BaseIssueERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP312dispatchlens9validator7cartons9BaseIssueERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP312dispatchlens9validator7cartons4LineE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRP312dispatchlens9validator7cartons4LineE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP312dispatchlens9validator7cartons4NodeE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRP312dispatchlens9validator7cartons4NodeE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP312dispatchlens9validator7cartons9BaseIssueE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRP312dispatchlens9validator7cartons9BaseIssueE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB5ArrayGRP312dispatchlens9validator7cartons4NodeEE(path, "Array::from_json: expected array");
  }
}
function _M0FPC28encoding4utf814encode_2einner(str, bom) {
  return _M0FPC28encoding4utf816encode__utf8__js(str.str, str.start, str.end - str.start | 0, bom);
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
  let _bind_buf = [_M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS3928, _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS3929, _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS3930, _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS3931];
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
      const canonical = _M0MPC16string10StringView9to__owned(_M0MPC16string6String19trim__start_2einner(line, _M0FP212dispatchlens9validator11scan__linesN6recordS4184));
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
  const suffix = _M0MPC16string10StringView17trim__end_2einner(new _M0TPC16string10StringView(_bind, _bind$3, _bind$2), _M0FP212dispatchlens9validator7decimalN6recordS4210);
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
  _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(self.issues, new _M0TP212dispatchlens9validator5Issue(_M0MP212dispatchlens9validator6Report18difference_2einnerN7_2abindS4218, kind, code, zh, en, src, row));
}
function _M0FP212dispatchlens9validator14read__manifest(r, csv, dest) {
  if (csv.length > 262144) {
    return _M0MP212dispatchlens9validator6Report18difference_2einner(r, "CSV_SIZE", "清册过大", "Manifest too large", undefined, undefined, "unsupported");
  }
  const rows = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(_M0MPC16string6String12replace__all(csv, _M0FP212dispatchlens9validator14read__manifestN6recordS4226, _M0FP212dispatchlens9validator14read__manifestN6recordS4227), _M0FP212dispatchlens9validator14read__manifestN6recordS4228));
  if (_M0MPC16string6String11has__suffix(csv, _M0FP212dispatchlens9validator14read__manifestN6recordS4229)) {
    _M0MPC15array5Array3popGRPC16string10StringViewE(rows);
  }
  let _tmp;
  if (rows.len < 2) {
    _tmp = true;
  } else {
    if (0 >= rows.len) {
      $panic();
    }
    _tmp = _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(rows.buf[0], _M0FP212dispatchlens9validator14read__manifestN6recordS4230);
  }
  if (_tmp) {
    return _M0MP212dispatchlens9validator6Report18difference_2einner(r, "CSV_HEADER", "要求固定表头和至少一行数据", "Expected exact CSV header and at least one row", _M0FP212dispatchlens9validator14read__manifestN6constrS4231, undefined, "unsupported");
  }
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < rows.len) {
      if (i < 0 || i >= rows.len) {
        $panic();
      }
      const parts = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPB4Iter3mapGRPC16string10StringViewsE(_M0MPC16string10StringView5split(rows.buf[i], _M0FP212dispatchlens9validator14read__manifestN6recordS4232), (v) => _M0MPC16string10StringView9to__owned(v)));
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
        _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(_tmp$2, new _M0TP212dispatchlens9validator5Total(_key, _M0FP212dispatchlens9validator9reconcileN7_2abindS4250, _bind$3, _bind$5, _bind$4, _M0FP212dispatchlens9validator9reconcileN7_2abindS4251, _bind$6));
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
          const _p$5 = _M0MPC16string6String19trim__start_2einner(count, _M0FP212dispatchlens9validator9hierarchyN6recordS4310);
          _tmp$2 = (_p$5.end - _p$5.start | 0) === 0;
        }
        if (_tmp$2) {
          return _M0MP212dispatchlens9validator6Report12stop_2einner(r, _pac, "PAC_COUNT", "包装数应为 1 至 8 位正整数", "Package count must be a positive integer of up to eight digits", "failed");
        }
        const normalized = _M0MPC16string10StringView9to__owned(_M0MPC16string6String19trim__start_2einner(count, _M0FP212dispatchlens9validator9hierarchyN6recordS4311));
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
  _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(_tmp, new _M0TP212dispatchlens9validator5Issue(_M0FP212dispatchlens9validator12unb__problemN7_2abindS4407, _M0FP212dispatchlens9validator12unb__problemN7_2abindS4408, code, zh, en, _bind$4, _bind$3));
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
  const p = _M0FP210ShiChengxu11MoonEdifact13parse_2einner(raw, _M0FP212dispatchlens9validator8evaluateN6recordS4432);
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
      const kind = _M0MPC16string6String8contains(d.code, _M0FP212dispatchlens9validator8evaluateN6recordS4433) || layer === "resource" ? "unsupported" : "failed";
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
function _M0IP312dispatchlens9validator7cartons7ProblemPC14json6ToJson8to__json(_x_229) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_229.code;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "code", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_229.zh;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "zh", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_229.en;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "en", new _M0DTPC14json4Json6String(_p$3));
  const _bind$2 = _x_229.plan_row;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "plan_row", _M0IPC13int3IntPC14json6ToJson8to__json(_$36$inner));
  }
  const _bind$3 = _x_229.first_row;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "first_row", _M0IPC13int3IntPC14json6ToJson8to__json(_$36$inner));
  }
  const _bind$4 = _x_229.source;
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "source", _$36$inner);
  }
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP312dispatchlens9validator7cartons4NodePC14json8FromJson10from__json(_x_199, _x_200) {
  let _de_parent_205 = undefined;
  let _de_package_type_204 = undefined;
  let _de_pac_203 = undefined;
  let _de_id_202 = undefined;
  let _de_cps_201 = undefined;
  if (_x_199.$tag === 6) {
    const _Object = _x_199;
    const __map = _Object._0;
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(__map, "id");
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const __v = _Some;
      const _p = "id";
      const _bind$2 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_200, _p));
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      _de_id_202 = _tmp;
    }
    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "parent");
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const __v = _Some;
      const _p = "parent";
      const _bind$3 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_200, _p));
      let _tmp;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp = _ok._0;
      } else {
        return _bind$3;
      }
      _de_parent_205 = _tmp;
    }
    const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "package_type");
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const __v = _Some;
      const _p = "package_type";
      const _bind$4 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_200, _p));
      let _tmp;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp = _ok._0;
      } else {
        return _bind$4;
      }
      _de_package_type_204 = _tmp;
    }
    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "cps");
    if (_bind$4 === undefined) {
    } else {
      const _Some = _bind$4;
      const __v = _Some;
      const _bind$5 = new _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok(__v);
      let _tmp;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp = _ok._0;
      } else {
        return _bind$5;
      }
      _de_cps_201 = _tmp;
    }
    const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "pac");
    if (_bind$5 === undefined) {
    } else {
      const _Some = _bind$5;
      const __v = _Some;
      const _bind$6 = new _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok(__v);
      let _tmp;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp = _ok._0;
      } else {
        return _bind$6;
      }
      _de_pac_203 = _tmp;
    }
  } else {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_200, "Expected object to deserialize Node"));
  }
  const _bind = _de_parent_205;
  let _de_parent_205$2;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_200, "Missing field parent"));
  } else {
    const _Some = _bind;
    _de_parent_205$2 = _Some;
  }
  const _bind$2 = _de_package_type_204;
  let _de_package_type_204$2;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_200, "Missing field package_type"));
  } else {
    const _Some = _bind$2;
    _de_package_type_204$2 = _Some;
  }
  const _bind$3 = _de_pac_203;
  let _de_pac_203$2;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_200, "Missing field pac"));
  } else {
    const _Some = _bind$3;
    _de_pac_203$2 = _Some;
  }
  const _bind$4 = _de_id_202;
  let _de_id_202$2;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_200, "Missing field id"));
  } else {
    const _Some = _bind$4;
    _de_id_202$2 = _Some;
  }
  const _bind$5 = _de_cps_201;
  let _de_cps_201$2;
  if (_bind$5 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_200, "Missing field cps"));
  } else {
    const _Some = _bind$5;
    _de_cps_201$2 = _Some;
  }
  return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4NodeRPC14json15JsonDecodeErrorE2Ok(new _M0TP312dispatchlens9validator7cartons4Node(_de_id_202$2, _de_parent_205$2, _de_package_type_204$2, _de_cps_201$2, _de_pac_203$2));
}
function _M0IP312dispatchlens9validator7cartons3RowPC14json6ToJson8to__json(_x_193) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_193.cps;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cps", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_193.key;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "key", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_193.actual;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "actual", new _M0DTPC14json4Json6String(_p$3));
  const _bind$2 = _x_193.expected;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "expected", new _M0DTPC14json4Json6String(_$36$inner));
  }
  const _bind$3 = _x_193.delta;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "delta", new _M0DTPC14json4Json6String(_$36$inner));
  }
  const _p$4 = _x_193.outcome;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "outcome", new _M0DTPC14json4Json6String(_p$4));
  const _bind$4 = _x_193.plan_row;
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "plan_row", _M0IPC13int3IntPC14json6ToJson8to__json(_$36$inner));
  }
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cps_source", _x_193.cps_source);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "pac_source", _x_193.pac_source);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "lines", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP312dispatchlens9validator7cartons4LineE(_x_193.lines));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP312dispatchlens9validator7cartons8ShipmentPC14json8FromJson10from__json(_x_148, _x_149) {
  let _de_truncated_157 = -1;
  let _de_status_156 = undefined;
  let _de_shipment_155 = undefined;
  let _de_profile_154 = undefined;
  let _de_packages_153 = undefined;
  let _de_lines_152 = undefined;
  let _de_issues_151 = undefined;
  let _de_business_150 = undefined;
  if (_x_148.$tag === 6) {
    const _Object = _x_148;
    const __map = _Object._0;
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(__map, "profile");
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const __v = _Some;
      const _p = "profile";
      const _bind$2 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_149, _p));
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      _de_profile_154 = _tmp;
    }
    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "status");
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const __v = _Some;
      const _p = "status";
      const _bind$3 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_149, _p));
      let _tmp;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp = _ok._0;
      } else {
        return _bind$3;
      }
      _de_status_156 = _tmp;
    }
    const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "business");
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const __v = _Some;
      const _p = "business";
      const _bind$4 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_149, _p));
      let _tmp;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp = _ok._0;
      } else {
        return _bind$4;
      }
      _de_business_150 = _tmp;
    }
    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "shipment");
    if (_bind$4 === undefined) {
    } else {
      const _Some = _bind$4;
      const __v = _Some;
      const _p = "shipment";
      const _bind$5 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_149, _p));
      let _tmp;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp = _ok._0;
      } else {
        return _bind$5;
      }
      _de_shipment_155 = _tmp;
    }
    const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "packages");
    if (_bind$5 === undefined) {
    } else {
      const _Some = _bind$5;
      const __v = _Some;
      const _p = "packages";
      const _bind$6 = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP312dispatchlens9validator7cartons4NodeE(__v, new _M0DTPC14json13DecodeContext3Key(_x_149, _p));
      let _tmp;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp = _ok._0;
      } else {
        return _bind$6;
      }
      _de_packages_153 = _tmp;
    }
    const _bind$6 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "lines");
    if (_bind$6 === undefined) {
    } else {
      const _Some = _bind$6;
      const __v = _Some;
      const _p = "lines";
      const _bind$7 = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP312dispatchlens9validator7cartons4LineE(__v, new _M0DTPC14json13DecodeContext3Key(_x_149, _p));
      let _tmp;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp = _ok._0;
      } else {
        return _bind$7;
      }
      _de_lines_152 = _tmp;
    }
    const _bind$7 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "issues");
    if (_bind$7 === undefined) {
    } else {
      const _Some = _bind$7;
      const __v = _Some;
      const _p = "issues";
      const _bind$8 = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP312dispatchlens9validator7cartons9BaseIssueE(__v, new _M0DTPC14json13DecodeContext3Key(_x_149, _p));
      let _tmp;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp = _ok._0;
      } else {
        return _bind$8;
      }
      _de_issues_151 = _tmp;
    }
    const _bind$8 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "truncated");
    if (_bind$8 === undefined) {
    } else {
      const _Some = _bind$8;
      const __v = _Some;
      const _p = "truncated";
      const _bind$9 = _M0IPC14bool4BoolPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_149, _p));
      let _tmp;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp = _ok._0;
      } else {
        return _bind$9;
      }
      _de_truncated_157 = _tmp;
    }
  } else {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_149, "Expected object to deserialize Shipment"));
  }
  const _bind = _de_truncated_157;
  let _de_truncated_157$2;
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_149, "Missing field truncated"));
  } else {
    _de_truncated_157$2 = _bind;
  }
  const _bind$2 = _de_status_156;
  let _de_status_156$2;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_149, "Missing field status"));
  } else {
    const _Some = _bind$2;
    _de_status_156$2 = _Some;
  }
  const _bind$3 = _de_shipment_155;
  let _de_shipment_155$2;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_149, "Missing field shipment"));
  } else {
    const _Some = _bind$3;
    _de_shipment_155$2 = _Some;
  }
  const _bind$4 = _de_profile_154;
  let _de_profile_154$2;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_149, "Missing field profile"));
  } else {
    const _Some = _bind$4;
    _de_profile_154$2 = _Some;
  }
  const _bind$5 = _de_packages_153;
  let _de_packages_153$2;
  if (_bind$5 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_149, "Missing field packages"));
  } else {
    const _Some = _bind$5;
    _de_packages_153$2 = _Some;
  }
  const _bind$6 = _de_lines_152;
  let _de_lines_152$2;
  if (_bind$6 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_149, "Missing field lines"));
  } else {
    const _Some = _bind$6;
    _de_lines_152$2 = _Some;
  }
  const _bind$7 = _de_issues_151;
  let _de_issues_151$2;
  if (_bind$7 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_149, "Missing field issues"));
  } else {
    const _Some = _bind$7;
    _de_issues_151$2 = _Some;
  }
  const _bind$8 = _de_business_150;
  let _de_business_150$2;
  if (_bind$8 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_149, "Missing field business"));
  } else {
    const _Some = _bind$8;
    _de_business_150$2 = _Some;
  }
  return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons8ShipmentRPC14json15JsonDecodeErrorE2Ok(new _M0TP312dispatchlens9validator7cartons8Shipment(_de_profile_154$2, _de_status_156$2, _de_business_150$2, _de_shipment_155$2, _de_packages_153$2, _de_lines_152$2, _de_issues_151$2, _de_truncated_157$2));
}
function _M0IP312dispatchlens9validator7cartons10ComparisonPC14json6ToJson8to__json(_x_144) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_144.schema;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "schema", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_144.profile;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "profile", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_144.shipment;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "shipment", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = _x_144.status;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "status", new _M0DTPC14json4Json6String(_p$4));
  const _bind$2 = _x_144.issue;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _$36$inner = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "issue", _M0IP312dispatchlens9validator7cartons7ProblemPC14json6ToJson8to__json(_$36$inner));
  }
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "rows", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP312dispatchlens9validator7cartons3RowE(_x_144.rows));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP312dispatchlens9validator7cartons4LinePC14json8FromJson10from__json(_x_109, _x_110) {
  let _de_raw_quantity_116 = undefined;
  let _de_qty_115 = undefined;
  let _de_line_114 = undefined;
  let _de_lin_113 = undefined;
  let _de_key_112 = undefined;
  let _de_cps_111 = undefined;
  if (_x_109.$tag === 6) {
    const _Object = _x_109;
    const __map = _Object._0;
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(__map, "cps");
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const __v = _Some;
      const _p = "cps";
      const _bind$2 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_110, _p));
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      _de_cps_111 = _tmp;
    }
    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "line");
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const __v = _Some;
      const _p = "line";
      const _bind$3 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_110, _p));
      let _tmp;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp = _ok._0;
      } else {
        return _bind$3;
      }
      _de_line_114 = _tmp;
    }
    const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "key");
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const __v = _Some;
      const _p = "key";
      const _bind$4 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_110, _p));
      let _tmp;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp = _ok._0;
      } else {
        return _bind$4;
      }
      _de_key_112 = _tmp;
    }
    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "raw_quantity");
    if (_bind$4 === undefined) {
    } else {
      const _Some = _bind$4;
      const __v = _Some;
      const _p = "raw_quantity";
      const _bind$5 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_110, _p));
      let _tmp;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp = _ok._0;
      } else {
        return _bind$5;
      }
      _de_raw_quantity_116 = _tmp;
    }
    const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "lin");
    if (_bind$5 === undefined) {
    } else {
      const _Some = _bind$5;
      const __v = _Some;
      const _bind$6 = new _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok(__v);
      let _tmp;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp = _ok._0;
      } else {
        return _bind$6;
      }
      _de_lin_113 = _tmp;
    }
    const _bind$6 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "qty");
    if (_bind$6 === undefined) {
    } else {
      const _Some = _bind$6;
      const __v = _Some;
      const _bind$7 = new _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok(__v);
      let _tmp;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp = _ok._0;
      } else {
        return _bind$7;
      }
      _de_qty_115 = _tmp;
    }
  } else {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_110, "Expected object to deserialize Line"));
  }
  const _bind = _de_raw_quantity_116;
  let _de_raw_quantity_116$2;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_110, "Missing field raw_quantity"));
  } else {
    const _Some = _bind;
    _de_raw_quantity_116$2 = _Some;
  }
  const _bind$2 = _de_qty_115;
  let _de_qty_115$2;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_110, "Missing field qty"));
  } else {
    const _Some = _bind$2;
    _de_qty_115$2 = _Some;
  }
  const _bind$3 = _de_line_114;
  let _de_line_114$2;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_110, "Missing field line"));
  } else {
    const _Some = _bind$3;
    _de_line_114$2 = _Some;
  }
  const _bind$4 = _de_lin_113;
  let _de_lin_113$2;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_110, "Missing field lin"));
  } else {
    const _Some = _bind$4;
    _de_lin_113$2 = _Some;
  }
  const _bind$5 = _de_key_112;
  let _de_key_112$2;
  if (_bind$5 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_110, "Missing field key"));
  } else {
    const _Some = _bind$5;
    _de_key_112$2 = _Some;
  }
  const _bind$6 = _de_cps_111;
  let _de_cps_111$2;
  if (_bind$6 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_110, "Missing field cps"));
  } else {
    const _Some = _bind$6;
    _de_cps_111$2 = _Some;
  }
  return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons4LineRPC14json15JsonDecodeErrorE2Ok(new _M0TP312dispatchlens9validator7cartons4Line(_de_cps_111$2, _de_line_114$2, _de_key_112$2, _de_raw_quantity_116$2, _de_lin_113$2, _de_qty_115$2));
}
function _M0IP312dispatchlens9validator7cartons4LinePC14json6ToJson8to__json(_x_106) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_106.cps;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cps", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_106.line;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "line", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_106.key;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "key", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = _x_106.raw_quantity;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "raw_quantity", new _M0DTPC14json4Json6String(_p$4));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "lin", _x_106.lin);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "qty", _x_106.qty);
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP312dispatchlens9validator7cartons9BaseIssuePC14json8FromJson10from__json(_x_81, _x_82) {
  let _de_zh_86 = undefined;
  let _de_source_85 = _M0DTPC16option6OptionGORPC14json4JsonE4None__;
  let _de_en_84 = undefined;
  let _de_code_83 = undefined;
  if (_x_81.$tag === 6) {
    const _Object = _x_81;
    const __map = _Object._0;
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(__map, "code");
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const __v = _Some;
      const _p = "code";
      const _bind$2 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_82, _p));
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      _de_code_83 = _tmp;
    }
    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "zh");
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const __v = _Some;
      const _p = "zh";
      const _bind$3 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_82, _p));
      let _tmp;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp = _ok._0;
      } else {
        return _bind$3;
      }
      _de_zh_86 = _tmp;
    }
    const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "en");
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const __v = _Some;
      const _p = "en";
      const _bind$4 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_82, _p));
      let _tmp;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp = _ok._0;
      } else {
        return _bind$4;
      }
      _de_en_84 = _tmp;
    }
    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "source");
    if (_bind$4 === undefined) {
    } else {
      const _Some = _bind$4;
      const __v = _Some;
      const _bind$5 = new _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok(__v);
      let _tmp;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp = _ok._0;
      } else {
        return _bind$5;
      }
      _de_source_85 = new _M0DTPC16option6OptionGORPC14json4JsonE4Some(_tmp);
    }
  } else {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons9BaseIssueRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_82, "Expected object to deserialize BaseIssue"));
  }
  const _bind = _de_zh_86;
  let _de_zh_86$2;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons9BaseIssueRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_82, "Missing field zh"));
  } else {
    const _Some = _bind;
    _de_zh_86$2 = _Some;
  }
  const _bind$2 = _de_source_85;
  let _de_source_85$2;
  if (_bind$2.$tag === 1) {
    const _Some = _bind$2;
    _de_source_85$2 = _Some._0;
  } else {
    _de_source_85$2 = undefined;
  }
  const _bind$3 = _de_en_84;
  let _de_en_84$2;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons9BaseIssueRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_82, "Missing field en"));
  } else {
    const _Some = _bind$3;
    _de_en_84$2 = _Some;
  }
  const _bind$4 = _de_code_83;
  let _de_code_83$2;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons9BaseIssueRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_82, "Missing field code"));
  } else {
    const _Some = _bind$4;
    _de_code_83$2 = _Some;
  }
  return new _M0DTPC16result6ResultGRP312dispatchlens9validator7cartons9BaseIssueRPC14json15JsonDecodeErrorE2Ok(new _M0TP312dispatchlens9validator7cartons9BaseIssue(_de_code_83$2, _de_zh_86$2, _de_en_84$2, _de_source_85$2));
}
function _M0MP312dispatchlens9validator7cartons10Comparison4stop(self, status, code, zh, en, row, first, source) {
  self.status = status;
  self.issue = new _M0TP312dispatchlens9validator7cartons7Problem(code, zh, en, row, first, source);
  _M0MPC15array5Array5clearGRP212dispatchlens9validator7PackageE(self.rows);
}
function _M0FP312dispatchlens9validator7cartons5token(s, max) {
  if (s === "" || s.length > max) {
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
      if (!(_decoded_char >= 65 && _decoded_char <= 90 || (_decoded_char >= 48 && _decoded_char <= 57 || (_decoded_char === 45 || _decoded_char === 46)))) {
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
function _M0FP312dispatchlens9validator7cartons5milli(s) {
  let v = 0n;
  let digits = 0;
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
      _L$2: {
        if (_decoded_char === 46 && (digits > 0 && places < 0)) {
          places = 0;
          break _L$2;
        }
        if (_decoded_char < 48 || (_decoded_char > 57 || (digits >= 15 || places >= 3))) {
          return undefined;
        }
        v = BigInt.asUintN(64, BigInt.asUintN(64, v * 10n) + BigInt.asUintN(64, BigInt(_decoded_char - 48 | 0)));
        digits = digits + 1 | 0;
        if (places >= 0) {
          places = places + 1 | 0;
        }
        break _L$2;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (places === 0 || BigInt.asUintN(64, v) === BigInt.asUintN(64, 0n)) {
    return undefined;
  }
  const _tmp$2 = v;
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
function _M0FP312dispatchlens9validator7cartons7decimal(v) {
  if (1000n === 0n) {
    $panic();
  }
  const whole = _M0MPC15int645Int6418to__string_2einner(BigInt.asUintN(64, BigInt.asIntN(64, v) / BigInt.asIntN(64, 1000n)), 10);
  if (1000n === 0n) {
    $panic();
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, v) % BigInt.asIntN(64, 1000n))) === BigInt.asUintN(64, 0n)) {
    return whole;
  }
  if (1000n === 0n) {
    $panic();
  }
  const _bind = _M0MPC15int645Int6418to__string_2einner(BigInt.asUintN(64, 1000n + BigInt.asUintN(64, BigInt.asIntN(64, v) % BigInt.asIntN(64, 1000n))), 10);
  const _bind$2 = _bind.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$2, 1);
  return `${whole}.${_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView17trim__end_2einner(new _M0TPC16string10StringView(_bind, _bind$3, _bind$2), _M0FP312dispatchlens9validator7cartons7decimalN6recordS4713))}`;
}
function _M0FP312dispatchlens9validator7cartons10group__for(groups, n, key) {
  return _M0MPB3Map13get__or__initGsRP312dispatchlens9validator7cartons5GroupE(groups, `${n.id}/${key}`, () => new _M0TP312dispatchlens9validator7cartons5Group(n, key, 0n, new _M0TPB5ArrayGRP312dispatchlens9validator7cartons4LineE([], 0), undefined, undefined));
}
function _M0FP312dispatchlens9validator7cartons7compare(r, doc, csv) {
  let _tmp;
  const _p = doc.status;
  const _p$2 = "passed";
  if (!(_p === _p$2)) {
    _tmp = true;
  } else {
    let _tmp$2;
    const _p$3 = doc.business;
    const _p$4 = "passed";
    if (!(_p$3 === _p$4)) {
      _tmp$2 = true;
    } else {
      let _tmp$3;
      if (doc.truncated) {
        _tmp$3 = true;
      } else {
        const _p$5 = doc.profile;
        const _p$6 = "DL-D96A/1";
        _tmp$3 = !(_p$5 === _p$6);
      }
      _tmp$2 = _tmp$3;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    const _bind = _M0MPC15array5Array3getGRP212dispatchlens9validator6SourceE(doc.issues, 0);
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _i = _Some;
      const _bind$2 = _i.code;
      const _bind$3 = _i.zh;
      const _bind$4 = _i.en;
      const _bind$5 = _i.source;
      const _bind$6 = undefined;
      const _bind$7 = undefined;
      r.issue = new _M0TP312dispatchlens9validator7cartons7Problem(_bind$2, _bind$3, _bind$4, _bind$6, _bind$7, _bind$5);
      return undefined;
    }
    return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "not_checked", "BASE", "基础报文未通过", "Source check incomplete", undefined, undefined, undefined);
  }
  if (csv.length > 262144 || _M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(csv, 0, csv.length), false).length > 262144) {
    return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unsupported", "PLAN_SIZE", "计划超过 256 KiB", "Plan exceeds 256 KiB", undefined, undefined, undefined);
  }
  const _bind = [];
  const nodes = _M0MPB3Map3MapGsRP312dispatchlens9validator7cartons4NodeE(new _M0TPB9ArrayViewGUsRP312dispatchlens9validator7cartons4NodeEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const parents = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
  const _bind$3 = doc.packages;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const n = _bind$5[_];
      _M0MPB3Map3setGsRP312dispatchlens9validator7cartons4NodeE(nodes, n.id, n);
      const _p$3 = n.parent;
      const _p$4 = "";
      if (!(_p$3 === _p$4)) {
        _M0MPB3Map3setGsbE(parents, n.parent, true);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$6 = [];
  const groups = _M0MPB3Map3MapGsRP312dispatchlens9validator7cartons5GroupE(new _M0TPB9ArrayViewGUsRP312dispatchlens9validator7cartons5GroupEE(_bind$6, 0, 0), undefined);
  const _bind$7 = doc.lines;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const l = _bind$9[_];
      const node = _M0MPB3Map2atGsRP312dispatchlens9validator7cartons4NodeE(nodes, l.cps);
      const _p$3 = node.package_type;
      const _p$4 = "CT";
      if (!(_p$3 === _p$4)) {
        return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unsupported", "LEAF_TYPE", "只支持由叶箱 CT 承载的商品", "Only leaf CT cartons may carry items", undefined, undefined, node.pac);
      }
      const g = _M0FP312dispatchlens9validator7cartons10group__for(groups, node, l.key);
      _L: {
        _L$2: {
          const _bind$10 = _M0FP312dispatchlens9validator7cartons5milli(_M0MPC16string6String7replace(l.raw_quantity, _M0FP312dispatchlens9validator7cartons7compareN6recordS4722, _M0FP312dispatchlens9validator7cartons7compareN6recordS4723));
          if (_bind$10 === undefined) {
            break _L$2;
          } else {
            const _Some = _bind$10;
            const _q = _Some;
            if (BigInt.asIntN(64, g.actual) <= BigInt.asIntN(64, BigInt.asUintN(64, 9223372036854775807n - _q))) {
              g.actual = BigInt.asUintN(64, g.actual + _q);
              _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(g.lines, l);
            } else {
              break _L$2;
            }
          }
          break _L;
        }
        return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "not_checked", "BASE_QUANTITY", "无法精确复核数量", "Source quantity unavailable", undefined, undefined, l.qty);
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const records = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(_M0MPC16string6String12replace__all(csv, _M0FP312dispatchlens9validator7cartons7compareN6recordS4724, _M0FP312dispatchlens9validator7cartons7compareN6recordS4725), _M0FP312dispatchlens9validator7cartons7compareN6recordS4726));
  if (_M0MPC16string6String11has__suffix(csv, _M0FP312dispatchlens9validator7cartons7compareN6recordS4727)) {
    _M0MPC15array5Array3popGRPC16string10StringViewE(records);
  }
  let _tmp$4;
  if (records.len < 2) {
    _tmp$4 = true;
  } else {
    if (0 >= records.len) {
      $panic();
    }
    _tmp$4 = _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(records.buf[0], _M0FP312dispatchlens9validator7cartons7compareN6recordS4728);
  }
  if (_tmp$4) {
    return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unsupported", "PLAN_HEADER", "需固定六列表头和至少一行计划", "Expected six-column plan header and at least one row", _M0FP312dispatchlens9validator7cartons7compareN6constrS4729, undefined, undefined);
  }
  let _tmp$5 = 1;
  while (true) {
    const i = _tmp$5;
    if (i < records.len) {
      const row = i + 1 | 0;
      if (i < 0 || i >= records.len) {
        $panic();
      }
      const a = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPB4Iter3mapGRPC16string10StringViewsE(_M0MPC16string10StringView5split(records.buf[i], _M0FP312dispatchlens9validator7cartons7compareN6recordS4730), (v) => _M0MPC16string10StringView9to__owned(v)));
      let _tmp$6;
      if (a.len !== 6) {
        _tmp$6 = true;
      } else {
        let _tmp$7;
        if (0 >= a.len) {
          $panic();
        }
        if (!_M0FP312dispatchlens9validator7cartons5token(a.buf[0], 35)) {
          _tmp$7 = true;
        } else {
          let _tmp$8;
          if (1 >= a.len) {
            $panic();
          }
          if (!_M0FP312dispatchlens9validator7cartons5token(a.buf[1], 12)) {
            _tmp$8 = true;
          } else {
            let _tmp$9;
            const _tmp$10 = new _M0TPB5ArrayGsE(["SA", "BP", "EN"], 3);
            if (2 >= a.len) {
              $panic();
            }
            if (!_M0MPC15array5Array8containsGsE(_tmp$10, a.buf[2])) {
              _tmp$9 = true;
            } else {
              if (3 >= a.len) {
                $panic();
              }
              _tmp$9 = !_M0FP312dispatchlens9validator7cartons5token(a.buf[3], 35);
            }
            _tmp$8 = _tmp$9;
          }
          _tmp$7 = _tmp$8;
        }
        _tmp$6 = _tmp$7;
      }
      if (_tmp$6) {
        return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unsupported", "PLAN_FIELDS", "检查六列字段、标识及商品类型", "Check the six fields, identifiers and scheme", row, undefined, undefined);
      }
      if (0 >= a.len) {
        $panic();
      }
      const _p$3 = a.buf[0];
      const _p$4 = doc.shipment;
      if (!(_p$3 === _p$4)) {
        return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unknown", "PLAN_SHIPMENT", "批次与 BGM 不符", "Shipment differs from BGM", row, undefined, undefined);
      }
      if (1 >= a.len) {
        $panic();
      }
      const _bind$10 = _M0MPB3Map3getGsRP312dispatchlens9validator7cartons4NodeE(nodes, a.buf[1]);
      if (_bind$10 === undefined) {
        return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unknown", "PLAN_CPS", "报文未声明该 CPS 标识", "No such CPS identifier in this message", row, undefined, undefined);
      } else {
        const _Some = _bind$10;
        const _n = _Some;
        if (_n.parent === "") {
          return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unsupported", "PLAN_ROOT", "逻辑根不能作为箱号", "Logical root is not a carton", row, undefined, _n.cps);
        }
        const _p$5 = _n.package_type;
        const _p$6 = "CT";
        if (!(_p$5 === _p$6)) {
          return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unsupported", "PLAN_PALLET", "托盘不能作为叶箱", "A pallet is not a carton", row, undefined, _n.pac);
        }
        if (_M0MPB3Map8containsGsbE(parents, _n.id)) {
          return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unsupported", "PLAN_PARENT", "该箱仍有下级包装", "Only a leaf carton can be planned", row, undefined, _n.cps);
        }
        let _tmp$7;
        if (4 >= a.len) {
          $panic();
        }
        const _p$7 = a.buf[4];
        const _p$8 = "KGM";
        if (!(_p$7 === _p$8)) {
          if (4 >= a.len) {
            $panic();
          }
          const _p$9 = a.buf[4];
          const _p$10 = "PCE";
          _tmp$7 = !(_p$9 === _p$10);
        } else {
          _tmp$7 = false;
        }
        if (_tmp$7) {
          return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unsupported", "PLAN_UNIT", "单位限 PCE 或 KGM", "Use PCE or KGM", row, undefined, undefined);
        }
        _L: {
          _L$2: {
            if (5 >= a.len) {
              $panic();
            }
            const _bind$11 = _M0FP312dispatchlens9validator7cartons5milli(a.buf[5]);
            if (_bind$11 === undefined) {
              break _L$2;
            } else {
              const _Some$2 = _bind$11;
              const _v = _Some$2;
              _L$3: {
                if (4 >= a.len) {
                  $panic();
                }
                const _p$9 = a.buf[4];
                const _p$10 = "PCE";
                if (!(_p$9 === _p$10)) {
                  break _L$3;
                } else {
                  if (1000n === 0n) {
                    $panic();
                  }
                  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, _v) % BigInt.asIntN(64, 1000n))) === BigInt.asUintN(64, 0n)) {
                    break _L$3;
                  } else {
                    break _L$2;
                  }
                }
              }
              if (0 >= a.len) {
                $panic();
              }
              const _tmp$8 = a.buf[0];
              if (2 >= a.len) {
                $panic();
              }
              const _tmp$9 = a.buf[2];
              if (3 >= a.len) {
                $panic();
              }
              const _tmp$10 = a.buf[3];
              if (4 >= a.len) {
                $panic();
              }
              const key = `${_tmp$8}/${_tmp$9}:${_tmp$10}/${a.buf[4]}`;
              const g = _M0FP312dispatchlens9validator7cartons10group__for(groups, _n, key);
              const _bind$12 = g.row;
              if (_bind$12 === undefined) {
              } else {
                const _Some$3 = _bind$12;
                const _first = _Some$3;
                return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unknown", "PLAN_DUPLICATE", "箱内商品和单位的计划行重复", "Duplicate carton/item/unit key", row, _first, _n.cps);
              }
              g.row = row;
              g.expected = _v;
            }
            break _L;
          }
          return _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "unsupported", "PLAN_QUANTITY", "数量须为正，最多 15 位数字和 3 位小数，件数须为整数", "Positive quantity, up to 15 digits and 3 places, whole PCE only", row, undefined, undefined);
        }
      }
      _tmp$5 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  r.status = "passed";
  const _it = _M0MPB3Map6valuesGsRP212dispatchlens9validator4NodeE(groups);
  while (true) {
    const _bind$10 = _M0MPB4Iter4nextGUsiEE(_it);
    if (_bind$10 === undefined) {
      return;
    } else {
      const _Some = _bind$10;
      const _g = _Some;
      const v = _g.actual;
      let outcome;
      let delta;
      _L: {
        const _bind$11 = _g.expected;
        if (_bind$11 === undefined) {
          outcome = "UNLISTED";
          delta = undefined;
          break _L;
        } else {
          const _Some$2 = _bind$11;
          const _e = _Some$2;
          if (BigInt.asIntN(64, v) < BigInt.asIntN(64, _e)) {
            outcome = BigInt.asUintN(64, v) === BigInt.asUintN(64, 0n) ? "MISSING" : "SHORT";
            delta = `-${_M0FP312dispatchlens9validator7cartons7decimal(BigInt.asUintN(64, _e - v))}`;
            break _L;
          } else {
            if (BigInt.asIntN(64, v) > BigInt.asIntN(64, _e)) {
              outcome = "OVER";
              delta = `+${_M0FP312dispatchlens9validator7cartons7decimal(BigInt.asUintN(64, v - _e))}`;
              break _L;
            } else {
              outcome = "MATCH";
              delta = _M0FP312dispatchlens9validator7cartons7compareN6constrS4731;
              break _L;
            }
          }
        }
      }
      const _p$3 = "MATCH";
      if (!(outcome === _p$3)) {
        r.status = "failed";
      }
      _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(r.rows, new _M0TP312dispatchlens9validator7cartons3Row(_g.node.id, _g.key, _M0FP312dispatchlens9validator7cartons7decimal(v), _M0MPC16option6Option3mapGlsE(_g.expected, _M0FP312dispatchlens9validator7cartons7decimal), delta, outcome, _g.row, _g.node.cps, _g.node.pac, _g.lines));
      continue;
    }
  }
}
function _M0FP312dispatchlens9validator7cartons8location(j) {
  if (j.$tag === 6) {
    const _Object = j;
    const _m = _Object._0;
    const id = _M0MPC16option6Option10unwrap__orGzE(_M0MPC16option6Option3mapGRPC14json4JsonsE(_M0MPB3Map3getGsRPC14json4JsonE(_m, "segment"), (v) => _M0MPC14json4Json17stringify_2einner(v, false, 0, undefined)), "?");
    const a = _M0MPC16option6Option10unwrap__orGzE(_M0MPC16option6Option3mapGRPC14json4JsonsE(_M0MPB3Map3getGsRPC14json4JsonE(_m, "start"), (v) => _M0MPC14json4Json17stringify_2einner(v, false, 0, undefined)), "?");
    const b = _M0MPC16option6Option10unwrap__orGzE(_M0MPC16option6Option3mapGRPC14json4JsonsE(_M0MPB3Map3getGsRPC14json4JsonE(_m, "end"), (v) => _M0MPC14json4Json17stringify_2einner(v, false, 0, undefined)), "?");
    return `#${id} [${a},${b})`;
  } else {
    return "";
  }
}
function _M0FP312dispatchlens9validator7cartons12text__report(r, zh) {
  const parts = new _M0TPB5ArrayGsE([`${zh ? "逐箱计划核对" : "Carton plan"} · ${r.shipment} · ${r.status}`], 1);
  if (r.status === "not_requested") {
    _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(parts, zh ? "未提供逐箱计划，未核对各箱" : "No plan supplied. Cartons not compared.");
  }
  const _bind = r.issue;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _i = _Some;
    _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(parts, `${_i.code} ${zh ? _i.zh : _i.en}`);
    const _bind$2 = _i.source;
    if (_bind$2 === undefined) {
    } else {
      const _Some$2 = _bind$2;
      const _s = _Some$2;
      _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(parts, `EDI ${_M0FP312dispatchlens9validator7cartons8location(_s)}`);
    }
    const _bind$3 = _i.first_row;
    if (_bind$3 === undefined) {
    } else {
      const _Some$2 = _bind$3;
      const _n = _Some$2;
      _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(parts, `CSV #${_M0MPC13int3Int18to__string_2einner(_n, 10)}`);
    }
    const _bind$4 = _i.plan_row;
    if (_bind$4 === undefined) {
    } else {
      const _Some$2 = _bind$4;
      const _n = _Some$2;
      _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(parts, `CSV #${_M0MPC13int3Int18to__string_2einner(_n, 10)}`);
    }
  }
  const _bind$2 = r.rows;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const x = _bind$4[_];
      const _p = x.lines;
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP212dispatchlens9validator6SourceE(_p.len);
      const _p$3 = _p.len;
      const _p$4 = _p.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$5 = _tmp$2;
        if (_p$5 < _p$3) {
          const _p$6 = _p$4[_p$5];
          const _p$7 = _M0FP312dispatchlens9validator7cartons8location(_p$6.qty);
          _p$2.buf[_p$5] = _p$7;
          _tmp$2 = _p$5 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const refs = _M0MPC15array5Array4joinGsE(_p$2, _M0FP312dispatchlens9validator7cartons12text__reportN6recordS4808);
      const row = _M0MPC16option6Option10unwrap__orGzE(_M0MPC16option6Option3mapGisE(x.plan_row, (n) => _M0MPC13int3Int18to__string_2einner(n, 10)), "—");
      const want = _M0MPC16option6Option10unwrap__orGzE(x.expected, "—");
      const d = _M0MPC16option6Option10unwrap__orGzE(x.delta, "—");
      let values;
      if (zh) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$5 = "报文 ";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, x.actual);
        const _p$6 = " 计划 ";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, want);
        const _p$7 = " 差额 ";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, d);
        values = _string_builder.val;
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$5 = "advised ";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, x.actual);
        const _p$6 = " planned ";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, want);
        const _p$7 = " delta ";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, d);
        values = _string_builder.val;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "CPS ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, x.cps);
      const _p$6 = " ";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, x.key);
      const _p$7 = " ";
      _string_builder.val = `${_string_builder.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, values);
      const _p$8 = " ";
      _string_builder.val = `${_string_builder.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, x.outcome);
      const _p$9 = " CSV ";
      _string_builder.val = `${_string_builder.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, row);
      const _p$10 = " QTY ";
      _string_builder.val = `${_string_builder.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, refs);
      _M0MPC15array5Array4pushGRP210ShiChengxu11MoonEdifact10DiagnosticE(parts, _string_builder.val);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `${_M0MPC15array5Array4joinGsE(parts, _M0FP312dispatchlens9validator7cartons12text__reportN6recordS4809)}\n`;
}
function _M0FP312dispatchlens9validator7cartons14check__cartons(raw, csv, supplied, mode) {
  let doc;
  if (supplied) {
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FP212dispatchlens9validator5check(raw, "", false, "json");
        const _bind$2 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_bind, 0, _bind.length), 128, false, false);
        let _tmp;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        const _bind$3 = _M0FPC14json10from__jsonGRP312dispatchlens9validator7cartons8ShipmentE(_tmp, undefined);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          doc = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      doc = undefined;
    }
  } else {
    doc = undefined;
  }
  const r = new _M0TP312dispatchlens9validator7cartons10Comparison("dispatchlens-cartons/1", "DL-CT/1", _M0MPC16option6Option10unwrap__orGzE(_M0MPC16option6Option3mapGRP312dispatchlens9validator7cartons8ShipmentsE(doc, (x) => x.shipment), ""), "not_checked", undefined, new _M0TPB5ArrayGRP312dispatchlens9validator7cartons3RowE([], 0));
  if (!supplied) {
    r.status = "not_requested";
  } else {
    if (doc === undefined) {
      _M0MP312dispatchlens9validator7cartons10Comparison4stop(r, "not_checked", "BASE_FORMAT", "无法读取原报文报告", "Unable to read validator output", undefined, undefined, undefined);
    } else {
      const _Some = doc;
      const _value = _Some;
      _M0FP312dispatchlens9validator7cartons7compare(r, _value, csv);
    }
  }
  return mode === "json" ? _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP312dispatchlens9validator7cartons10ComparisonE(r), false, 0, undefined) : _M0FP312dispatchlens9validator7cartons12text__report(r, mode === "zh");
}
export { _M0FP312dispatchlens9validator7cartons14check__cartons as checkCartons }
