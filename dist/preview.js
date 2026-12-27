var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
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
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGyE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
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
function _M0TPB5ArrayGRP312dispatchlens9validator7preview12SegmentRangeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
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
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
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
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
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
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP312dispatchlens9validator7preview12SegmentRange(param0, param1, param2) {
  this.segment = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS326GyE = 0;
var _M0MPB4Iter4nextN6constrS327GyE = 0;
var _M0MPB4Iter4nextN6constrS334GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS335GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS344GyE = 0;
var _M0MPB4Iter4IterN6constrS350GUsRPC14json4JsonEE = 0;
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS986 = { _0: 1, _1: 0 };
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS987 = { _0: 2, _1: 0 };
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS988 = { _0: 3, _1: 0 };
var _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS989 = { _0: 3, _1: 1 };
var _M0FP312dispatchlens9validator7preview7previewN6recordS1083 = new _M0TP210ShiChengxu11MoonEdifact11ParseLimits(1048576, 20000, 4096, 32, 16, 40);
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
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS271(i) {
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
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS271((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS271((b % 16 | 0) & 255));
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
    self.size_hint = _M0MPB4Iter4nextN6constrS327GyE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS326GyE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS335GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS334GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGyE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS344GyE;
  }
  return new _M0TPB4IterGyE(f, size_hint$2);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS350GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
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
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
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
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP312dispatchlens9validator7preview12SegmentRangeE(len) {
  return new _M0TPB5ArrayGRP312dispatchlens9validator7preview12SegmentRangeE(new Array(len), len);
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
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGzbE(self, key, value) {
  _M0MPB3Map15set__with__hashGzbE(self, key, value, _M0IP016_24default__implPB4Hash4hashGzE(key));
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
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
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
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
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
function _M0FPC14json8to__jsonGRPB5ArrayGRP312dispatchlens9validator7preview12SegmentRangeEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP312dispatchlens9validator7preview12SegmentRangeE(value);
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
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP312dispatchlens9validator7preview12SegmentRangeE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP312dispatchlens9validator7preview12SegmentRangeE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP312dispatchlens9validator7preview12SegmentRangePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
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
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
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
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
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
  let _bind_buf = [_M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS986, _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS987, _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS988, _M0FP210ShiChengxu11MoonEdifact10check__unbN5tupleS989];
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
function _M0IP312dispatchlens9validator7preview12SegmentRangePC14json6ToJson8to__json(_x_6) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "segment", _M0IPC13int3IntPC14json6ToJson8to__json(_x_6.segment));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "start", _M0IPC13int3IntPC14json6ToJson8to__json(_x_6.start));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "end", _M0IPC13int3IntPC14json6ToJson8to__json(_x_6.end));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0FP312dispatchlens9validator7preview7preview(raw) {
  const result = _M0FP210ShiChengxu11MoonEdifact13parse_2einner(raw, _M0FP312dispatchlens9validator7preview7previewN6recordS1083);
  const _bind = result.document;
  if (_bind === undefined) {
    return "[]";
  } else {
    const _Some = _bind;
    const _doc = _Some;
    const _p = _doc.segments;
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP312dispatchlens9validator7preview12SegmentRangeE(_p.len);
    const _p$3 = _p.len;
    const _p$4 = _p.buf;
    let _tmp = 0;
    while (true) {
      const _p$5 = _tmp;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = new _M0TP312dispatchlens9validator7preview12SegmentRange(_p$6.index, _p$6.span.start, _p$6.span.end);
        _p$2.buf[_p$5] = _p$7;
        _tmp = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const refs = _p$2;
    return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRPB5ArrayGRP312dispatchlens9validator7preview12SegmentRangeEE(refs), false, 0, undefined);
  }
}
export { _M0FP312dispatchlens9validator7preview7preview as preview }
