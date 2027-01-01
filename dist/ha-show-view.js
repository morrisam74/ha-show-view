/* Echo Show View - dashboard strategy and setup wizard for Echo Show displays.
 *
 * Install from the Home Assistant Marketplace (category Dashboard), make a new
 * dashboard, open its raw configuration editor and paste:
 *
 *   strategy:
 *     type: custom:echo-show-view
 *
 * Built by tools/build_strategy.py - edit tools/strategy/src.js and the templates,
 * not dist/ha-show-view.js.
 */
const ESV_VERSION = '1.7.6';
const ESV_BUILD = '1.7.6+2eaff9b.1798821452';
// The dashboard and automation templates live in a separate file next to this one, so this
// file stays small: a slow device (an Echo Show) defines the strategy element within Home
// Assistant's few-second limit, and the big data loads while generate() runs.
let T = /*__TEMPLATES__*/null;
let esvTP = null;
function esvLoadT() {
  if (T) return Promise.resolve(T);
  if (!esvTP) {
    esvTP = (async () => {
      for (let i = 0; i < 4 && !T; i++) {
        try { const r = await fetch(ESV_BASE + 'ha-show-view-data.json?v=' + encodeURIComponent(ESV_BUILD)); if (r.ok) T = await r.json(); } catch (e) { /* retry */ }
        if (!T) await new Promise((res) => setTimeout(res, 1500 * (i + 1)));
      }
      esvTP = null;
      return T;
    })();
  }
  return esvTP;
}
const esvQRLib = (function () { // qrcode-generator 2.0.4 (MIT) by Kazuhiko Arase - https://github.com/kazuhikoarase/qrcode-generator
// Bundled into dist/ha-show-view.js by tools/build_strategy.py.
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();
 return typeof qrcode === 'function' ? qrcode : null; })();
let ESV_BASE = '/hacsfiles/ha-show-view/';
try { ESV_BASE = new URL('./', import.meta.url).pathname; } catch (e) { /* loaded without a module URL */ }

const CARDS = [
  ['button-card', 'button-card', 'Button Card'],
  ['layout-card', 'layout-card', 'Layout Card'],
  ['swipe-card', 'swipe-card', 'Swipe Card'],
  ['card-mod', 'card-mod', 'card-mod'],
];
const CAL_COLORS = ['#80deea', '#ffb74d', '#a5d6a7', '#ce93d8', '#f48fb1', '#fff59d', '#90caf9', '#bcaaa4'];
const HELPER_FIELDS = {
  input_text: ['min', 'max', 'initial', 'icon', 'mode', 'pattern'],
  input_select: ['options', 'initial', 'icon'],
  input_boolean: ['initial', 'icon'],
  input_button: ['icon'],
  timer: ['duration', 'icon', 'restore'],
};

const esvSlug = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const esvEsc = (x) => String(x == null ? '' : x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const esvPrefix = (slug) => 'echo_show_view_' + slug + '_';
const esvTitle = (objid) => objid.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
const esvList = (v) => (Array.isArray(v) ? v : String(v || '').split(/[\s,]+/)).map((x) => String(x).trim()).filter(Boolean);
const esvDash = () => (location.pathname.split('/')[1] || 'lovelace');

/* Is this browser the Echo's own screen? Jailbroken Echos (VACA app) are recognised by their browser.
   A stock Echo opens the dashboard in Silk with ?esv_device=1 once; that browser is then remembered for
   this dashboard (?esv_device=0 forgets it). Phones with the Home Assistant app never count. */
window.__esvIsDev = window.__esvIsDev || (() => {
  const ua = navigator.userAgent;
  if (/Home ?Assistant\//i.test(ua)) return false;
  if (/Echo Show|; wv\)/.test(ua)) return true;
  try {
    const k = 'esvDevice:' + (location.pathname.split('/')[1] || '');
    if (/[?&]esv_device=1\b/.test(location.search)) localStorage.setItem(k, '1');
    if (/[?&]esv_device=0\b/.test(location.search)) localStorage.removeItem(k);
    return localStorage.getItem(k) === '1';
  } catch (e) { return false; }
});
/* Moves the dashboard to another view. Uses View Assist when it is installed and knows this display;
   otherwise (Kiosk Satellite, stock Echo) it changes the view in the page itself, so no
   "action not found" error appears when View Assist isn't there. */
window.__esvVaNav = window.__esvVaNav || ((h, d) => {
  const p = (d && d.path) || '';
  const va = h && h.services && h.services.view_assist && h.services.view_assist.navigate && d && d.device && h.states[d.device];
  if (va) return h.callService('view_assist', 'navigate', d);
  try {
    if (p && location.pathname !== p) {
      history.pushState(null, '', p);
      window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false }, bubbles: true, composed: true }));
    }
  } catch (e) { /* ignore */ }
  return Promise.resolve();
});
const esvBrowser = (s) => (s && s.device) === 'browser';
const esvKiosk = (s) => (s && s.device) === 'kiosk';
/* Stock Echo: the Alexa routine that opens the dashboard, or '' to say "open Silk" instead. */
const esvRoutine = (s) => (s && s.reopen_method !== 'silk' && String(s.alexa_routine || '').trim()) || '';
/* Kiosk Satellite entities share one prefix, e.g. assist_satellite.kitchen_echo_assist_satellite -> kitchen_echo. */
const esvKioskBase = (sat) => String(sat || '').replace(/^assist_satellite\./, '').replace(/_assist_satellite$/, '');

/* Stock Echo (Silk): on the Echo's own screen, hide Home Assistant's header bar and sidebar on this
   dashboard, and switch Silk to full screen on the first tap (a browser only allows full screen
   after a touch, so the address bar stays until someone taps once). Other browsers are left alone. */
function esvStockChrome(dash) {
  window.__esvChromeDash = dash;
  if (window.__esvChromeOn) return;
  window.__esvChromeOn = 1;
  const css = {
    root: '.header{display:none!important} #view,hui-view-container{padding-top:0!important;min-height:100vh!important}',
    drawer: '.sidebar-shell{display:none!important;width:0!important} .app-content{padding-left:0!important;margin-left:0!important;width:100%!important}',
    main: 'ha-sidebar{display:none!important}',
  };
  const put = (sr, key, on) => {
    if (!sr) return;
    const old = sr.getElementById('esv-chrome');
    if (!on) { if (old) old.remove(); return; }
    if (old) return;
    const st = document.createElement('style'); st.id = 'esv-chrome'; st.textContent = css[key]; sr.appendChild(st);
  };
  const apply = () => { try {
    const on = window.__esvIsDev() && (location.pathname.split('/')[1] || '') === window.__esvChromeDash;
    // A page that can't scroll gives Silk no reason to slide its address bar back in on a downward swipe.
    let pg = document.getElementById('esv-chrome-page');
    if (on && !pg) { pg = document.createElement('style'); pg.id = 'esv-chrome-page'; pg.textContent = 'html,body{overscroll-behavior:none!important;overflow:hidden!important;height:100%!important;touch-action:pan-x pan-y!important}'; document.head.appendChild(pg); }
    if (!on && pg) pg.remove();
    const main = document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main');
    if (!main) return;
    put(main.shadowRoot, 'main', on);
    const dr = main.shadowRoot.querySelector('ha-drawer');
    put(dr && dr.shadowRoot, 'drawer', on);
    const lov = main.shadowRoot.querySelector('ha-panel-lovelace');
    const root = lov && lov.shadowRoot && lov.shadowRoot.querySelector('hui-root');
    put(root && root.shadowRoot, 'root', on);
  } catch (e) { /* ignore */ } };
  apply();
  setInterval(apply, 1500);
  window.addEventListener('location-changed', () => setTimeout(apply, 50));
  // A stock Echo moves away from Silk (to its own screensaver or home screen) when nothing is
  // "playing". A looping silent sound keeps it on the dashboard, the same idea as Keep Silk Open.
  // Browsers only start sound after a touch, so the first tap starts it if loading didn't.
  const keep = () => { try {
    const on = window.__esvIsDev() && (location.pathname.split('/')[1] || '') === window.__esvChromeDash;
    let a = window.__esvKeepAwake;
    if (!on) { if (a && !a.paused) a.pause(); return; }
    if (!a) {
      // Two seconds of silence as a WAV made in the page (8 kHz, 8-bit mono), so no extra file is needed.
      const n = 16000, b = new ArrayBuffer(44 + n), v = new DataView(b);
      const w = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
      new Uint8Array(b, 44).fill(128);
      a = window.__esvKeepAwake = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
      a.loop = true;
    }
    if (a.paused) { const p = a.play(); if (p && p.catch) p.catch(() => null); }
  } catch (e) { /* ignore */ } };
  keep();
  setInterval(keep, 30000);
  const full = () => { try {
    keep();
    if (!window.__esvIsDev() || (location.pathname.split('/')[1] || '') !== window.__esvChromeDash) return;
    const d = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    const r = d.requestFullscreen ? d.requestFullscreen({ navigationUI: 'hide' }) : (d.webkitRequestFullscreen && d.webkitRequestFullscreen());
    if (r && r.catch) r.catch(() => null);
  } catch (e) { /* ignore */ } };
  document.addEventListener('pointerdown', full, true);
  document.addEventListener('touchend', full, true);
}

/* Recipe sharing for guests: each Echo's QR code opens share.html with that Echo's share key. */
function esvBaseUrl(hass) {
  const u = (hass && hass.auth && hass.auth.data && hass.auth.data.hassUrl) || location.origin;
  return String(u).replace(/\/$/, '');
}
function esvShareUrl(s, hass, base) {
  if (!s || !s.webhook_id) return '';
  return (base || s.share_base || esvBaseUrl(hass)) + ESV_BASE + 'share.html?k=' + encodeURIComponent(s.webhook_id) + '&n=' + encodeURIComponent(s.label || '') + '&v=' + ESV_BUILD.split('.').pop();
}
function esvQRSvg(text) {
  if (!esvQRLib || !text) return '';
  const q = esvQRLib(0, 'M'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 4, margin: 3, scalable: true }).replace('<svg ', '<svg style="width:100%;height:100%;display:block;background:#fff;border-radius:12px" ');
}
function esvShowQR(s, hass, mode) {
  const setup = mode === 'setup';
  const url = esvShareUrl(s, hass) + (setup ? '#setup' : '');
  if (!url) return;
  let d = document.getElementById('esv-qr');
  if (d) d.remove();
  d = document.createElement('div');
  d.id = 'esv-qr';
  d.style.cssText = 'position:fixed;inset:0;z-index:2147483200;background:rgba(10,8,6,.88);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;gap:4vw;padding:0 4vw;box-sizing:border-box;color:#fff;font-family:-apple-system,Roboto,sans-serif';
  // Recent recipes (newest first): tap one to bring it back; scan the code to send a new one.
  const P = esvPrefix(s.slug);
  const recent = setup ? [] : ((((hass && hass.states && hass.states['sensor.' + P + 'recipe_history']) || {}).attributes || {}).recent || []).filter((r) => r && /^https?:\/\//.test(r.url || '') && String(r.url).length <= 255).slice(0, 5);
  // No list yet (new install, or the list is still loading): offer at least the last recipe.
  if (!setup && !recent.length) { const lu = ((hass && hass.states && hass.states['input_text.' + P + 'recipe_url']) || {}).state || ''; const ra = ((hass && hass.states && hass.states['sensor.' + P + 'recipe']) || {}).attributes || {}; if (/^https?:\/\//.test(lu)) recent.push({ url: lu, title: (ra.url && String(ra.url).split('#')[0] === lu.split('#')[0] && ra.title) || '', image: (ra.url && String(ra.url).split('#')[0] === lu.split('#')[0] && ra.image) || '', source: '' }); }
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nice = (r) => { if (r.title) return r.title; try { return 'Recipe from ' + new URL(r.url).hostname.replace(/^www\./, ''); } catch (e) { return 'Recipe'; } };
  const list = recent.length ? '<div style="font-size:2.6vh;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.6;margin:3.4vh 0 1.4vh">Recent recipes</div>'
    + recent.map((r, i) => '<div data-esvrecent="' + i + '" style="display:flex;align-items:center;gap:2vh;padding:1.2vh 1.6vh;margin-bottom:1.2vh;border-radius:2vh;cursor:pointer;background:' + (i === 0 ? 'rgba(255,183,77,.22);border:1px solid rgba(255,183,77,.55)' : 'rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14)') + '">'
      + (r.image ? '<div style="flex:none;width:9vh;height:9vh;border-radius:1.4vh;background:center/cover no-repeat url(&quot;' + esc(r.image) + '&quot;)"></div>' : '<div style="flex:none;width:9vh;height:9vh;border-radius:1.4vh;background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center"><ha-icon icon="mdi:chef-hat" style="--mdc-icon-size:4.4vh"></ha-icon></div>')
      + '<div style="min-width:0;flex:1;pointer-events:none"><div style="font-size:2.8vh;font-weight:700;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">' + esc(nice(r)) + '</div><div style="font-size:2.2vh;opacity:.65;margin-top:.4vh">' + (i === 0 ? 'Last recipe' : esc(r.source || '')) + '</div></div>'
      + '<ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:4vh;opacity:.7;pointer-events:none"></ha-icon></div>').join('') : '';
  d.innerHTML = '<div style="flex:none;width:' + (recent.length ? '50vh' : '62vh') + ';height:' + (recent.length ? '50vh' : '62vh') + ';padding:1.4vh;background:#fff;border-radius:2.4vh;box-shadow:0 2vh 6vh rgba(0,0,0,.5)">' + esvQRSvg(url) + '</div>'
    + '<div style="' + (recent.length ? 'flex:1;max-width:58vw;' : 'max-width:40vw;') + 'min-width:0;max-height:92vh;overflow:hidden"><div style="font-size:' + (recent.length ? '4.4vh' : '5.2vh') + ';font-weight:700;line-height:1.15">' + (setup ? 'Set up your phone' : (recent.length ? 'Scan to send a recipe' : 'Send a recipe<br>to this Echo')) + '</div>'
    + '<div style="font-size:' + (recent.length ? '2.6vh' : '3vh') + ';line-height:1.5;margin-top:' + (recent.length ? '1.4vh' : '2.4vh') + ';opacity:.85">' + (setup ? '1. Scan with your phone\u2019s camera<br>2. Follow the iPhone or Android steps<br>3. On any recipe, tap <b>Send to Echo</b>' : (recent.length ? 'Scan with your phone\u2019s camera, paste the link and tap Send. Or bring back one of these:' : '1. Scan with your phone\u2019s camera<br>2. Paste the recipe\u2019s link<br>3. Tap Send')) + '</div>'
    + list
    + '<div style="font-size:2.2vh;margin-top:' + (recent.length ? '1.6vh' : '3vh') + ';opacity:.55">Works on this home\u2019s Wi-Fi. Tap anywhere else to close.</div></div>';
  ['touchstart', 'touchmove'].forEach((ev) => d.addEventListener(ev, (e) => e.stopPropagation(), { passive: true }));
  d.addEventListener('pointerup', (e) => {
    e.stopPropagation();
    const row = e.target.closest && e.target.closest('[data-esvrecent]');
    if (row) {
      const r = recent[+row.dataset.esvrecent]; const h = document.querySelector('home-assistant').hass;
      row.style.background = 'rgba(255,183,77,.45)';
      if (r && h) {
        const ob = 'input_boolean.' + P + 'recipe_open';
        h.callService('input_boolean', 'turn_off', { entity_id: ob })
          .then(() => h.callService('input_text', 'set_value', { entity_id: 'input_text.' + P + 'recipe_url', value: r.url }))
          .then(() => { h.callService('pyscript', 'echo_show_view_fetch_recipe', { url: r.url, sensor: 'sensor.' + P + 'recipe' }).catch(() => {}); return h.callService('input_boolean', 'turn_on', { entity_id: ob }); })
          .catch(() => {});
      }
    }
    d.remove();
  }, true);
  document.body.appendChild(d);
  const ru = 'input_text.' + esvPrefix(s.slug) + 'recipe_url';
  const rs = 'sensor.' + esvPrefix(s.slug) + 'recipe';
  d.__esvRecipeSig = (st) => ((st[ru] || {}).last_changed || '') + '|' + ((st[rs] || {}).last_updated || '');
  d.__esvRecipe = d.__esvRecipeSig((hass && hass.states) || {});
  window.__echoLast = Date.now();
  clearTimeout(window.__esvQRT);
  window.__esvQRT = setTimeout(() => { if (d.isConnected) d.remove(); }, 180000);
}

/* Entity ids in the templates use echo_show_view_<thing>; each Echo gets echo_show_view_<slug>_<thing>. */
function esvRename(text, P) {
  return text.replace(/\b(input_text|input_select|input_boolean|input_button|timer|sensor|automation)\.echo_show_view_/g, (m, d) => d + '.' + P);
}

function esvValues(s, hass) {
  const ma = s.music_player;
  const son = s.sonos_player || 'media_player.none';
  const grp = s.sonos_group || 'media_player.none';
  let tfn;
  let sjs = '';
  if ((s.music_mode || 'echo') === 'sonos') {
    tfn = T.sonosTarget.split('@@MA@@').join(ma).split('@@ROOM@@').join(son);
    sjs = T.sonosJs.split('["@@SPK@@"]').join(JSON.stringify(esvList(s.sonos_speakers))).split('@@ROOM@@').join(son);
  } else {
    tfn = T.target.split('@@MA@@').join(ma).split('@@SON@@').join(son).split('@@GRP@@').join(grp);
  }
  const hassUrl = ((hass && hass.auth && hass.auth.data && hass.auth.data.hassUrl) || location.origin).replace(/\/$/, '');
  const cams = esvList(s.cameras);
  return [
    ['__TARGET_FN_Q__', tfn],
    ['__TARGET_FN__', tfn],
    ['__SONOS_JS__', sjs],
    ...(esvKiosk(s) ? [
      // Kiosk Satellite (ESPHome) has its own names for what the VACA app provided.
      ['assist_satellite.__VACA__', 'assist_satellite.' + s.kiosk + '_assist_satellite'],
      ['binary_sensor.__VACA___connected', 'binary_sensor.' + s.kiosk + '_connectivity'],
      ['button.__VACA___refresh', 'button.' + s.kiosk + '_reload_page'],
      ['sensor.__VACA___light_level', 'sensor.' + s.kiosk + '_ambient_light'],
      ['switch.__VACA___mute', 'switch.' + s.kiosk + '_vs_mute'],
      // The page Kiosk Satellite shows (a full address, so never equal to /<dash>/timer: the timer screen is always brought up).
      ['sensor.__VACA___current_path', 'sensor.' + s.kiosk + '_current_page'],
      ['number.__VACA___music_volume', 'number.esv_none_' + s.slug],
    ] : []),
    ['__VACA__', (esvKiosk(s) ? s.kiosk : s.vaca) || 'esv_none_' + s.slug],
    ['__VA_SENSOR__', (!esvKiosk(s) && s.va_sensor) || 'sensor.esv_none_' + s.slug],
    ['__MA_PLAYER__', ma],
    ['__WEATHER_CITY__', esvEsc(s.weather_city || 'My Location')],
    ['__WEATHER__', s.weather],
    ['__NIGHT_DIM__', ['0', '0.4', '0.6', '0.75', '0.85'].includes(String(s.night_dim == null ? '0.6' : s.night_dim)) ? String(s.night_dim == null ? '0.6' : s.night_dim) : '0.6'],
    ['__TEMP_SENSOR__', /^sensor\.[a-z0-9_]+$/.test(s.temp_sensor || '') ? s.temp_sensor : 'sensor.none'],
    ['__WEATHER_BACKUP__', (s.weather_backup && s.weather_backup !== s.weather) ? s.weather_backup : 'weather.none'],
    ['__CRIT3D_BASE__', ESV_BASE + 'critters3d/'],
    ['__CAMERA_CHOICES__', cams.join(',')],
    ['__CAMERA__', cams[0] || 'camera.none'],
    // Touch style: Silk (stock Echo) shows its address bar on vertical drags, so lists use buttons and taps there;
    // Kiosk Satellite and VACA Echos scroll and drag normally.
    ['__TOUCH_DRAG__', esvBrowser(s) ? '0' : '1'],
    ['__HOME_CLIMATE__', s.home_climate || ''],
    ['__HOME_CAMERA__', s.home_camera || ''],
    ['__HOME_BUTTONS__', JSON.stringify(esvList(s.home_buttons).slice(0, 10))],
    ['__HOME_AREAS__', JSON.stringify(esvList(s.home_areas))],
    ['__DASH__', s.dash || esvDash()],
    ['__WEBHOOK_ID__', s.webhook_id || 'echo-show-view-unset'],
    ['__CALENDARS__', JSON.stringify((s.calendars || []).map((c, i) => [c.entity, c.color || CAL_COLORS[i % CAL_COLORS.length], c.icon || 'mdi:calendar']))],
    ['__WAKE_MOTION__', JSON.stringify(esvList(s.wake_motion))],
    ['__SAVER_ENABLED__', s.screensaver === false ? 'false' : 'true'],
    ['__MUSIC_MODE__', s.music_mode || 'echo'],
    ['__SONOS_FAVORITES__', s.sonos_favorites || 'sensor.sonos_favorites'],
    ['__SONOS_PLAYER__', son],
    ['__SONOS_GROUP__', grp],
    ['__CLOCK_FONT__', s.clock_font || 'System'],
    ['__CLOCK_WEIGHT__', s.clock_weight || 'Regular'],
    ['__WALL__', '/local/echo-show-view/' + s.slug + '/'],
    ['__BG_SOURCE__', s.bg_source || '/config/www/echo-show-view/wallpapers'],
    ['__BG_ALBUM__', String(s.bg_album || '').trim().replace(/'/g, '')],
    ['__BG_CACHE__', '/config/www/echo-show-view/' + s.slug],
    ['__TIMER_SOUND__', hassUrl + ESV_BASE + 'sounds/echo_timer_alert_b.wav'],
    ['__DAILY_PICTURE__', s.daily_picture === false ? 'false' : 'true'],
    ['__BING_MARKET__', s.bing_market || 'en-US'],
    ['__ECHO_ID__', s.slug],
    ['__SHARE_DEFAULT__', s.android_share === false ? 'false' : 'true'],
    ['__BUILD__', ESV_BUILD],
    ['__LOCAL_ALARM__', esvKiosk(s) ? 'true' : 'false'],
    ['__CAM_FIT__', JSON.stringify(Object.fromEntries(Object.entries(s.camera_fit || {}).filter(([k, v]) => /^camera\./.test(k) && ['top', 'contain'].includes(v))))],
  ];
}

/* Fill a JSON-encoded template: every value is escaped for use inside a JSON string. */
function esvFill(obj, s, hass) {
  let text = esvRename(JSON.stringify(obj), esvPrefix(s.slug));
  for (const [k, v] of esvValues(s, hass)) text = text.split(k).join(JSON.stringify(String(v)).slice(1, -1));
  const left = text.match(/__[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*__/g);
  if (left) console.warn('Echo Show View: unfilled', [...new Set(left)]);
  return JSON.parse(text);
}

function esvSetupView(message) {
  return {
    path: 'setup', title: 'Setup', panel: true,
    cards: [{ type: 'custom:echo-show-view-setup', message: message || '' }],
  };
}

class EchoShowViewStrategy extends HTMLElement {
  static async generate(config, hass) {
    await esvLoadT();
    if (!T) return { views: [esvSetupView('The Echo Show View file did not load correctly. Reinstall it from the Marketplace.')] };
    const s = config || {};
    if (!(s.vaca || s.kiosk || esvBrowser(s)) || !s.slug || !s.installed) return { title: 'Echo Show View', views: [esvSetupView()] };
    if (esvBrowser(s)) esvStockChrome(esvDash());
    // The swipe card on screen. Home Assistant can keep a previous dashboard's page loaded but hidden,
    // so the first swipe card in the page is not always the one you're looking at.
    window.__esvSC = () => {
      const ok = (e) => { if (!e || !e.isConnected) return false; const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
      if (ok(window.__esvSCc)) return window.__esvSCc;
      const all = [];
      const walk = (r, d) => { if (!r || d > 18) return; if (r.querySelectorAll) { r.querySelectorAll('swipe-card').forEach((e) => all.push(e)); r.querySelectorAll('*').forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot, d + 1); }); } };
      walk(document, 0);
      window.__esvSCn = all.length;
      const v = all.find(ok);
      if (v) window.__esvSCc = v;
      return v || all[0] || null;
    };
    try {
      // Troubleshooting ping: set input_text.<prefix>viewport to "?" and the Echo answers with its status.
      if (!window.__esvPing) {
        window.__esvPing = 1;
        const errs = [];
        window.addEventListener('error', (ev) => errs.push(String(ev.message || '?').slice(0, 70) + '@' + String(ev.filename || '').split('/').pop().split('?')[0] + ':' + ev.lineno));
        const vpId = 'input_text.' + esvPrefix(s.slug) + 'viewport';
        setInterval(() => { try {
          const h = document.querySelector('home-assistant').hass;
          if (!h || (h.states[vpId] || {}).state !== '?' || !window.__esvIsDev()) return;
          // Only answer while the dashboard is actually on screen. A stock Echo keeps the Silk page running behind
          // Amazon's own screensaver/home screen; answering then would hide that Alexa took over, so the reopen
          // automation would never bring the dashboard back.
          if (document.visibilityState === 'hidden') return;
          const f = (k) => (window[k] ? 1 : 0);
          const fd = (r, sel, d = 0) => { if (!r || d > 16) return null; const x = r.querySelector && r.querySelector(sel); if (x) return x; for (const e of (r.querySelectorAll ? r.querySelectorAll('*') : [])) { if (e.shadowRoot) { const y = fd(e.shadowRoot, sel, d + 1); if (y) return y; } } return null; };
          const sc = window.__esvSC(); const sw = sc && sc.swiper;
          const hb = document.getElementById('echo-home-btn');
          const v = 'p=' + location.pathname + ' ua' + (window.__esvIsDev() ? 1 : 0) + (esvBrowser(s) ? 'b' : '') + ' vp' + f('__vpSent') + ' id' + f('__echoIdleOn') + ' sc' + f('__echoStartClock') + ' tf' + f('__echoTimerFace7') + ' sv' + f('__echoSaver1') + ' wd' + f('__echoWD')
            + ' on' + f('__saverOn') + (window.__esvSaverOv ? '(' + window.__esvSaverOv.style.display + '/' + window.__esvSaverOv.style.opacity + ')' : '') + ' hb' + (hb ? hb.style.display || 'set' : 0) + ' i' + (sw ? sw.activeIndex : '-') + '/' + (sw ? sw.slides.length : '-') + ' L' + (window.__echoLogical && sw ? window.__echoLogical(sw) : '-')
            + ' ts' + (window.__echoTimerSlide ? (window.__echoTimerSlide.isConnected ? 'c' : 'd') : 0) + ' sw' + (window.__esvSCn || '?') + ' g' + (window.__esvGen || 0) + ' t:' + (sw ? Array.from(sw.slides).map((x) => (x.tagName || '').toLowerCase().replace('hui-', '').replace('-card', '').slice(0, 6)).join(',') : '') + ' w' + innerWidth + 'x' + innerHeight + ' up' + Math.round(performance.now() / 1000) + ' tpl' + (window.__esvTpl || '-').split('.').pop() + '/' + ESV_BUILD.split('.').pop() + ' PH' + (window.__esvPH || 0) + ':' + (window.__esvPHr || '') + (window.__esvHB ? (window.__esvHB === hb ? '=' : '!') + window.__esvHB.style.display : '') + ' nHB' + document.querySelectorAll('#echo-home-btn').length + ' AP' + (window.__esvAP || 0) + ' SY' + (window.__esvSY || 0) + ':' + (window.__esvSYc || '') + (window.__esvFE ? ' FE:' + window.__esvFE.join(' | ') : '') + (window.__esvSaverErr ? ' sverr:' + window.__esvSaverErr : '') + (window.__esvAlarmErr ? ' alarm:' + window.__esvAlarmErr : '') + ' e:' + errs.slice(-2).join(' | ');
          h.callService('input_text', 'set_value', { entity_id: vpId, value: v.slice(0, 255) }).catch(() => null);
        } catch (x) { /* ignore */ } }, 3000);
      }
    } catch (e) { /* ignore */ }
    window.__esvGen = (window.__esvGen || 0) + 1;
    // Recipe share code: the Recipe page's QR button and the "show the recipe code" voice command.
    window.__esvShowQR = (mode) => esvShowQR(s, document.querySelector('home-assistant').hass, mode);
    // Small frosted QR button, bottom-right on every face of the Echo (the Recipe page has its own in the top bar).
    if (window.__esvQRBtn !== s.slug && window.__esvIsDev()) {
      window.__esvQRBtn = s.slug;
      const dashName = s.dash || esvDash();
      let qb = document.getElementById('esv-qr-btn');
      if (!qb) {
        qb = document.createElement('div');
        qb.id = 'esv-qr-btn';
        qb.style.cssText = 'position:fixed;right:2.4vw;bottom:3vh;z-index:2147481000;width:9vh;height:9vh;border-radius:50%;display:none;align-items:center;justify-content:center;background:rgba(18,18,24,.48);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.4);box-shadow:0 6px 22px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.25);color:#fff;cursor:pointer';
        qb.innerHTML = '<ha-icon icon="mdi:qrcode" style="--mdc-icon-size:4.6vh;display:flex"></ha-icon>';
        let xy = null;
        qb.addEventListener('pointerdown', (e) => { xy = [e.clientX, e.clientY]; e.stopPropagation(); }, true);
        qb.addEventListener('pointerup', (e) => { e.stopPropagation(); if (!xy || Math.hypot(e.clientX - xy[0], e.clientY - xy[1]) > 18) { xy = null; return; } xy = null; if (window.__esvShowQR) window.__esvShowQR(); }, true);
        ['click', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach((ev) => qb.addEventListener(ev, (e) => e.stopPropagation(), true));
        document.body.appendChild(qb);
      }
      // One watcher only: switching dashboards in the same page (e.g. a screen moved to its own dashboard) used to leave the
      // old watcher running, and the two fought over the button so it blinked.
      clearInterval(window.__esvQRBtnTimer);
      window.__esvQRBtnTimer = setInterval(() => { try {
        const show = location.pathname === '/' + dashName + '/echo-show' && window.__saverOn !== dashName && !document.getElementById('esv-qr');
        qb.style.display = show ? 'flex' : 'none';
      } catch (e) { /* ignore */ } }, 500);
    }
    if (window.__esvQRWatch !== s.slug) {
      window.__esvQRWatch = s.slug;
      const btn = 'input_button.' + esvPrefix(s.slug) + 'share_qr';
      let seen;
      clearInterval(window.__esvQRWatchTimer);
      window.__esvQRWatchTimer = setInterval(() => { try {
        if (location.pathname.split('/')[1] !== (s.dash || esvDash())) return;
        const st = document.querySelector('home-assistant').hass.states;
        // A new recipe arrived: open the Recipe page here too, in case View Assist's link to the screen is down.
        if (window.__esvIsDev()) {
          const ru = st['input_text.' + esvPrefix(s.slug) + 'recipe_url'] || {};
          const ro = (st['input_boolean.' + esvPrefix(s.slug) + 'recipe_open'] || {}).state;
          const sig = ru.last_changed || '';
          const target = '/' + (s.dash || esvDash()) + '/recipe';
          const openIt = (ms) => setTimeout(() => { if (location.pathname !== target) { history.pushState(null, '', target); window.dispatchEvent(new CustomEvent('location-changed')); } }, ms);
          if (window.__esvRecipeSeen === undefined) window.__esvRecipeSeen = sig;
          else if (sig !== window.__esvRecipeSeen) {
            window.__esvRecipeSeen = sig;
            if (ro === 'on' && location.pathname !== target) openIt(2500);
          }
          // "Show my last recipe" (voice, NFC tag or the Last recipe button) turns the recipe switch on
          // without a new link: open the Recipe page when the switch goes from off to on.
          if (window.__esvRecipeOpenWas === 'off' && ro === 'on' && location.pathname !== target) openIt(300);
          if (ro) window.__esvRecipeOpenWas = ro;
        }
        const qr = document.getElementById('esv-qr');
        if (qr && qr.__esvRecipeSig && qr.__esvRecipeSig(st) !== qr.__esvRecipe) qr.remove();
        const v = (st[btn] || {}).state;
        if (seen === undefined) { seen = v; return; }
        if (v !== seen) { seen = v; window.__esvShowQR(); }
      } catch (e) { /* ignore */ } }, 700);
    }
    const hb = ((hass && hass.states && hass.states['input_text.' + esvPrefix(s.slug) + 'home_buttons']) || {}).state;
    const sh = (hb && hb !== 'unknown' && hb !== 'unavailable') ? Object.assign({}, s, { home_buttons: hb.trim() ? hb.split(',').map((x) => x.trim()).filter(Boolean) : [] }) : s;
    const dash = esvFill(T.dash, sh, hass);
    esvHomeFace(dash, sh);
    // Start page: the page the Echo opens on and goes back to (home button, after the screensaver, when idle).
    const hasHome = !!(sh.home_climate || sh.home_camera || esvList(sh.home_buttons).length);
    // Dashboard page: another dashboard as the first page, left of the wallpapers. The pages after it keep
    // their usual numbers (0 = wallpapers, 1 = clock ...); this one is -1, and __esvLead is the shift.
    const extra = await esvDashFace(dash, s, hass);
    window.__esvLead = extra ? 1 : 0;
    window.__echoLogical = window.__echoLogical || ((sw) => sw.activeIndex - (window.__esvLead || 0));
    let sf = parseInt(s.start_page == null ? 1 : s.start_page, 10); if (!(sf >= (extra ? -1 : 0) && sf <= 6) || (sf === 6 && !hasHome)) sf = 1;
    window.__esvStartFace = sf;
    window.__esvFaces = 6 + (hasHome ? 1 : 0) + (extra ? 1 : 0);
    window.__esvStart = (sw) => { try { const removed = !!(sw && sw.slides && sw.slides.length < window.__esvFaces); const L = (window.__esvStartFace == null ? 1 : window.__esvStartFace); const i = ((removed && L >= 2) ? L - 1 : L) + (window.__esvLead || 0); return Math.max(0, Math.min(i, ((sw && sw.slides) ? sw.slides.length : 7) - 1)); } catch (e) { return 1 + (window.__esvLead || 0); } };
    const views = dash.views || [];
    // Administrators get a Setup tab (gear) so they can always find their way back; the Echos sign in as a
    // non-admin user and hide the top bar, so for them it stays a hidden subview.
    const admin = !!(hass && hass.user && hass.user.is_admin);
    views.push(Object.assign(esvSetupView(), admin ? { icon: 'mdi:cog' } : { subview: true }));
    return Object.assign({ title: s.label ? 'Echo Show - ' + s.label : 'Echo Show View', views }, extra && extra.templates ? { button_card_templates: extra.templates } : {});
  }
}
customElements.get('ll-strategy-dashboard-echo-show-view') || customElements.define('ll-strategy-dashboard-echo-show-view', EchoShowViewStrategy);

/* ------------------------------------------------------------------ setup wizard */
class EchoShowViewSetup extends HTMLElement {
  setConfig(c) { this._cfg = c || {}; }
  getCardSize() { return 12; }
  set hass(h) {
    this._hass = h;
    if (!this._started) { this._started = true; this._load(); }
  }

  async _load() {
    this.innerHTML = '<div style="padding:24px;font-family:var(--paper-font-body1_-_font-family, Roboto, sans-serif)">Loading setup…</div>';
    await esvLoadT();
    try {
      const r = await this._hass.callWS({ type: 'lovelace/config', url_path: esvDash() === 'lovelace' ? null : esvDash() });
      this._saved = (r && r.strategy) || {};
    } catch (e) { this._saved = {}; }
    try { const hb = (this._hass.states['input_text.' + esvPrefix(this._saved.slug) + 'home_buttons'] || {}).state; if (this._saved.slug && hb && hb !== 'unknown' && hb !== 'unavailable') this._saved.home_buttons = hb.trim() ? hb.split(',').map((x) => x.trim()).filter(Boolean) : []; } catch (e) { /* ignore */ }
    this._s = Object.assign({ cameras: [], calendars: [], clock_font: 'System', clock_weight: 'Regular', clock_24h: false,
      characters: 'Auto (by month)', screensaver: true, music_mode: 'echo', daily_picture: true, bing_market: 'en-US',
      bg_source: '/config/www/echo-show-view/wallpapers' }, this._saved);
    if (!this._s.installed && !this._s.device) this._s.device = 'kiosk';
    try { this._dashes = (await this._hass.callWS({ type: 'lovelace/dashboards/list' })).filter((d) => d.mode === 'storage' && !d.require_admin && d.url_path !== esvDash()).map((d) => [d.url_path, d.title]); } catch (e) { this._dashes = []; }
    await Promise.race([Promise.all(CARDS.map(([el]) => customElements.whenDefined(el))), new Promise((r) => setTimeout(r, 2500))]);
    this._render();
  }

  _echos() {
    const h = this._hass;
    return Object.values(h.entities || {})
      .filter((e) => e.platform === 'vaca' && e.entity_id.startsWith('assist_satellite.'))
      .map((e) => {
        const sat = e.entity_id;
        const va = Object.keys(h.states).find((id) => id.startsWith('sensor.') && (h.states[id].attributes || {}).mic_device === sat) || '';
        const dev = (h.devices || {})[e.device_id] || {};
        const vname = va ? String(h.states[va].attributes.friendly_name || '') : '';
        const label = (vname.includes(' - ') ? vname.split(' - ').pop() : (dev.name_by_user || dev.name || sat.split('.')[1])).replace(/^VACA[_ ]*/i, '');
        return { sat, vaca: sat.split('.')[1], va, label, name: vname || dev.name_by_user || dev.name || sat };
      });
  }

  _kiosks() {
    const h = this._hass;
    return Object.values(h.entities || {})
      .filter((e) => e.platform === 'esphome' && e.entity_id.startsWith('assist_satellite.'))
      .filter((e) => { const d = (h.devices || {})[e.device_id] || {}; return /kiosk/i.test(String(d.manufacturer || '') + ' ' + String(d.model || '')) || !!h.states['button.' + esvKioskBase(e.entity_id) + '_reload_page']; })
      .map((e) => {
        const dev = (h.devices || {})[e.device_id] || {};
        const name = dev.name_by_user || dev.name || e.entity_id;
        const label = String(name).replace(/[_ ]*echo$/i, '').replace(/_/g, ' ').trim() || name;
        return { kiosk: esvKioskBase(e.entity_id), sat: e.entity_id, label, name };
      });
  }

  _ids(domain) { return Object.keys(this._hass.states).filter((id) => id.startsWith(domain + '.')).sort(); }
  _fname(id) { const st = this._hass.states[id]; return (st && st.attributes.friendly_name) || id; }

  _render() {
    const h = this._hass;
    const s = this._s;
    const echos = this._echos();
    const kiosks = this._kiosks();
    const br = esvBrowser(s);
    const ks = esvKiosk(s);
    if (ks && !s.kiosk && kiosks.length === 1) this._pickKiosk(kiosks[0]);
    if (!br && !ks && !s.vaca && echos.length === 1) this._pick(echos[0]);
    const kind = br ? 'browser' : (ks ? 'kiosk' : 'vaca');
    // The kind is fixed after the first save, except that a VACA Echo may move to Kiosk Satellite.
    const kindLocked = s.installed && kind !== 'vaca';
    const missing = CARDS.filter(([el]) => !customElements.get(el));
    const pys = (h.services || {}).pyscript || {};
    const extras = !!(pys.echo_show_view_scan_wallpapers && pys.echo_show_view_fetch_recipe);
    this._filters = this._filters || {};
    const opt = (list, cur, blank) => (blank ? '<option value="">' + esvEsc(blank) + '</option>' : '') + list.map((v) => {
      const [val, lab] = Array.isArray(v) ? v : [v, v];
      return '<option value="' + esvEsc(val) + '"' + (val === cur ? ' selected' : '') + '>' + esvEsc(lab) + '</option>';
    }).join('');
    const ents = (d) => this._ids(d).map((id) => [id, this._fname(id) + '  (' + id + ')']);
    const SRC = { music_assistant: 'Music Assistant', sonos: 'Sonos', vaca: 'Echo speaker (VACA)', cast: 'Chromecast', alexa_media: 'Alexa (Alexa Media Player)' };
    const players = (platforms, cur) => this._ids('media_player').filter((id) => {
      const p = ((h.entities || {})[id] || {}).platform;
      return id === cur || (platforms.includes(p) && h.states[id].state !== 'unavailable');
    }).map((id) => {
      const p = ((h.entities || {})[id] || {}).platform;
      return [id, this._fname(id) + ' — ' + (SRC[p] || p || 'other') + '  (' + id + ')'];
    }).sort((a, b) => (a[0].includes(s.vaca || '#') ? -1 : 0) - (b[0].includes(s.vaca || '#') ? -1 : 0) || a[1].localeCompare(b[1]));

    /* ---- building blocks ---- */
    const sel = (k, list, cur, blank, extra) => '<select data-k="' + k + '"' + (extra || '') + '>' + opt(list, cur, blank) + '</select>';
    const txt = (k, val, ph, extra) => '<input type="text" data-k="' + k + '" value="' + esvEsc(val == null ? '' : val) + '"' + (ph ? ' placeholder="' + esvEsc(ph) + '"' : '') + (extra || '') + '>';
    const sw = (k, on) => '<label class="esv-sw"><input type="checkbox" data-k="' + k + '" data-bool="1"' + (on ? ' checked' : '') + '><span></span></label>';
    // A setting: title and help on the left, the control on the right (stacked on a narrow screen,
    // or always for wide controls such as lists).
    const row = (title, control, hint, wide) => '<div class="esv-row' + (wide ? ' wide' : '') + '"><div class="esv-lab"><div class="t">' + title + '</div>'
      + (hint ? '<div class="h">' + hint + '</div>' : '') + '</div><div class="esv-ctl">' + control + '</div></div>';
    const group = (title, body, icon) => '<div class="esv-group">' + (title ? '<div class="esv-gt">' + (icon ? '<ha-icon icon="' + icon + '"></ha-icon>' : '') + esvEsc(title) + '</div>' : '') + '<div class="esv-panel">' + body + '</div></div>';
    const note = (cls, icon, html) => '<div class="esv-note ' + cls + '"><ha-icon icon="' + icon + '"></ha-icon><div>' + html + '</div></div>';
    const checks = (name, items, chosen) => {
      const f = this._filters[name] || '';
      return '<div class="esv-list" data-listbox="' + name + '"><div class="esv-list-head">'
        + (items.length > 8 ? '<div class="esv-search sm"><ha-icon icon="mdi:magnify"></ha-icon><input type="text" data-filter="' + name + '" placeholder="Search ' + items.length + '…" value="' + esvEsc(f) + '"></div>' : '<div></div>')
        + '<span class="esv-count">' + chosen.length + ' selected</span></div>'
        + (items.length ? '<div class="esv-checks">' + items.map(([id, lab, sub]) => '<label class="esv-chk' + (chosen.includes(id) ? ' on' : '') + '" data-q="' + esvEsc((lab + ' ' + id + ' ' + (sub || '')).toLowerCase()) + '">'
          + '<input type="checkbox" data-list="' + name + '" value="' + esvEsc(id) + '"' + (chosen.includes(id) ? ' checked' : '') + '><span class="box"></span><span class="l">' + esvEsc(lab) + (sub ? '<small>' + esvEsc(sub) + '</small>' : '') + '</span></label>').join('') + '</div>'
          : '<div class="esv-empty">Nothing found in Home Assistant.</div>') + '</div>';
    };
    const entItems = (ids) => ids.map((id) => [id, this._fname(id), id]);
    const calIds = (s.calendars || []).map((c) => c.entity);
    const fonts = T.clockFonts.concat(s.clock_font && !T.clockFonts.includes(s.clock_font) ? [s.clock_font] : []);
    const echoCount = br ? 1 : (ks ? kiosks.length : echos.length);
    const chosenEcho = br ? (s.alexa_player ? this._fname(s.alexa_player) : '') : ks ? ((kiosks.find((e) => e.kiosk === s.kiosk) || {}).name || '') : ((echos.find((e) => e.vaca === s.vaca) || {}).name || '');
    const KINDS = [
      ['kiosk', 'mdi:cellphone-link', 'Kiosk Satellite', 'LineageOS Echo or Android screen with the Kiosk Satellite app. Recommended.'],
      ['browser', 'mdi:amazon-alexa', 'Stock Echo Show', 'Keeps Amazon\'s software. The dashboard runs in the Silk browser; Alexa stays the voice.'],
      ['vaca', 'mdi:tablet', 'VACA (legacy)', 'LineageOS Echo with the View Assist Companion App.'],
    ].filter(([v]) => !(s.installed && kind === 'vaca' && v === 'browser'));

    /* ---- pages ---- */
    const P = {};
    P.start = () => {
      const req = CARDS.map(([el, , name]) => {
        const ok = !!customElements.get(el);
        return '<div class="esv-stat"><span class="dot ' + (ok ? 'ok' : 'bad') + '"></span><div><div class="t">' + esvEsc(name) + '</div><div class="h">' + (ok ? 'Installed' : 'Missing: install from Marketplace') + '</div></div></div>';
      }).join('') + '<div class="esv-stat"><span class="dot ' + (extras ? 'ok' : 'warn') + '"></span><div><div class="t">Pyscript extras</div><div class="h">' + (extras ? 'Recipes, folders and daily picture ready' : 'Optional: see docs/EXTRAS.md') + '</div></div></div>';
      const summary = (icon, color, title, value, page) => '<button type="button" class="esv-sum" data-go="' + page + '"><span class="ic" style="--c:' + color + '"><ha-icon icon="' + icon + '"></ha-icon></span><div><div class="h">' + title + '</div><div class="t">' + (value ? esvEsc(value) : '<span class="muted">Not set</span>') + '</div></div><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></button>';
      return (s.installed ? ''
        : '<div class="esv-hero"><div class="esv-hero-ic"><ha-icon icon="mdi:tablet-dashboard"></ha-icon></div><div><h2>Let\'s set up your Echo</h2>'
          + '<p>A few questions and Echo Show View builds the dashboard, helpers and automations for you. You can change anything later from the gear tab on the dashboard.</p></div></div>'
          + '<div class="esv-steps">' + [['mdi:tablet-dashboard', 'Pick your Echo', 'Which screen, and what to call it'], ['mdi:music-note', 'Music and weather', 'The two things every page uses'], ['mdi:palette-outline', 'Make it yours', 'Home page, cameras, clock, backgrounds']].map(([ic, t, d], i) => '<div class="esv-step"><span class="n">' + (i + 1) + '</span><div><div class="t">' + t + '</div><div class="h">' + d + '</div></div></div>').join('') + '</div>')
        + (s.installed ? group('This Echo', '<div class="esv-sums">'
          + summary('mdi:tablet-dashboard', '#3fbf5f', 'Echo', (s.label || '') + (chosenEcho ? ' · ' + chosenEcho : ''), 'device')
          + summary('mdi:music-note', '#e8604c', 'Music', s.music_player ? this._fname(s.music_player) + (s.music_mode === 'sonos' ? ' · Sonos remote' : '') : '', 'music')
          + summary('mdi:weather-partly-cloudy', '#f2b705', 'Weather', s.weather ? this._fname(s.weather) + (s.temp_sensor ? ' · ' + this._fname(s.temp_sensor) : '') : '', 'weather')
          + summary('mdi:image-multiple-outline', '#4fa3e0', 'Backgrounds', s.bg_album ? 'Folder + online album' : (s.bg_source || ''), 'bg')
          + '</div>', 'mdi:tablet-dashboard') : '')
        + group('Requirements', '<div class="esv-stats">' + req + '</div>' + (missing.length ? note('bad', 'mdi:alert-circle-outline', 'Install the missing cards from <b>Settings → Marketplace</b> (Dashboard), then reload this page.') : ''), 'mdi:check-decagram-outline');
    };
    P.device = () => {
      const tiles = '<div class="esv-tiles">' + KINDS.map(([v, ic, t, d]) => '<button type="button" class="esv-tile' + (kind === v ? ' on' : '') + '" data-kind="' + v + '"' + (kindLocked && kind !== v ? ' disabled' : '') + '><ha-icon icon="' + ic + '"></ha-icon><div class="t">' + t + '</div><div class="h">' + d + '</div>' + (kind === v ? '<ha-icon class="tick" icon="mdi:check-circle"></ha-icon>' : '') + '</button>').join('') + '</div>'
        + '<div class="esv-hint-line">' + (br ? 'Home Assistant voice and the Echo app controls are not available on a stock Echo. See docs/STOCK_ECHO.md.'
          : ks ? 'Added to Home Assistant through ESPHome. Home Assistant is the voice assistant; no View Assist needed. See docs/KIOSK_SATELLITE.md.'
            : 'An installed VACA Echo can switch to Kiosk Satellite here and keep its settings.') + (kindLocked ? ' The kind is fixed after the first save.' : '') + '</div>';
      let which = '';
      if (ks) {
        which = (kiosks.length ? '' : note('bad', 'mdi:alert-circle-outline', 'No Kiosk Satellite devices found. Install the app on the Echo and add it in <b>Settings → Devices &amp; services</b> (ESPHome) first.'))
          + row('Echo Show', sel('kiosk', kiosks.map((e) => [e.kiosk, e.name + '  (' + e.sat + ')']), s.kiosk, 'Choose…'), 'Kiosk Satellite devices found in Home Assistant.');
      } else if (!br) {
        which = (echos.length ? '' : note('bad', 'mdi:alert-circle-outline', 'No VACA (View Assist Companion App) devices found. Add the Echo to Home Assistant first.'))
          + row('Echo Show', sel('vaca', echos.map((e) => [e.vaca, e.name]), s.vaca, 'Choose…'))
          + row('View Assist display', sel('va_sensor', this._ids('sensor').filter((id) => (h.states[id].attributes || {}).mic_device).map((id) => [id, this._fname(id)]), s.va_sensor, 'Choose…'));
      } else {
        which = row('This Echo in Alexa Media Player', sel('alexa_player', players(['alexa_media'], s.alexa_player), s.alexa_player, 'Choose…'), 'Needs the <b>Alexa Media Player</b> integration. Home Assistant uses it to bring the dashboard back when Alexa takes over the screen.');
      }
      const ident = row('Name', txt('label', s.label || '', 'Kitchen'), 'Used in helper and automation names.')
        + row('Short id', txt('slug', s.slug || '', 'kitchen', s.installed ? ' disabled' : ''), 'Entities become <code>…echo_show_view_' + esvEsc(s.slug || 'id') + '_…</code>' + (s.installed ? ' · fixed after the first save' : ''))
        + row('Sidebar icon', '<div class="esv-inline"><span class="esv-iconprev"><ha-icon id="esv-icon-prev" icon="' + esvEsc(s.icon || 'mdi:tablet-dashboard') + '"></ha-icon></span>' + txt('icon', s.icon || 'mdi:tablet-dashboard', 'mdi:tablet-dashboard') + '</div>', 'Any icon from <b>pictogrammers.com/library/mdi</b>, such as mdi:tablet, mdi:monitor-speaker or mdi:chef-hat.');
      const stock = br ? group('Keeping the dashboard on screen',
        row('Bring the dashboard back with', '<div class="esv-seg">' + [['silk', 'mdi:web', 'Say "open Silk"'], ['routine', 'mdi:play-box-multiple-outline', 'Alexa routine']].map(([v, ic, t]) => '<button type="button" data-seg="reopen_method" data-v="' + v + '" class="' + ((s.reopen_method || (s.alexa_routine ? 'routine' : 'silk')) === v ? 'on' : '') + '"><ha-icon icon="' + ic + '"></ha-icon>' + t + '</button>').join('') + '</div>',
          '<b>Alexa routine</b> (quiet): runs a routine you made in the Alexa app, so the Echo does not answer out loud. The simplest one is named <b>Silk</b> with the custom action "Open Silk Browser". <b>Say "open Silk"</b>: nothing to make, but Alexa answers "Here is Silk" every time. Both reopen the last page Silk showed, so open the address below in Silk once.')
        + ((s.reopen_method || (s.alexa_routine ? 'routine' : 'silk')) === 'routine' ? row('Alexa routine name', txt('alexa_routine', s.alexa_routine || '', 'Silk'), 'The routine\'s name as it appears in the Alexa app, not the phrase you say.') : '')
        + row('Dashboard address for Silk', '<div class="esv-inline"><input type="text" readonly id="esv-silkurl" value="' + esvEsc(esvBaseUrl(h) + '/' + esvDash() + '/echo-show?esv_device=1') + '"><button id="esv-copy-silk" type="button" class="esv-btn tonal">Copy</button></div>',
          'Open this once in Silk on the Echo (or in your routine). The <code>?esv_device=1</code> ending tells the dashboard it is on the Echo\'s own screen.', true)
        + row('Bring it back after', '<div class="esv-inline">' + txt('reopen_minutes', String(s.reopen_minutes || 3), '3') + '<span class="unit">minutes</span></div>', 'How long the Echo may show something else before the dashboard reopens. 0 = never.')
        + row('Room sensor', sel('presence_sensor', this._ids('binary_sensor').filter((id) => ['occupancy', 'motion', 'presence'].includes((h.states[id].attributes || {}).device_class)).map((id) => [id, this._fname(id) + '  (' + id + ')']), s.presence_sensor, 'None'), 'When someone walks in, and every hour while the room stays occupied, the Echo is told to open the dashboard. Skipped while a recipe, timer or music is playing.')
        + row('Active hours', '<div class="esv-trio"><label>Weekdays from<input type="time" data-k="active_weekday" value="' + esvEsc(s.active_weekday || '') + '"></label><label>Weekends from<input type="time" data-k="active_weekend" value="' + esvEsc(s.active_weekend || '') + '"></label><label>Until<input type="time" data-k="active_until" value="' + esvEsc(s.active_until || '') + '"></label></div>', 'Outside these hours Home Assistant leaves the Echo alone. Leave empty to run at any time.', true), 'mdi:refresh-auto') : '';
      return group('Kind of screen', tiles, 'mdi:devices') + group('Which one', which + ident, 'mdi:card-account-details-outline') + stock;
    };
    P.music = () => group('Player', row('Music player for this Echo', sel('music_player', players(br ? ['music_assistant', 'alexa_media'] : ks ? ['music_assistant'] : ['music_assistant', 'vaca'], s.music_player), s.music_player, 'Choose…'),
      br ? 'The Echo itself in <b>Alexa Media Player</b>, or a <b>Music Assistant</b> player.' : ks ? 'The Echo\'s own <b>Music Assistant</b> player, or another Music Assistant player in the room.' : 'Best: the Echo\'s own <b>Music Assistant</b> player. Voice "play …" and the music library need Music Assistant.')
      + row('Music mode', '<div class="esv-seg">' + [['echo', 'mdi:speaker', 'Echo speaker'], ['sonos', 'mdi:speaker-multiple', 'Sonos remote']].map(([v, ic, t]) => '<button type="button" data-seg="music_mode" data-v="' + v + '" class="' + (s.music_mode === v ? 'on' : '') + '"><ha-icon icon="' + ic + '"></ha-icon>' + t + '</button>').join('') + '</div>', 'Play on the Echo through Music Assistant, or use the Echo as a remote for your Sonos speakers.'), 'mdi:play-circle-outline')
      + (s.music_mode === 'sonos'
        ? group('Sonos', row('Sonos speaker in this room', sel('sonos_player', players(['sonos'], s.sonos_player), s.sonos_player, 'Choose…'))
          + row('Speakers in the Speakers panel', checks('sonos_speakers', entItems(this._ids('media_player').filter((id) => ((h.entities || {})[id] || {}).platform === 'sonos')), esvList(s.sonos_speakers)), 'Tick the speakers this Echo should list and group. Sonos in more than one home? Tick only this home\'s. None ticked = every Sonos speaker.', true)
          + row('Sonos favorites sensor', txt('sonos_favorites', s.sonos_favorites || 'sensor.sonos_favorites')), 'mdi:speaker-multiple')
        : group('Grouping', row('Speaker group', sel('sonos_group', players(['music_assistant'], s.sonos_group), s.sonos_group, 'None'), 'Optional. A Music Assistant group that includes this Echo.'), 'mdi:speaker-multiple'));
    P.weather = () => group('Forecast', row('Weather', sel('weather', ents('weather'), s.weather, 'Choose…'), 'The forecast on the clock and weather pages.')
      + row('Backup weather', sel('weather_backup', [['', 'None']].concat(ents('weather').filter((e) => e[0] !== s.weather)), s.weather_backup || '', null), 'Optional. Shown only while the main weather is unavailable.')
      + row('Town name shown', txt('weather_city', s.weather_city || '', 'My Location')), 'mdi:weather-partly-cloudy')
      + group('Right outside', row('Outdoor temperature sensor', sel('temp_sensor', [['', 'None']].concat(this._ids('sensor').filter((id) => ((h.states[id] || {}).attributes || {}).device_class === 'temperature').map((id) => [id, this._fname(id) + '  (' + id + ')'])), s.temp_sensor || '', null),
        'Optional. The current temperature comes from this sensor and keeps showing when the internet is down. A weather station on your network, like a Tempest hub, works best.'), 'mdi:thermometer');
    P.home = () => group('Home page', row('Thermostat', sel('home_climate', this._ids('climate').map((id) => [id, this._fname(id) + '  (' + id + ')']), s.home_climate, 'None'))
      + row('Camera', sel('home_camera', this._ids('camera').map((id) => [id, this._fname(id) + '  (' + id + ')']), s.home_camera, 'None'))
      + row('Buttons', checks('home_buttons', ['light', 'switch', 'fan', 'button', 'input_button', 'scene', 'script', 'lock', 'cover', 'input_boolean'].flatMap((d) => entItems(this._ids(d))), esvList(s.home_buttons)), 'Four fit beside a thermostat, more without one. Locks lock with a tap and unlock with a 1-second hold.', true)
      + row('Rooms the Echo\'s ✏️ picker offers', checks('home_areas', Object.values(h.areas || {}).sort((a, b) => a.name.localeCompare(b.name)).map((a) => [a.area_id, a.name]), esvList(s.home_areas)), 'None ticked = every room. Tick only this house\'s rooms so another home\'s devices stay off this Echo.', true), 'mdi:home-outline')
      + note('info', 'mdi:information-outline', 'The Home page comes after the weather page: a thermostat, a small clock, a camera and buttons. Leave everything empty for no Home page.');
    P.cameras = () => group('Cameras', row('Cameras you can pick', checks('cameras', entItems(this._ids('camera')), esvList(s.cameras)), 'The first one ticked shows first.', true)
      + (esvList(s.cameras).length ? row('How each camera fills its tile', esvList(s.cameras).map((id) => '<div class="esv-fit"><span>' + esvEsc(this._fname(id)) + '</span><select data-fit="' + esvEsc(id) + '">' + opt([['cover', 'Fill (crops to fit)'], ['top', 'Fill, keep the top'], ['contain', 'Whole picture']], (s.camera_fit || {})[id] || 'cover') + '</select></div>').join(''),
        '<b>Fill</b> crops to the tile. <b>Fill, keep the top</b> crops only from the bottom, for a tall doorbell that stamps its time at the top. <b>Whole picture</b> shows everything with black bars.', true) : ''), 'mdi:cctv')
      + group('Calendars', row('Calendars', checks('calendars', entItems(this._ids('calendar')), calIds), 'Shown with the weather.', true), 'mdi:calendar-month-outline');
    P.clock = () => group('Clock', row('Font', sel('clock_font', fonts, s.clock_font)) + row('Weight', '<div class="esv-seg">' + ['Thin', 'Regular', 'Bold'].map((v) => '<button type="button" data-seg="clock_weight" data-v="' + v + '" class="' + (s.clock_weight === v ? 'on' : '') + '">' + v + '</button>').join('') + '</div>')
      + row('24-hour clock', sw('clock_24h', !!s.clock_24h)) + row('Characters', sel('characters', T.charOptions, s.characters), 'The seasonal characters on the clock page.')
      + row('Dashboard page', sel('page_dash', this._dashes || [], s.page_dash || '', 'None'), 'Shows another of your dashboards as the first page, left of the wallpapers. It uses that dashboard\'s first view and works best with one that fills the screen. Its button can also make it the main page.')
      + row('Start page', sel('start_page', [['1', 'Clock']].concat(s.page_dash ? [['-1', 'Dashboard page']] : [], [['0', 'Wallpapers'], ['2', 'Timers'], ['3', 'Cameras'], ['4', 'Now playing'], ['5', 'Weather and calendar'], ['6', 'Home (thermostat and buttons)']]), String(s.start_page == null ? 1 : s.start_page)), 'Where the Echo opens and goes back to: the home button, waking up, and after a while on another page.'), 'mdi:clock-outline')
      + group('Dark room', row('Extra dimming when the room is dark', sel('night_dim', [['0', 'Off'], ['0.4', 'A little'], ['0.6', 'Medium'], ['0.75', 'Strong'], ['0.85', 'Darkest']], String(s.night_dim == null ? '0.6' : s.night_dim)),
        'Once the screen is at its lowest backlight, the dashboard darkens itself further when the Echo\'s light sensor reads 2 lux or less, and lifts as soon as the room brightens (5 lux), Hey Jarvis is said or a timer rings. Taps still work.'), 'mdi:weather-night')
      + group('Screensaver', row('Screensaver after 5 minutes', sw('screensaver', s.screensaver !== false))
        + row('Lights that wake it', txt('wake_lights', esvList(s.wake_lights).join(', '), 'e.g. light.kitchen, light.island'), 'Entity ids, comma separated.')
        + row('Buttons that wake it', txt('wake_events', esvList(s.wake_events).join(', '), 'e.g. event.doorbell'), 'Event entities.')
        + row('Motion sensors that wake it', txt('wake_motion', esvList(s.wake_motion).join(', '), 'e.g. binary_sensor.kitchen_motion')), 'mdi:sleep');
    P.bg = () => group('Pictures', row('Background folder', '<div class="esv-inline">' + txt('bg_source', s.bg_source) + '<button id="esv-check" type="button" class="esv-btn tonal"' + (extras ? '' : ' disabled') + '>Check</button></div><div id="esv-check-out" class="esv-out"></div>',
      'Any folder Home Assistant can read: <code>/config/www/…</code> or <code>/media/…</code>. Use <code>{month}</code>, <code>{mon}</code>, <code>{month_num}</code> or <code>{year}</code> to change with the calendar, e.g. <code>/media/{month}</code>. With a month folder, folders beside it named for the season (<b>Winter</b>, <b>Spring</b>, <b>Summer</b>, <b>Fall</b>), a coming holiday (<b>Christmas</b>, <b>Halloween</b>, <b>Thanksgiving</b>, <b>Fourth-of-July</b>, <b>Valentines</b>, <b>New-Year</b>, <b>Easter</b>…) or <b>Anytime</b> are shown too.', true)
      + row('Online album', '<div class="esv-inline">' + txt('bg_album', s.bg_album || '', 'https://photos.app.goo.gl/… or https://www.dropbox.com/scl/fo/…') + '<button id="esv-check-album" type="button" class="esv-btn tonal"' + (extras ? '' : ' disabled') + '>Check</button></div><div id="esv-check-album-out" class="esv-out"></div>',
        'Optional. A <b>Google Photos</b> shared album or <b>Dropbox</b> shared folder link. Downloaded about once an hour and kept for when the internet drops. Up to 300 pictures.', true)
      + (extras ? '' : note('warn', 'mdi:puzzle-outline', 'Folders, albums and the daily picture need the Pyscript extras (docs/EXTRAS.md).')), 'mdi:folder-image')
      + group('Daily picture and slideshow', row('Daily picture (Bing) as "Auto"', sw('daily_picture', s.daily_picture !== false)) + row('Picture region', txt('bing_market', s.bing_market || 'en-US'))
        + row('Wallpaper slideshow', sw('bg_slideshow', !!s.bg_slideshow), 'Can also be changed at the top of the Echo\'s wallpaper page.')
        + row('Change every', sel('bg_slideshow_minutes', [['1', '1 minute'], ['5', '5 minutes'], ['10', '10 minutes'], ['15', '15 minutes'], ['30', '30 minutes'], ['60', '1 hour']], String(s.bg_slideshow_minutes || '5'))), 'mdi:image-auto-adjust');
    P.share = () => (s.webhook_id
      ? group('From your phone', row('Share address (iPhone Shortcut)', '<div class="esv-inline"><input type="text" readonly id="esv-hook" value="' + esvEsc(((h.auth && h.auth.data && h.auth.data.hassUrl) || location.origin) + '/api/webhook/' + s.webhook_id) + '"><button id="esv-copy" type="button" class="esv-btn tonal">Copy</button></div>',
        'Use it in a Shortcut named after this Echo, e.g. "Show on ' + esvEsc(s.label || 'Echo') + '". Each Echo has its own address. Keep it private. See docs/PHONE_SHARING.md.', true), 'mdi:cellphone-arrow-down')
      + group('Guest QR code', '<div class="esv-qr"><div class="code">' + esvQRSvg(esvShareUrl(s, h)) + '</div><div><p>Guests scan this with their phone camera, paste a recipe link and tap Send. No app needed; they must be on your home Wi-Fi. It also shows on the Echo from the Recipe page\'s QR button, or say "show the recipe code".</p>'
        + '<button id="esv-print" type="button" class="esv-btn tonal"><ha-icon icon="mdi:printer-outline"></ha-icon>Print this code</button>'
        + (/\.local$/.test(new URL(esvBaseUrl(h)).hostname) ? note('warn', 'mdi:alert-outline', 'This page is open at a .local address, which many Android phones can\'t open. Open setup at your Home Assistant\'s IP address and save again for a code that works everywhere.') : '') + '</div></div>', 'mdi:qrcode')
      : note('info', 'mdi:information-outline', 'The share address and guest QR code appear here after the first save.'))
      + group('Android', row('"Share → Home Assistant" goes to this Echo', sw('android_share', s.android_share !== false), 'Only for phones with the Home Assistant app, whose share button doesn\'t say which Echo. Turn it on for one Echo only.'), 'mdi:android');

    const pages = [
      ['start', s.installed ? 'Overview' : 'Welcome', s.installed ? 'Status and quick links' : 'What happens next', 'mdi:view-dashboard-outline', '#18bcf2', 'requirements cards pyscript status'],
      ['device', 'Your Echo', 'Kind, name and icon', 'mdi:tablet-dashboard', '#3fbf5f', 'kiosk vaca stock silk alexa name id icon room sensor active hours'],
      ['music', 'Music', 'Player, Sonos and groups', 'mdi:music-note', '#e8604c', 'music player sonos speaker group favorites'],
      ['weather', 'Weather', 'Forecast and outdoor temperature', 'mdi:weather-partly-cloudy', '#f2b705', 'weather backup temperature town tempest'],
      ['home', 'Home page', 'Thermostat, camera and buttons', 'mdi:home-outline', '#5da3a6', 'home thermostat climate buttons rooms areas'],
      ['cameras', 'Cameras & calendars', 'What the camera and calendar pages show', 'mdi:cctv', '#7e8ce0', 'cameras fit calendars'],
      ['clock', 'Clock & screensaver', 'Font, start page, what wakes it', 'mdi:clock-outline', '#b07cd8', 'clock font weight 24 characters start page screensaver wake lights motion'],
      ['bg', 'Backgrounds', 'Folder, online album, daily picture', 'mdi:image-multiple-outline', '#4fa3e0', 'background wallpaper folder album google photos dropbox bing slideshow'],
      ['share', 'Recipe sharing', 'Phone shortcut and guest QR code', 'mdi:share-variant-outline', '#e0884f', 'recipe share webhook qr android shortcut'],
    ];
    if (!P[this._page]) this._page = 'start';
    const idx = pages.findIndex((p) => p[0] === this._page);
    const cur = pages[idx];
    const prev = pages[idx - 1];
    const next = pages[idx + 1];
    const canSave = !!(echoCount || br);
    const saveLabel = s.installed ? 'Save changes' : 'Create everything';
    const q = (this._navq || '').toLowerCase();
    const navItem = ([id, t, sub, ic, c, kw]) => {
      const hide = q && !(t + ' ' + sub + ' ' + kw).toLowerCase().includes(q);
      return '<button type="button" class="esv-nav' + (id === this._page ? ' on' : '') + '" data-go="' + id + '"' + (hide ? ' hidden' : '') + '><span class="ic" style="--c:' + c + '"><ha-icon icon="' + ic + '"></ha-icon></span><span class="tx"><span class="t">' + t + '</span><span class="h">' + sub + '</span></span></button>';
    };

    this.innerHTML = `
<style>
 echo-show-view-setup{display:block}
 .esv{--esv-accent:#5da3a6;--esv-accent-ink:#fff;--esv-bg:var(--primary-background-color,#18191c);--esv-fg:var(--primary-text-color,#e8eaed);
  --esv-side:color-mix(in srgb,var(--esv-fg) 4%,var(--esv-bg));--esv-panel:color-mix(in srgb,var(--esv-fg) 5%,var(--esv-bg));--esv-row:color-mix(in srgb,var(--esv-fg) 7%,var(--esv-bg));
  --esv-line:color-mix(in srgb,var(--esv-fg) 10%,transparent);--esv-mute:color-mix(in srgb,var(--esv-fg) 62%,transparent);--esv-field:color-mix(in srgb,var(--esv-fg) 9%,var(--esv-bg));
  --esv-ok:#3fbf5f;--esv-bad:#e8604c;--esv-warn:#f2b705;
  display:grid;grid-template-columns:300px minmax(0,1fr);min-height:calc(100vh - var(--header-height,56px));background:var(--esv-bg);color:var(--esv-fg);
  font-family:"Google Sans","Google Sans Text","Product Sans",Roboto,var(--ha-font-family-body,system-ui),sans-serif;font-size:15px;line-height:1.4;-webkit-font-smoothing:antialiased}
 .esv *{box-sizing:border-box}
 .esv ha-icon{--mdc-icon-size:20px;display:inline-flex}
 .esv code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.86em;background:var(--esv-field);padding:1px 5px;border-radius:5px}
 .esv b{font-weight:600}
 /* sidebar */
 .esv-side{background:var(--esv-side);border-right:1px solid var(--esv-line);padding:18px 14px;display:flex;flex-direction:column;gap:14px;position:sticky;top:0;height:calc(100vh - var(--header-height,56px));overflow:hidden}
 .esv-brand{display:flex;gap:12px;align-items:center;padding:4px 6px}
 .esv-logo{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(135deg,#5da3a6,#18bcf2);color:#fff;flex:none}
 .esv-logo ha-icon{--mdc-icon-size:26px}
 .esv-brand .t{font-size:18px;font-weight:600;display:flex;align-items:center;gap:8px}
 .esv-brand .h{font-size:13px;color:var(--esv-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px}
 .esv-live{width:8px;height:8px;border-radius:50%;background:var(--esv-warn);display:inline-block}.esv-live.ok{background:var(--esv-ok)}
 .esv-search{display:flex;align-items:center;gap:8px;background:var(--esv-field);border-radius:999px;padding:0 14px;height:42px;color:var(--esv-mute)}
 .esv-search input{all:unset;flex:1;color:var(--esv-fg);font:inherit;min-width:0}
 .esv-search.sm{height:36px;padding:0 12px;max-width:280px;flex:1}
 .esv-navs{display:flex;flex-direction:column;gap:2px;overflow:auto;flex:1;margin:0 -4px;padding:0 4px}
 .esv-nav{all:unset;cursor:pointer;display:flex;gap:12px;align-items:center;padding:9px 10px;border-radius:14px;transition:background .15s}
 .esv-nav:hover{background:var(--esv-row)}.esv-nav.on{background:color-mix(in srgb,var(--esv-fg) 11%,var(--esv-bg))}
 .esv-nav[hidden]{display:none}
 .ic{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--c) 85%,#000);color:#fff}
 .esv-nav .tx{display:flex;flex-direction:column;min-width:0}.esv-nav .t{font-weight:500;font-size:15px}.esv-nav .h{font-size:12.5px;color:var(--esv-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .esv-sidefoot{display:flex;flex-direction:column;gap:8px}
 .esv-ver{font-size:12px;color:var(--esv-mute);text-align:center}
 /* buttons */
 .esv-btn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 22px;border-radius:999px;font-weight:600;font-size:15px;background:var(--esv-accent);color:var(--esv-accent-ink);transition:filter .15s,transform .05s;white-space:nowrap}
 .esv-btn:hover{filter:brightness(1.08)}.esv-btn:active{transform:scale(.98)}
 .esv-btn[disabled]{opacity:.45;pointer-events:none}
 .esv-btn.block{width:100%}
 .esv-btn.tonal{background:color-mix(in srgb,var(--esv-accent) 22%,var(--esv-bg));color:var(--esv-fg);height:40px;padding:0 16px;font-weight:500}
 .esv-btn.ghost{background:transparent;color:var(--esv-fg);border:1px solid var(--esv-line)}
 /* main */
 .esv-main{padding:26px 34px 120px;min-width:0}
 .esv-wrap{max-width:860px}
 .esv-head{display:flex;align-items:center;gap:14px;margin-bottom:6px}
 .esv-head h1{font-size:26px;font-weight:500;margin:0;letter-spacing:-.01em}
 .esv-head .ic{width:42px;height:42px}
 .esv-lead{color:var(--esv-mute);margin:0 0 20px 56px}
 .esv-prog{height:4px;border-radius:4px;background:var(--esv-line);overflow:hidden;margin:0 0 22px}.esv-prog span{display:block;height:100%;background:var(--esv-accent);border-radius:4px;transition:width .3s}
 .esv-group{margin:0 0 22px}
 .esv-gt{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--esv-accent);margin:0 0 10px 4px}
 .esv-gt ha-icon{--mdc-icon-size:17px}
 .esv-panel{background:var(--esv-panel);border-radius:22px;padding:6px;display:flex;flex-direction:column;gap:4px}
 .esv-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:8px 22px;align-items:center;background:var(--esv-row);border-radius:16px;padding:14px 16px}
 .esv-row.wide{grid-template-columns:1fr}
 .esv-lab .t{font-weight:500}.esv-lab .h{font-size:13px;color:var(--esv-mute);margin-top:3px}
 .esv-ctl{min-width:0}
 .esv select,.esv input[type=text],.esv input[type=time]{width:100%;height:44px;padding:0 14px;border-radius:12px;border:1px solid transparent;background:var(--esv-field);color:var(--esv-fg);font:inherit;outline:none;transition:border-color .15s}
 .esv select:focus,.esv input:focus{border-color:var(--esv-accent)}
 .esv input[disabled],.esv select[disabled]{opacity:.55}
 .esv select{appearance:none;background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 20px) 19px,calc(100% - 15px) 19px;background-size:5px 5px;background-repeat:no-repeat;padding-right:36px}
 .esv option{background:var(--card-background-color,#222);color:var(--esv-fg)}
 .esv-inline{display:flex;gap:10px;align-items:center}.esv-inline input{flex:1}
 .esv-inline .unit{color:var(--esv-mute);flex:none}
 .esv-iconprev{width:44px;height:44px;border-radius:12px;background:var(--esv-field);display:grid;place-items:center;flex:none}.esv-iconprev ha-icon{--mdc-icon-size:26px}
 .esv-trio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.esv-trio label{font-size:12.5px;color:var(--esv-mute);display:flex;flex-direction:column;gap:5px}
 .esv-out{font-size:13.5px;margin-top:8px}.esv-out:empty{display:none}
 /* switch */
 .esv-sw{position:relative;display:inline-block;width:52px;height:32px;justify-self:end;float:right}
 .esv-sw input{opacity:0;width:0;height:0;position:absolute}
 .esv-sw span{position:absolute;inset:0;border-radius:999px;background:var(--esv-field);border:2px solid color-mix(in srgb,var(--esv-fg) 35%,transparent);transition:.2s;cursor:pointer}
 .esv-sw span::after{content:"";position:absolute;width:16px;height:16px;left:6px;top:6px;border-radius:50%;background:color-mix(in srgb,var(--esv-fg) 55%,transparent);transition:.2s}
 .esv-sw input:checked+span{background:var(--esv-accent);border-color:var(--esv-accent)}
 .esv-sw input:checked+span::after{left:24px;top:3px;width:22px;height:22px;background:#fff}
 /* segmented */
 .esv-seg{display:flex;background:var(--esv-field);border-radius:999px;padding:4px;gap:4px}
 .esv-seg button{all:unset;cursor:pointer;flex:1;display:flex;align-items:center;justify-content:center;gap:6px;height:36px;border-radius:999px;font-weight:500;font-size:14px;color:var(--esv-mute);transition:.15s}
 .esv-seg button.on{background:var(--esv-accent);color:#fff}
 /* tiles */
 .esv-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;padding:4px}
 .esv-tile{all:unset;cursor:pointer;position:relative;background:var(--esv-row);border-radius:18px;padding:16px;border:2px solid transparent;display:flex;flex-direction:column;gap:6px;transition:.15s}
 .esv-tile ha-icon{--mdc-icon-size:28px;color:var(--esv-accent)}
 .esv-tile .t{font-weight:600}.esv-tile .h{font-size:13px;color:var(--esv-mute)}
 .esv-tile.on{border-color:var(--esv-accent);background:color-mix(in srgb,var(--esv-accent) 12%,var(--esv-row))}
 .esv-tile .tick{position:absolute;top:12px;right:12px;--mdc-icon-size:22px}
 .esv-tile[disabled]{opacity:.35;cursor:default}
 .esv-hint-line{font-size:13px;color:var(--esv-mute);padding:8px 14px 10px}
 /* checklists */
 .esv-list-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
 .esv-count{font-size:13px;color:var(--esv-mute);white-space:nowrap}
 .esv-checks{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px;max-height:300px;overflow:auto;padding:2px}
 .esv-chk{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;background:var(--esv-field);cursor:pointer;border:1px solid transparent;transition:.12s}
 .esv-chk:hover{border-color:var(--esv-line)}
 .esv-chk input{position:absolute;opacity:0;pointer-events:none}
 .esv-chk .box{width:20px;height:20px;border-radius:6px;border:2px solid color-mix(in srgb,var(--esv-fg) 40%,transparent);flex:none;display:grid;place-items:center;transition:.12s}
 .esv-chk.on{background:color-mix(in srgb,var(--esv-accent) 16%,var(--esv-field));border-color:color-mix(in srgb,var(--esv-accent) 45%,transparent)}
 .esv-chk.on .box{background:var(--esv-accent);border-color:var(--esv-accent)}
 .esv-chk.on .box::after{content:"";width:5px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg) translate(-1px,-1px)}
 .esv-chk .l{min-width:0;font-size:14px;line-height:1.25}.esv-chk small{display:block;color:var(--esv-mute);font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .esv-chk[hidden]{display:none}
 .esv-empty{color:var(--esv-mute);font-size:14px;padding:6px 2px}
 .esv-fit{display:grid;grid-template-columns:1fr 220px;gap:12px;align-items:center;margin:6px 0}
 /* notes, status, overview */
 .esv-note{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:16px;margin:8px 4px;font-size:14px;background:var(--esv-row)}
 .esv-note ha-icon{flex:none;margin-top:1px}
 .esv-note.bad{background:color-mix(in srgb,var(--esv-bad) 14%,var(--esv-bg))}.esv-note.bad ha-icon{color:var(--esv-bad)}
 .esv-note.warn{background:color-mix(in srgb,var(--esv-warn) 13%,var(--esv-bg))}.esv-note.warn ha-icon{color:var(--esv-warn)}
 .esv-note.info ha-icon{color:var(--esv-accent)}
 .esv .ok{color:var(--esv-ok)}.esv .bad{color:var(--esv-bad)}.esv .warn{color:var(--esv-warn)}
 .esv-note.bad,.esv-note.warn{color:var(--esv-fg)}
 .esv-stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:4px}
 .esv-stat{display:flex;gap:12px;align-items:center;background:var(--esv-row);border-radius:16px;padding:14px 16px}
 .esv-stat .t{font-weight:500}.esv-stat .h{font-size:13px;color:var(--esv-mute)}
 .dot{width:10px;height:10px;border-radius:50%;flex:none;background:var(--esv-mute)}.dot.ok{background:var(--esv-ok)}.dot.bad{background:var(--esv-bad)}.dot.warn{background:var(--esv-warn)}
 .esv-sums{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:4px}
 .esv-sum{all:unset;cursor:pointer;display:flex;gap:14px;align-items:center;background:var(--esv-row);border-radius:16px;padding:14px 16px;transition:.15s}
 .esv-sum:hover{background:color-mix(in srgb,var(--esv-fg) 11%,var(--esv-bg))}
 .esv-sum>div{flex:1;min-width:0}.esv-sum .h{font-size:12.5px;color:var(--esv-mute)}.esv-sum .t{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .esv-sum .chev{color:var(--esv-mute)}.muted{color:var(--esv-mute)}
 .esv-hero{display:flex;gap:20px;align-items:center;padding:26px;border-radius:26px;margin-bottom:14px;background:linear-gradient(135deg,color-mix(in srgb,#5da3a6 30%,var(--esv-bg)),color-mix(in srgb,#18bcf2 18%,var(--esv-bg)))}
 .esv-hero h2{margin:0 0 6px;font-size:24px;font-weight:500}.esv-hero p{margin:0;color:color-mix(in srgb,var(--esv-fg) 80%,transparent)}
 .esv-hero-ic{width:72px;height:72px;border-radius:22px;background:linear-gradient(135deg,#5da3a6,#18bcf2);display:grid;place-items:center;color:#fff;flex:none;box-shadow:0 10px 30px -10px #18bcf2}
 .esv-hero-ic ha-icon{--mdc-icon-size:40px}
 .esv-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-bottom:24px}
 .esv-step{display:flex;gap:12px;align-items:flex-start;background:var(--esv-panel);border-radius:18px;padding:16px}
 .esv-step .n{width:30px;height:30px;border-radius:50%;background:var(--esv-accent);color:#fff;display:grid;place-items:center;font-weight:600;flex:none}
 .esv-step .t{font-weight:500}.esv-step .h{font-size:13px;color:var(--esv-mute)}
 .esv-qr{display:flex;gap:20px;align-items:center;flex-wrap:wrap;padding:16px;background:var(--esv-row);border-radius:16px}
 .esv-qr .code{width:180px;height:180px;background:#fff;border-radius:14px;padding:10px;flex:none}
 .esv-qr>div:last-child{flex:1;min-width:220px}.esv-qr p{margin:0 0 12px;font-size:14px;color:var(--esv-mute)}
 /* footer and log */
 .esv-foot{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:26px;padding-top:18px;border-top:1px solid var(--esv-line)}
 .esv-foot .sp{flex:1}
 .esv-logcard{margin-top:18px;background:var(--esv-panel);border-radius:22px;padding:16px 18px;display:none}
 .esv-logcard.show{display:block}
 .esv-logcard .lt{display:flex;align-items:center;gap:10px;font-weight:600;margin-bottom:10px}
 .esv-logcard pre{margin:0;white-space:pre-wrap;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.55;max-height:300px;overflow:auto;color:var(--esv-mute)}
 .esv-logcard pre .ok,.esv-logcard pre .bad{font-weight:600}
 .esv-spin{width:18px;height:18px;border-radius:50%;border:2.5px solid color-mix(in srgb,var(--esv-accent) 30%,transparent);border-top-color:var(--esv-accent);animation:esvspin .8s linear infinite}
 @keyframes esvspin{to{transform:rotate(360deg)}}
 /* narrow screens */
 @media (max-width:860px){
  .esv{grid-template-columns:1fr}
  .esv-side{position:static;height:auto;border-right:0;border-bottom:1px solid var(--esv-line);padding:14px 12px}
  .esv-side .esv-search,.esv-sidefoot{display:none}
  .esv-navs{flex-direction:row;overflow-x:auto;gap:6px;flex:none}
  .esv-nav{flex:none;padding:6px 12px 6px 6px;border-radius:999px;background:var(--esv-row)}
  .esv-nav .h{display:none}.esv-nav .ic{width:30px;height:30px}.esv-nav .ic ha-icon{--mdc-icon-size:17px}
  .esv-main{padding:20px 14px 100px}
  .esv-row{grid-template-columns:1fr}.esv-lead{margin-left:0}
  .esv-trio{grid-template-columns:1fr}.esv-fit{grid-template-columns:1fr}
  .esv-hero{flex-direction:column;text-align:center}
 }
</style>
<div class="esv">
 <aside class="esv-side">
  <div class="esv-brand"><div class="esv-logo"><ha-icon icon="${esvEsc(s.icon || 'mdi:tablet-dashboard')}"></ha-icon></div>
   <div style="min-width:0"><div class="t">Echo Show View <span class="esv-live${s.installed ? ' ok' : ''}" title="${s.installed ? 'Installed' : 'Not set up yet'}"></span></div>
   <div class="h">${esvEsc(s.label || (s.installed ? '' : 'New screen'))}${s.installed ? ' · /' + esvEsc(esvDash()) : ''}</div></div></div>
  <div class="esv-search"><ha-icon icon="mdi:magnify"></ha-icon><input type="text" id="esv-navq" placeholder="Search settings" value="${esvEsc(this._navq || '')}"></div>
  <nav class="esv-navs">${pages.map(navItem).join('')}</nav>
  <div class="esv-sidefoot"><button type="button" class="esv-btn block esv-save" ${canSave ? '' : 'disabled'}><ha-icon icon="${s.installed ? 'mdi:content-save-outline' : 'mdi:auto-fix'}"></ha-icon>${saveLabel}</button>
   <div class="esv-ver">Version ${esvEsc(ESV_VERSION)}</div></div>
 </aside>
 <main class="esv-main"><div class="esv-wrap">
  ${this._cfg.message ? note('bad', 'mdi:alert-circle-outline', esvEsc(this._cfg.message)) : ''}
  <div class="esv-head"><span class="ic" style="--c:${cur[4]}"><ha-icon icon="${cur[3]}"></ha-icon></span><h1>${cur[1]}</h1></div>
  <p class="esv-lead">${cur[2]}</p>
  ${s.installed ? '' : '<div class="esv-prog"><span style="width:' + Math.round(100 * idx / (pages.length - 1)) + '%"></span></div>'}
  ${P[this._page]()}
  <div class="esv-foot">
   ${prev ? '<button type="button" class="esv-btn ghost" data-go="' + prev[0] + '"><ha-icon icon="mdi:arrow-left"></ha-icon>' + prev[1] + '</button>' : ''}
   <span class="sp"></span>
   ${s.installed ? '<button type="button" class="esv-btn esv-save" ' + (canSave ? '' : 'disabled') + '><ha-icon icon="mdi:content-save-outline"></ha-icon>Save changes</button>' : ''}
   ${next ? '<button type="button" class="esv-btn' + (s.installed ? ' tonal' : '') + '" data-go="' + next[0] + '">' + (idx === 0 && !s.installed ? 'Get started' : next[1]) + '<ha-icon icon="mdi:arrow-right"></ha-icon></button>'
    : s.installed ? '' : '<button type="button" class="esv-btn esv-save" ' + (canSave ? '' : 'disabled') + '><ha-icon icon="mdi:auto-fix"></ha-icon>Create everything</button>'}
  </div>
  <div class="esv-logcard" id="esv-logcard"><div class="lt"><span class="esv-spin" id="esv-spin"></span><span id="esv-logt">Setting things up…</span></div><pre id="esv-log"></pre></div>
 </div></main>
</div>`;
    /* ---- wiring ---- */
    this.querySelectorAll('[data-k]').forEach((el) => el.addEventListener('change', () => this._read(el)));
    this.querySelectorAll('[data-list]').forEach((el) => el.addEventListener('change', () => {
      const lab = el.closest('.esv-chk');
      if (lab) lab.classList.toggle('on', el.checked);
      this._readList(el.dataset.list);
      const box = el.closest('.esv-list');
      if (box) box.querySelector('.esv-count').textContent = box.querySelectorAll('input[data-list]:checked').length + ' selected';
    }));
    const applyFilter = (inp) => {
      const v = inp.value.trim().toLowerCase();
      this._filters[inp.dataset.filter] = inp.value;
      inp.closest('.esv-list').querySelectorAll('.esv-chk').forEach((l) => { l.hidden = !!v && !l.dataset.q.includes(v); });
    };
    this.querySelectorAll('[data-filter]').forEach((inp) => { inp.addEventListener('input', () => applyFilter(inp)); if (inp.value) applyFilter(inp); });
    this.querySelectorAll('[data-fit]').forEach((el) => el.addEventListener('change', () => { const f = Object.assign({}, this._s.camera_fit || {}); if (el.value === 'cover') delete f[el.dataset.fit]; else f[el.dataset.fit] = el.value; this._s.camera_fit = f; }));
    this.querySelectorAll('[data-go]').forEach((el) => el.addEventListener('click', () => this._go(el.dataset.go)));
    this.querySelectorAll('[data-kind]').forEach((el) => el.addEventListener('click', () => { if (el.dataset.kind !== kind) this._read({ dataset: { k: 'device' }, value: el.dataset.kind }); }));
    this.querySelectorAll('[data-seg]').forEach((el) => el.addEventListener('click', () => {
      const k = el.dataset.seg;
      this._s[k] = el.dataset.v;
      if (k === 'music_mode' || k === 'reopen_method') { this._render(); return; }
      el.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el));
    }));
    const nq = this.querySelector('#esv-navq');
    nq.addEventListener('input', () => {
      this._navq = nq.value;
      const v = nq.value.trim().toLowerCase();
      this.querySelectorAll('.esv-nav').forEach((b, i) => { const p = pages[i]; b.hidden = !!v && !(p[1] + ' ' + p[2] + ' ' + p[5]).toLowerCase().includes(v); });
    });
    this.querySelectorAll('.esv-save').forEach((b) => b.addEventListener('click', () => this._save()));
    const cp = this.querySelector('#esv-copy');
    if (cp) cp.addEventListener('click', () => { const i = this.querySelector('#esv-hook'); i.select(); try { navigator.clipboard.writeText(i.value); } catch (e) { document.execCommand('copy'); } cp.textContent = 'Copied'; });
    const cps = this.querySelector('#esv-copy-silk');
    if (cps) cps.addEventListener('click', () => { const i = this.querySelector('#esv-silkurl'); i.select(); try { navigator.clipboard.writeText(i.value); } catch (e) { document.execCommand('copy'); } cps.textContent = 'Copied'; });
    const pr = this.querySelector('#esv-print');
    if (pr) pr.addEventListener('click', () => {
      const w = window.open('', '_blank');
      if (!w) return;
      w.document.write('<!DOCTYPE html><title>Send a recipe</title><body style="font-family:-apple-system,Roboto,sans-serif;text-align:center;padding:40px"><h1 style="font-size:34px;margin:0 0 6px">Send a recipe to the ' + esvEsc(s.label || '') + ' Echo</h1><p style="font-size:18px;margin:0 0 24px">Scan with your phone camera, paste the recipe link, tap Send.</p><div style="width:360px;height:360px;margin:0 auto">' + esvQRSvg(esvShareUrl(s, this._hass)) + '</div><p style="font-size:14px;color:#666;margin-top:20px">Works on this home\'s Wi-Fi.</p></body>');
      w.document.close(); setTimeout(() => w.print(), 300);
    });
    const chk = this.querySelector('#esv-check');
    if (chk) chk.addEventListener('click', () => this._checkFolder());
    const chka = this.querySelector('#esv-check-album');
    if (chka) chka.addEventListener('click', () => this._checkAlbum());
  }

  _go(page) {
    this._page = page;
    this._render();
    try { (this.querySelector('.esv-main') || this).scrollIntoView({ block: 'start' }); window.scrollTo({ top: 0 }); } catch (e) { /* ignore */ }
  }

  _pick(e) {
    const h = this._hass;
    const s = this._s;
    s.vaca = e.vaca;
    s.va_sensor = e.va;
    if (!s.installed) {
      s.label = e.label;
      s.slug = esvSlug(e.label) || esvSlug(e.vaca);
    }
    const va = (h.states[e.va] || {}).attributes || {};
    if (!s.music_player) {
      const ma = this._ids('media_player').find((id) => ((h.entities || {})[id] || {}).platform === 'music_assistant'
        && esvSlug(this._fname(id)).includes(esvSlug(e.label)));
      s.music_player = ma || va.musicplayer_device || '';
    }
    if (!s.weather) s.weather = va.weather_entity || this._ids('weather')[0] || '';
  }

  _pickKiosk(e) {
    const h = this._hass;
    const s = this._s;
    s.kiosk = e.kiosk;
    if (!s.installed) {
      s.label = e.label;
      s.slug = esvSlug(e.label) || esvSlug(e.kiosk);
    }
    if (!s.music_player) {
      s.music_player = this._ids('media_player').find((id) => ((h.entities || {})[id] || {}).platform === 'music_assistant'
        && esvSlug(this._fname(id)).includes(esvSlug(e.label))) || '';
    }
    if (!s.weather) s.weather = this._ids('weather')[0] || '';
  }

  _read(el) {
    const k = el.dataset.k;
    const v = el.dataset && el.dataset.bool ? String(el.checked) : el.value;
    if (k === 'device') {
      this._s.device = ['browser', 'kiosk'].includes(v) ? v : 'vaca';
      if (this._s.device !== 'vaca') { this._s.legacy_vaca = this._s.vaca || this._s.legacy_vaca; delete this._s.vaca; delete this._s.va_sensor; }
      else if (this._s.legacy_vaca && !this._s.vaca) { this._s.vaca = this._s.legacy_vaca; }
      if (this._s.device !== 'kiosk') delete this._s.kiosk;
      this._render();
      return;
    }
    if (k === 'alexa_player') {
      this._s.alexa_player = v;
      if (!this._s.installed && !this._s.label) this._s.label = this._fname(v);
      if (!this._s.installed && !this._s.slug) this._s.slug = esvSlug(this._s.label);
      if (!this._s.music_player) this._s.music_player = v;
      if (!this._s.weather) this._s.weather = this._ids('weather')[0] || '';
      this._render();
      return;
    }
    if (k === 'page_dash') { this._s.page_dash = v; if (!v && String(this._s.start_page) === '-1') this._s.start_page = '1'; this._render(); return; }
    if (k === 'reopen_minutes') { this._s.reopen_minutes = Math.max(0, Math.min(120, parseInt(v, 10) || 0)); return; }
    if (k === 'kiosk') {
      const e = this._kiosks().find((x) => x.kiosk === v);
      if (e) this._pickKiosk(e);
      this._render();
      return;
    }
    if (k === 'vaca') {
      const e = this._echos().find((x) => x.vaca === v);
      if (e) { this._s.music_player = ''; this._pick(e); }
      this._render();
      return;
    }
    if (['clock_24h', 'screensaver', 'daily_picture', 'android_share', 'bg_slideshow'].includes(k)) this._s[k] = v === 'true';
    else if (k === 'slug') { this._s.slug = esvSlug(v); this._s.slugTouched = true; }
    else if (k === 'label' && esvBrowser(this._s) && !this._s.installed && !this._s.slugTouched) { this._s.label = v; this._s.slug = esvSlug(v); const sl = this.querySelector('[data-k="slug"]'); if (sl) sl.value = this._s.slug; }
    else if (k === 'icon') {
      this._s.icon = v.trim();
      const pv = this.querySelector('#esv-icon-prev');
      if (pv) pv.setAttribute('icon', this._s.icon || 'mdi:tablet-dashboard');
    }
    else this._s[k] = v;
    if (k === 'music_mode') this._render();
  }

  _readList(name) {
    const vals = [...this.querySelectorAll('[data-list="' + name + '"]:checked')].map((x) => x.value);
    if (name === 'calendars') {
      const old = this._s.calendars || [];
      this._s.calendars = vals.map((e, i) => old.find((c) => c.entity === e) || { entity: e, color: CAL_COLORS[i % CAL_COLORS.length], icon: 'mdi:calendar' });
    } else this._s[name] = vals;
    if (name === 'cameras') this._render();
  }

  async _checkAlbum() {
    const out = this.querySelector('#esv-check-album-out');
    const s = this._s; const url = String(s.bg_album || '').trim();
    if (!s.slug) { out.innerHTML = '<span class="bad">Choose the Echo first.</span>'; return; }
    if (!/^https:\/\/[^\s"'<>]+$/.test(url)) { out.innerHTML = '<span class="bad">Paste a link that starts with https://</span>'; return; }
    const sensor = 'sensor.esv_check_' + s.slug;
    out.innerHTML = 'Checking the album… (a big Dropbox folder can take a minute)';
    try {
      await this._hass.callService('pyscript', 'echo_show_view_scan_wallpapers', { source: s.bg_source, cache: '/config/www/echo-show-view/' + s.slug, sensor, count_only: true, album: url });
      let a = {};
      for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 1500)); const st = document.querySelector('home-assistant').hass.states[sensor]; a = (st && st.attributes) || {}; if ('album_count' in a || a.album_message) break; }
      out.innerHTML = a.album_message ? '<span class="bad">' + esvEsc(a.album_message) + '</span>'
        : a.album_count ? '<span class="ok">Found ' + a.album_count + ' pictures in the album</span>' : '<span class="warn">No answer yet. Try again in a minute.</span>';
    } catch (e) { out.innerHTML = '<span class="bad">' + esvEsc((e && e.message) || e) + '</span>'; }
  }

  async _checkFolder() {
    const out = this.querySelector('#esv-check-out');
    const s = this._s;
    if (!s.slug) { out.innerHTML = '<span class="bad">Choose the Echo first.</span>'; return; }
    const sensor = 'sensor.esv_check_' + s.slug;
    out.innerHTML = 'Checking…';
    try {
      await this._hass.callService('pyscript', 'echo_show_view_scan_wallpapers', { source: s.bg_source, cache: '/config/www/echo-show-view/' + s.slug, sensor, count_only: true });
      await new Promise((r) => setTimeout(r, 2500));
      const st = document.querySelector('home-assistant').hass.states[sensor];
      const a = (st && st.attributes) || {};
      out.innerHTML = a.message ? '<span class="bad">' + esvEsc(a.message) + '</span>'
        : '<span class="' + ((a.files || []).length ? 'ok' : 'warn') + '">Found ' + (a.files || []).length + ' pictures in ' + esvEsc(a.source || '') + '</span>';
    } catch (e) { out.innerHTML = '<span class="bad">' + esvEsc((e && e.message) || e) + '</span>'; }
  }

  _log(msg, cls) {
    const card = this.querySelector('#esv-logcard');
    const el = this.querySelector('#esv-log');
    if (!card || !el) return;
    if (!card.classList.contains('show')) { card.classList.add('show'); card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    el.innerHTML += (cls ? '<span class="' + cls + '">' : '') + esvEsc(msg) + (cls ? '</span>' : '') + '\n';
    el.scrollTop = el.scrollHeight;
  }

  _logState(state, title) {
    const sp = this.querySelector('#esv-spin');
    const t = this.querySelector('#esv-logt');
    if (sp) sp.style.display = state === 'busy' ? '' : 'none';
    if (t) t.innerHTML = (state === 'ok' ? '<ha-icon icon="mdi:check-circle" style="color:var(--esv-ok)"></ha-icon> ' : state === 'bad' ? '<ha-icon icon="mdi:alert-circle" style="color:var(--esv-bad)"></ha-icon> ' : '') + esvEsc(title);
  }

  async _save() {
    const s = this._s;
    const need = esvBrowser(s)
      ? [['label', 'name', 'device'], ['alexa_player', 'Alexa Media Player device', 'device'], ['music_player', 'music player', 'music'], ['weather', 'weather', 'weather'], ['slug', 'short id', 'device']]
      : esvKiosk(s) ? [['kiosk', 'Echo Show (Kiosk Satellite)', 'device'], ['music_player', 'music player', 'music'], ['weather', 'weather', 'weather'], ['slug', 'short id', 'device']]
      : [['vaca', 'Echo Show', 'device'], ['va_sensor', 'View Assist display', 'device'], ['music_player', 'music player', 'music'], ['weather', 'weather', 'weather'], ['slug', 'short id', 'device']];
    const miss = need.filter(([k]) => !s[k]);
    if (s.music_mode === 'sonos' && !s.sonos_player) miss.push(['sonos_player', 'Sonos speaker', 'music']);
    const stop = (page, msg) => { if (page && page !== this._page) this._go(page); this._logState('bad', 'Almost there'); this._log(msg, 'bad'); };
    if (miss.length) { stop(miss[0][2], 'Please choose: ' + miss.map((m) => m[1]).join(', ')); return; }
    if (s.bg_album && !/^https:\/\/[^\s"'<>]+$/.test(String(s.bg_album).trim())) { stop('bg', 'Online album should be a link starting with https://'); return; }
    if (!/^\/[A-Za-z0-9 _./{}-]+$/.test(s.bg_source || '') || s.bg_source.includes('..')) { stop('bg', 'Background folder should be a full path such as /config/www/{month} or /media/echo-backgrounds'); return; }
    const btns = [...this.querySelectorAll('.esv-save')];
    btns.forEach((b) => { b.disabled = true; });
    const lg = this.querySelector('#esv-log');
    if (lg) lg.innerHTML = '';
    this._logState('busy', s.installed ? 'Saving changes…' : 'Creating everything…');
    try {
      await esvInstall(this._hass, s, this._saved, (m, c) => this._log(m, c));
      this._logState('ok', 'All done');
      this._log('All done. Opening the dashboard…', 'ok');
      setTimeout(() => { location.href = '/' + esvDash() + '/echo-show'; }, 2500);
    } catch (e) {
      this._logState('bad', 'Stopped');
      this._log('Stopped: ' + ((e && (e.message || e.code)) || e), 'bad');
      btns.forEach((b) => { b.disabled = false; });
    }
  }
}
customElements.get('echo-show-view-setup') || customElements.define('echo-show-view-setup', EchoShowViewSetup);

/* ------------------------------------------------------------------ installer */
async function esvWaitState(hass, id, ms) {
  const end = Date.now() + (ms || 6000);
  while (Date.now() < end) {
    const h = document.querySelector('home-assistant');
    if (((h && h.hass) || hass).states[id]) return true;
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

async function esvInstall(hass, s, prev, log) {
  const P = esvPrefix(s.slug);
  const label = s.label || s.slug;
  const first = !prev || !prev.installed;
  if (!s.webhook_id) s.webhook_id = 'echo-show-view-' + Array.from(crypto.getRandomValues(new Uint8Array(8))).map((b) => b.toString(16).padStart(2, '0')).join('');
  s.dash = esvDash();
  if (s.dash === 'lovelace') throw new Error('Make a separate dashboard for the Echo (Settings → Dashboards → Add dashboard), not the default Overview.');

  // 1. helpers
  log('Helpers…');
  const fonts = T.clockFonts.concat(s.clock_font && !T.clockFonts.includes(s.clock_font) ? [s.clock_font] : []);
  let made = 0;
  for (const [domain, items] of Object.entries(T.helpers)) {
    let stored = null;
    for (const [key, spec] of Object.entries(items)) {
      const objid = key.replace(/^echo_show_view_/, P);
      const eid = domain + '.' + objid;
      const data = { name: esvTitle(objid) };
      for (const f of HELPER_FIELDS[domain]) if (spec[f] !== undefined && spec[f] !== null) data[f] = spec[f];
      if (key === 'echo_show_view_clock_font') data.options = fonts;
      if (domain === 'input_select') data.options = data.options.map(String);
      if (!hass.states[eid]) {
        const r = await hass.callWS(Object.assign({ type: domain + '/create' }, data));
        if (r && r.id !== objid) log('  note: ' + eid + ' was created as ' + domain + '.' + r.id, 'warn');
        made += 1;
      } else if (domain === 'input_select') {
        stored = stored || await hass.callWS({ type: domain + '/list' }).catch(() => []);
        const it = stored.find((x) => x.id === objid);
        if (it && JSON.stringify(it.options) !== JSON.stringify(data.options)) {
          await hass.callWS(Object.assign({ type: domain + '/update', [domain + '_id']: objid }, data));
        }
      }
    }
  }
  log('  ' + made + ' created', 'ok');
  await esvWaitState(hass, 'input_select.' + P + 'clock_font');

  // 2. starting values
  const live = () => document.querySelector('home-assistant').hass;
  const sel = (id, opt) => live().callService('input_select', 'select_option', { entity_id: id, option: opt });
  const changed = (k) => first || JSON.stringify(prev[k]) !== JSON.stringify(s[k]);
  log('Settings…');
  if (changed('clock_font')) await sel('input_select.' + P + 'clock_font', s.clock_font || 'System');
  if (changed('clock_weight')) await sel('input_select.' + P + 'clock_weight', s.clock_weight || 'Regular');
  if (changed('characters')) await sel('input_select.' + P + 'characters', s.characters || 'Auto (by month)');
  if (changed('clock_24h')) await live().callService('input_boolean', s.clock_24h ? 'turn_on' : 'turn_off', { entity_id: 'input_boolean.' + P + 'clock_24h' });
  if (changed('screensaver')) await live().callService('input_boolean', s.screensaver !== false ? 'turn_on' : 'turn_off', { entity_id: 'input_boolean.' + P + 'auto_screensaver' });
  if (changed('home_buttons') || first) await live().callService('input_text', 'set_value', { entity_id: 'input_text.' + P + 'home_buttons', value: esvList(s.home_buttons).join(',').slice(0, 255) || ' ' });
  if (changed('bg_slideshow')) await live().callService('input_boolean', s.bg_slideshow ? 'turn_on' : 'turn_off', { entity_id: 'input_boolean.' + P + 'bg_slideshow' });
  if (changed('bg_slideshow_minutes')) await sel('input_select.' + P + 'bg_slideshow_minutes', String(s.bg_slideshow_minutes || '5'));
  if (changed('cameras')) {
    const cams = esvList(s.cameras);
    await live().callService('input_text', 'set_value', { entity_id: 'input_text.' + P + 'cameras', value: cams.slice(0, 1).join(',') || ' ' });
    await sel('input_select.' + P + 'camera_layout', '1');
  }
  if (first && (live().states['input_text.' + P + 'background'] || {}).state !== 'AUTO') {
    await live().callService('input_text', 'set_value', { entity_id: 'input_text.' + P + 'background', value: 'AUTO' });
  }

  // 3. now-playing sensor (a template helper)
  const np = 'sensor.' + P + 'now_playing';
  const npState = T.nowPlaying.split('__MA_PLAYER__').join(s.music_player);
  const ent = await hass.callWS({ type: 'config/entity_registry/get', entity_id: np }).catch(() => null);
  if (!ent) {
    log('Now-playing sensor…');
    let f = await hass.callApi('POST', 'config/config_entries/flow', { handler: 'template', show_advanced_options: false });
    if (f.type === 'menu') f = await hass.callApi('POST', 'config/config_entries/flow/' + f.flow_id, { next_step_id: 'sensor' });
    await hass.callApi('POST', 'config/config_entries/flow/' + f.flow_id, { name: P + 'now_playing', state: npState });
  } else if (changed('music_player') && ent.config_entry_id) {
    const f = await hass.callApi('POST', 'config/config_entries/options/flow', { handler: ent.config_entry_id });
    await hass.callApi('POST', 'config/config_entries/options/flow/' + f.flow_id, { state: npState });
  }

  // 4. automations
  log('Automations…');
  const pys = (live().services || {}).pyscript || {};
  const autos = esvFill(T.autos, s, hass);
  const want = [];
  const drop = [];
  for (const a of autos) {
    const base = a.id;
    a.id = base.replace(/^echo_show_view_/, P);
    a.alias = String(a.alias).replace(/^Echo Show -/, 'Echo Show View (' + label + ') -');
    if (base === 'echo_show_view_wake_on_lights') {
      const lights = esvList(s.wake_lights);
      const events = esvList(s.wake_events);
      a.triggers = a.triggers.filter((t) => (t.entity_id === '__WAKE_LIGHTS__' && lights.length) || (t.entity_id === '__WAKE_EVENTS__' && events.length))
        .map((t) => Object.assign(t, { entity_id: t.entity_id === '__WAKE_LIGHTS__' ? lights : events }));
      if (!a.triggers.length || s.screensaver === false) { drop.push(a.id); continue; }
    }
    if (base === 'echo_show_view_wallpapers' && !pys.echo_show_view_scan_wallpapers) { drop.push(a.id); continue; }
    if (esvKiosk(s)) {
      // Kiosk Satellite: no View Assist. Its own voice satellite stays; View Assist steps go.
      if (ESV_VA_ONLY.includes(base)) { drop.push(a.id); continue; }
      if (base === 'echo_show_view_refresh_after_drop') { want.push(esvKioskRefresh(s, P, label)); continue; }
      esvStripVaca(a, s, true);
    }
    if (esvBrowser(s)) {
      // No VACA app or View Assist on a stock Echo: drop what only they can do, and strip their steps from the rest.
      if (ESV_VACA_ONLY.includes(base)) { drop.push(a.id); continue; }
      esvStripVaca(a, s);
    }
    want.push(a);
  }
  if (esvBrowser(s)) {
    const ra = esvReopenAutomation(s, P, label);
    if (ra) want.push(ra); else drop.push(P + 'reopen_dashboard');
    const pa = esvPresenceAutomation(s, P, label);
    if (pa) want.push(pa); else drop.push(P + 'reopen_on_presence');
  }
  // Voice commands: Home Assistant runs only one automation when several have the same sentence, so with
  // two or more Echos a per-Echo automation could catch another Echo's request and drop it. Each sentence is
  // registered once, in a shared automation that hands the request to the Echo it came from.
  await esvSharedVoice(hass, s, want, drop, log);
  for (const a of want) {
    await hass.callApi('POST', 'config/automation/config/' + a.id, a);
    log('  ✓ ' + a.alias);
  }
  for (const id of drop) {
    const exists = Object.values(live().states).some((x) => x.entity_id.startsWith('automation.') && x.attributes.id === id);
    if (exists) { await hass.callApi('DELETE', 'config/automation/config/' + id).catch(() => null); log('  removed ' + id); }
  }

  // 5. kick the background folder once
  if (pys.echo_show_view_scan_wallpapers) {
    live().callService('pyscript', 'echo_show_view_scan_wallpapers', { source: s.bg_source, cache: '/config/www/echo-show-view/' + s.slug, sensor: 'sensor.' + P + 'wallpapers', album: String(s.bg_album || '').trim(), force: true }).catch(() => null);
    if (s.daily_picture !== false && pys.echo_show_view_daily_refresh) {
      live().callService('pyscript', 'echo_show_view_daily_refresh', { cache: '/config/www/echo-show-view/' + s.slug, sensor: 'sensor.' + P + 'wallpapers', version: 'input_text.' + P + 'daily_version', market: s.bing_market || 'en-US' }).catch(() => null);
    }
  }

  // 6. save the dashboard
  log('Saving the dashboard…');
  if (!/\.local$/.test(new URL(esvBaseUrl(hass)).hostname)) s.share_base = esvBaseUrl(hass);
  const cfg = Object.assign({}, s, { type: 'custom:echo-show-view', installed: ESV_VERSION });
  delete cfg.slugTouched;
  await hass.callWS({ type: 'lovelace/config/save', url_path: s.dash, config: { strategy: cfg } });

  // 6b. sidebar icon
  try {
    const icon = /^mdi:[a-z0-9-]+$/.test(s.icon || '') ? s.icon : 'mdi:tablet-dashboard';
    const ds = await hass.callWS({ type: 'lovelace/dashboards/list' });
    const d = ds.find((x) => x.url_path === s.dash);
    if (d && d.icon !== icon) { await hass.callWS({ type: 'lovelace/dashboards/update', dashboard_id: d.id, icon }); log('Sidebar icon set to ' + icon); }
  } catch (e) { log('Could not set the sidebar icon: ' + ((e && e.message) || e), 'warn'); }

  if (esvKiosk(s)) {
    // Make this dashboard the Echo's start page in Kiosk Satellite, then reload it.
    const sel = 'select.' + s.kiosk + '_default_dashboard';
    const st = live().states[sel];
    if (st && (st.attributes.options || []).includes(s.dash)) {
      await live().callService('select', 'select_option', { entity_id: sel, option: s.dash }).catch(() => null);
      log('Kiosk Satellite now starts on /' + s.dash, 'ok');
    } else {
      log('Set this dashboard (' + s.dash + ') as the start dashboard in Kiosk Satellite\'s settings on the Echo.', 'warn');
    }
    const rb = 'button.' + s.kiosk + '_reload_page';
    if (live().states[rb]) await live().callService('button', 'press', { entity_id: rb }).catch(() => null);
    return;
  }
  if (esvBrowser(s)) {
    log('Stock Echo: open ' + esvBaseUrl(hass) + '/' + s.dash + '/echo-show?esv_device=1 once in Silk on the Echo' + (esvRoutine(s) ? ', and make the Alexa routine "' + esvRoutine(s) + '" open it' : ' (Home Assistant says "open Silk" to bring it back)') + ' (see docs/STOCK_ECHO.md).', 'ok');
    return;
  }

  // 7. point View Assist at this dashboard (keeps every other View Assist option as it was)
  try {
    await esvPointViewAssist(hass, s);
    // View Assist restores an old saved home screen after restarts; set it to this dashboard too.
    await live().callService('view_assist', 'set_state', { entity_id: s.va_sensor, home_screen: '/' + s.dash + '/echo-show' }).catch(() => null);
    log('View Assist now opens /' + s.dash + '/echo-show on this Echo', 'ok');
    const btn = 'button.' + s.vaca + '_refresh';
    if (live().states[btn]) await live().callService('button', 'press', { entity_id: btn });
  } catch (e) {
    log('Could not set View Assist (' + ((e && (e.message || e.code)) || e) + '). Set it by hand: View Assist → this display → Configure → Dashboard options → home screen /' + s.dash + '/echo-show', 'warn');
  }
}

/* Shared voice automations (one per voice feature, covering every Echo with a voice satellite). */
const ESV_VOICE = {
  echo_show_view_play_music_by_voice: 'Play music by voice',
  echo_show_view_music_overlay_gestures: 'Show the music player',
  echo_show_view_voice_timers: 'Voice timers',
  echo_show_view_show_shared_page: 'Recipes',
  echo_show_view_share_code: 'Recipe share code',
};
const esvIsConv = (t) => (t && (t.trigger || t.platform)) === 'conversation';

/* The Echos this Home Assistant has set up with a voice satellite (Kiosk Satellite or VACA), with their saved
   settings; the Echo being saved now uses its new settings. */
async function esvVoiceEchos(hass, s) {
  const out = [];
  let dashes = [];
  try { dashes = await hass.callWS({ type: 'lovelace/dashboards/list' }); } catch (e) { /* none */ }
  for (const d of dashes) {
    if (d.url_path === s.dash) continue;
    let st = null;
    try { st = ((await hass.callWS({ type: 'lovelace/config', url_path: d.url_path })) || {}).strategy; } catch (e) { continue; }
    if (!st || st.type !== 'custom:echo-show-view' || !st.installed || !st.slug || esvBrowser(st) || !(st.kiosk || st.vaca)) continue;
    if (st.slug === s.slug) continue;
    out.push(Object.assign({}, st, { dash: st.dash || d.url_path }));
  }
  if (!esvBrowser(s) && (s.kiosk || s.vaca)) out.push(s);
  return out;
}

async function esvSharedVoice(hass, s, want, drop, log) {
  const echos = await esvVoiceEchos(hass, s);
  if (!echos.length) return;
  const filled = echos.map((e) => {
    const autos = esvFill(T.autos, e, hass);
    const by = {};
    for (const a of autos) { if (ESV_VOICE[a.id]) { if (esvKiosk(e)) esvStripVaca(a, e, true); by[a.id] = a; } }
    return { e, by, sat: 'assist_satellite.' + (esvKiosk(e) ? e.kiosk + '_assist_satellite' : e.vaca) };
  });
  for (const base of Object.keys(ESV_VOICE)) {
    const tpl = filled[0].by[base];
    if (!tpl) continue;
    const conv = (tpl.triggers || []).filter(esvIsConv);
    if (!conv.length) continue;
    want.push({
      id: base.replace(/^echo_show_view_/, 'echo_show_view_shared_'),
      alias: 'Echo Show View - Voice: ' + ESV_VOICE[base] + ' (all Echos)',
      description: 'Voice commands for every Echo Show View Echo with a voice satellite (' + echos.map((x) => x.label || x.slug).join(', ') + '). Each sentence is listed once here and handed to the Echo it was spoken to. Rewritten whenever an Echo\'s setup page is saved.',
      mode: 'queued',
      max: 10,
      triggers: conv,
      conditions: [],
      actions: [{ choose: filled.filter((f) => f.by[base]).map((f) => ({
        conditions: [{ condition: 'template', value_template: "{{ trigger.device_id == device_id('" + f.sat + "') }}" }],
        sequence: f.by[base].actions || [],
      })) }],
    });
    // Each Echo's own automation keeps only its other triggers (recipes from phones, NFC tags), or goes.
    for (const f of filled) {
      const own = f.by[base];
      if (!own) continue;
      const id = base.replace(/^echo_show_view_/, esvPrefix(f.e.slug));
      const rest = (own.triggers || []).filter((t) => !esvIsConv(t));
      const mine = want.find((a) => a.id === id);
      if (!rest.length) {
        if (mine) want.splice(want.indexOf(mine), 1);
        drop.push(id);
      } else if (mine) {
        mine.triggers = (mine.triggers || []).filter((t) => !esvIsConv(t));
      } else if (f.e !== s) {
        const other = Object.assign({}, own, { id, alias: String(own.alias).replace(/^Echo Show -/, 'Echo Show View (' + (f.e.label || f.e.slug) + ') -'), triggers: rest });
        want.push(other);
      }
    }
  }
  log('  voice commands shared by ' + echos.length + ' Echo' + (echos.length === 1 ? '' : 's') + ': ' + echos.map((x) => x.label || x.slug).join(', '));
}

/* Stock Echo (browser mode) helpers. */
const ESV_VACA_ONLY = ['echo_show_view_play_music_by_voice', 'echo_show_view_music_overlay_gestures', 'echo_show_view_voice_timers',
  'echo_show_view_refresh_after_drop', 'echo_show_view_sync_va_path', 'echo_show_view_sync_va_background', 'echo_show_view_share_code'];

const ESV_VA_ONLY = ['echo_show_view_sync_va_path', 'echo_show_view_sync_va_background'];

/* Removes View Assist steps (and, on a stock Echo, voice-satellite steps) from an automation.
   keepSat: Kiosk Satellite has its own voice satellite, so its announce steps stay. */
function esvStripVaca(a, s, keepSat) {
  const strip = (list) => list.flatMap((step) => {
    if (!step || typeof step !== 'object') return [step];
    const act = String(step.action || '');
    if (keepSat && act.startsWith('view_assist.')) return [];
    // Kiosk Satellite: the dashboard plays the timer alarm itself (announcements bring up the voice screen over it).
    if (keepSat && act === 'assist_satellite.announce') return [];
    // Say it through Alexa instead of playing the VACA chime.
    if (!keepSat && act === 'assist_satellite.announce') return [{ action: 'notify.alexa_media', data: { message: "{{ (nm | default('Your timer')) ~ ' is done.' }}", target: [s.alexa_player], data: { type: 'announce' } } }];
    if (!keepSat && (act.startsWith('view_assist.') || act.startsWith('assist_satellite.'))) return [];
    if (Array.isArray(step.choose)) step.choose.forEach((c) => { if (c && Array.isArray(c.sequence)) c.sequence = strip(c.sequence); });
    for (const k of ['default', 'then', 'else', 'sequence', 'parallel']) if (Array.isArray(step[k])) step[k] = strip(step[k]);
    if (step.repeat && Array.isArray(step.repeat.sequence)) step.repeat.sequence = strip(step.repeat.sequence);
    return [step];
  });
  a.actions = strip(a.actions || []);
  return a;
}

/* Kiosk Satellite: every 15 minutes, when the Echo reconnects, and after Home Assistant starts, check that
   the dashboard answers (viewport helper set to "?"). Only if it doesn't, press the app's Reload page button
   and check again, up to 3 times. */
function esvKioskRefresh(s, P, label) {
  const conn = 'binary_sensor.' + s.kiosk + '_connectivity';
  const reload = 'button.' + s.kiosk + '_reload_page';
  const vp = 'input_text.' + P + 'viewport';
  return {
    id: P + 'refresh_after_drop',
    alias: 'Echo Show View (' + label + ') - Refresh after drop, restart, or if the dashboard stops answering',
    description: 'Kiosk Satellite: every 15 minutes, whenever the Echo reconnects to Home Assistant (including after a reboot), and after Home Assistant restarts, checks that the Echo Show View dashboard answers. Only if it does not, presses the Reload page button, then checks again, up to 3 times.',
    mode: 'single',
    triggers: [
      { trigger: 'state', entity_id: conn, from: ['off', 'unavailable', 'unknown'], to: 'on', id: 'reconnect' },
      { trigger: 'homeassistant', event: 'start', id: 'start' },
      { trigger: 'time_pattern', minutes: '/15', id: 'check' },
    ],
    conditions: [],
    actions: [
      { delay: "{{ '00:01:00' if trigger.id == 'start' else ('00:00:00' if trigger.id == 'check' else '00:00:30') }}" },
      { wait_template: "{{ is_state('" + conn + "', 'on') }}", timeout: '00:05:00', continue_on_timeout: false },
      { repeat: {
        sequence: [
          { action: 'input_text.set_value', target: { entity_id: vp }, data: { value: '?' } },
          { wait_template: "{{ not is_state('" + vp + "', '?') }}", timeout: '00:00:15' },
          { if: [{ condition: 'template', value_template: "{{ is_state('" + vp + "', '?') }}" }],
            then: [
              { action: 'logbook.log', data: { name: label + ' Echo', message: "dashboard didn't answer ({{ trigger.id | default('manual') }} check, try {{ repeat.index }}), reloading the page", entity_id: reload } },
              { action: 'button.press', target: { entity_id: reload } },
              { delay: '00:00:40' },
            ] },
        ],
        until: [{ condition: 'template', value_template: "{{ not is_state('" + vp + "', '?') or repeat.index >= 4 }}" }],
      } },
    ],
  };
}

/* Brings the dashboard back on a stock Echo: every minute Home Assistant asks the dashboard to answer
   (the viewport helper set to "?"). If it stays unanswered for the chosen minutes, Alexa runs the routine
   that opens the dashboard in Silk. */
function esvReopenAutomation(s, P, label) {
  const mins = Math.max(0, Math.min(120, parseInt(s.reopen_minutes == null ? 3 : s.reopen_minutes, 10) || 0));
  if (!mins || !s.alexa_player) return null;
  // With a routine name, run that routine; without one, say "open Silk" to the Echo, which reopens
  // Silk on the last page it showed (the dashboard).
  const open = esvRoutine(s) ? { media_content_type: 'routine', media_content_id: esvRoutine(s) } : { media_content_type: 'custom', media_content_id: 'open silk' };
  const vp = 'input_text.' + P + 'viewport';
  return {
    id: P + 'reopen_dashboard',
    alias: 'Echo Show View (' + label + ') - Reopen the dashboard',
    description: 'Stock Echo: when the dashboard has not answered for ' + mins + ' minutes (Alexa took over the screen), ' + (esvRoutine(s) ? 'run the Alexa routine "' + esvRoutine(s) + '"' : 'tell the Echo "open Silk"') + ' so the dashboard comes back.',
    mode: 'single',
    triggers: [{ trigger: 'time_pattern', minutes: '/1' }, { trigger: 'homeassistant', event: 'start' }],
    conditions: esvActiveHours(s),
    actions: [{
      if: [{ condition: 'template', value_template: "{{ is_state('" + vp + "', '?') and (now() - states." + vp + ".last_changed).total_seconds() > " + (mins * 60 - 20) + ' }}' }],
      then: [
        { alias: 'Refresh the Alexa connection (it can go stale)', action: 'homeassistant.reload_config_entry', target: { entity_id: s.alexa_player }, continue_on_error: true },
        { wait_template: "{{ states('" + s.alexa_player + "') not in ['unavailable', 'unknown'] }}", timeout: '00:01:00', continue_on_timeout: true },
        { delay: '00:00:05' },
        { action: 'media_player.play_media', target: { entity_id: s.alexa_player }, data: open },
        { action: 'input_text.set_value', target: { entity_id: vp }, data: { value: 'reopened' } },
      ],
      else: [{ if: [{ condition: 'template', value_template: "{{ not is_state('" + vp + "', '?') }}" }], then: [{ action: 'input_text.set_value', target: { entity_id: vp }, data: { value: '?' } }] }],
    }],
  };
}

/* Optional active hours for a stock Echo (weekday start, weekend start, end). Empty = any time. */
function esvActiveHours(s) {
  const t = (v) => (/^\d{1,2}:\d{2}$/.test(String(v || '').trim()) ? String(v).trim().padStart(5, '0') + ':00' : '');
  const wd = t(s.active_weekday), we = t(s.active_weekend), end = t(s.active_until);
  if (!wd && !we && !end) return [];
  const part = (start, days) => Object.assign({ condition: 'time', weekday: days }, start ? { after: start } : {}, end ? { before: end } : {});
  return [{ alias: 'Active hours', condition: 'or', conditions: [part(wd || we, ['mon', 'tue', 'wed', 'thu', 'fri']), part(we || wd, ['sat', 'sun'])] }];
}
function esvActiveText(s) {
  const c = esvActiveHours(s)[0];
  if (!c) return '';
  const [a, b] = c.conditions;
  const hm = (x) => (x ? x.slice(0, 5) : '');
  return ' Active ' + (a.after ? 'from ' + hm(a.after) + ' on weekdays' : 'all morning on weekdays') + (b.after && b.after !== a.after ? ' and ' + hm(b.after) + ' on weekends' : '') + (a.before ? ', until ' + hm(a.before) : '') + '.';
}

/* Stock Echo: when someone walks into the room (an occupancy or motion sensor), and at the top of every
   hour while it stays occupied, tell the Echo to open the dashboard, so it comes back from Amazon's
   photo screensaver. Refreshes the Alexa Media connection first, since it can go stale and drop commands. */
function esvPresenceAutomation(s, P, label) {
  if (!s.presence_sensor || !s.alexa_player) return null;
  const open = esvRoutine(s) ? { media_content_type: 'routine', media_content_id: esvRoutine(s) } : { media_content_type: 'custom', media_content_id: 'open silk' };
  const music = s.music_mode === 'sonos' ? s.sonos_player : s.music_player;
  const notPlaying = (id, alias) => ({ alias, condition: 'not', conditions: [{ condition: 'state', entity_id: id, state: 'playing' }] });
  const conditions = esvActiveHours(s).concat([
    { alias: 'Someone in the room', condition: 'state', entity_id: s.presence_sensor, state: 'on' },
    { alias: 'No recipe on screen', condition: 'state', entity_id: 'input_boolean.' + P + 'recipe_open', state: 'off' },
    { alias: 'No timer ringing', condition: 'state', entity_id: 'input_boolean.' + P + 'timer_ringing', state: 'off' },
    notPlaying(s.alexa_player, 'The Echo is not playing something'),
  ]);
  if (music && music !== s.alexa_player) conditions.push(notPlaying(music, 'The music player is not playing'));
  return {
    id: P + 'reopen_on_presence',
    alias: 'Echo Show View (' + label + ') - Reopen the dashboard when the room is occupied',
    description: 'Stock Echo: when someone walks into the room, and at the top of every hour while it stays occupied, ' + (esvRoutine(s) ? 'run the Alexa routine "' + esvRoutine(s) + '"' : 'tell the Echo "open Silk"') + ' so the dashboard comes back from Amazon\'s screensaver. Skipped while a recipe is open, a timer is ringing, or something is playing.' + esvActiveText(s),
    mode: 'single',
    triggers: [
      { trigger: 'state', entity_id: s.presence_sensor, from: 'off', to: 'on', id: 'enter' },
      { trigger: 'time_pattern', minutes: '0', id: 'hourly' },
    ],
    conditions,
    actions: [
      { alias: 'Refresh the Alexa connection (it can go stale)', action: 'homeassistant.reload_config_entry', target: { entity_id: s.alexa_player }, continue_on_error: true },
      { wait_template: "{{ states('" + s.alexa_player + "') not in ['unavailable', 'unknown'] }}", timeout: '00:01:00', continue_on_timeout: true },
      { delay: '00:00:05' },
      { action: 'media_player.play_media', target: { entity_id: s.alexa_player }, data: open },
    ],
  };
}

/* The Home page (thermostat, buttons, camera): left out when nothing is chosen; otherwise it redraws when
   any of its entities change. */
/* Dashboard page: puts the first view of another dashboard in front of the wallpaper page. */
async function esvDashFace(dash, s, hass) {
  const path = String(s.page_dash || '').trim().replace(/^\/+/, '').split('/')[0];
  if (!path || path === (s.dash || esvDash())) return null;
  let templates = null;
  try { templates = (await hass.callWS({ type: 'lovelace/config', url_path: path })).button_card_templates || null; } catch (e) { console.warn('Echo Show View: cannot read dashboard ' + path, e); return null; }
  let found = false;
  const walk = (o) => {
    if (!o || typeof o !== 'object' || found) return;
    if (o.type === 'custom:swipe-card' && Array.isArray(o.cards)) {
      o.cards.unshift({ type: 'custom:esv-dashboard-page', dashboard: path });
      o.parameters = Object.assign({}, o.parameters, { initialSlide: String(s.start_page) === '-1' ? 0 : 2 });
      found = true; return;
    }
    if (Array.isArray(o.cards)) o.cards.forEach(walk);
    if (Array.isArray(o.views)) o.views.forEach(walk);
  };
  walk(dash);
  return found ? { templates } : null;
}

/* The page itself. The other dashboard is only built while this page is on screen, and is taken down a
   while after you leave it, so a small screen does not carry it all day. */
class EsvDashboardPage extends HTMLElement {
  setConfig(c) { if (!c || !c.dashboard) throw new Error('dashboard is required'); this._c = c; }
  set hass(h) { this._h = h; if (this._card) this._card.hass = h; this._pinState(); }
  getCardSize() { return 12; }
  connectedCallback() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' }).innerHTML = '<style>:host{display:block}#pg{position:relative;width:100%;height:100vh;overflow:hidden;background:#0b0e13}#c{position:absolute;inset:0}#w{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#9aa6b2;font:500 2.6vh Roboto,sans-serif}'
        + '#p{position:absolute;right:calc(2.4vw + 11vh);bottom:3.4vh;display:none;align-items:center;gap:1vh;min-height:6vh;padding:0 2.2vh;border-radius:3vh;border:1px solid rgba(255,255,255,.22);background:rgba(18,22,28,.78);color:#f3f5f7;font:600 2.1vh Roboto,sans-serif;cursor:pointer;z-index:5}#p.on{background:rgba(255,190,115,.24)}#p ha-icon{--mdc-icon-size:2.8vh}</style>'
        + '<div id="pg"><div id="c"></div><div id="w">Loading…</div><button id="p" type="button"><ha-icon></ha-icon><span></span></button></div>';
      this.shadowRoot.getElementById('p').addEventListener('click', () => this._pin());
    }
    this._io = new IntersectionObserver((es) => { this._seen = es[es.length - 1].isIntersecting; this._tick(); });
    this._io.observe(this.shadowRoot.getElementById('pg'));
    this._t = setInterval(() => this._tick(), 5000);
    this._pinState();
  }
  disconnectedCallback() { if (this._io) this._io.disconnect(); clearInterval(this._t); this._drop(); }
  _tick() {
    const show = this._seen && !document.hidden && !window.__saverOn;
    if (show) { this._left = 0; if (!this._card && !this._busy) this._build(); return; }
    if (!this._card) return;
    this._left = this._left || Date.now();
    if (Date.now() - this._left > (window.__saverOn || document.hidden ? 5000 : 90000)) this._drop();
  }
  async _build() {
    this._busy = true; const w = this.shadowRoot.getElementById('w'); w.style.display = 'flex'; w.textContent = 'Loading…';
    try {
      const cfg = await this._h.callWS({ type: 'lovelace/config', url_path: this._c.dashboard });
      const v = (cfg.views || [])[0] || {}; const cards = v.cards || (v.sections || []).flatMap((x) => x.cards || []);
      if (!cards.length) throw new Error('that dashboard has no cards');
      const el = (await window.loadCardHelpers()).createCardElement(cards.length === 1 ? cards[0] : { type: 'vertical-stack', cards });
      el.hass = this._h;
      if (this.isConnected) { this.shadowRoot.getElementById('c').replaceChildren(el); this._card = el; w.style.display = 'none'; }
    } catch (e) { w.textContent = 'Could not load this page: ' + ((e && e.message) || e); }
    this._busy = false;
  }
  _drop() { this._card = null; this._left = 0; const c = this.shadowRoot && this.shadowRoot.getElementById('c'); if (c) c.replaceChildren(); }
  /* "Main page" button. Saving a dashboard needs an administrator, so other users don't get the button. */
  _pinState() {
    const b = this.shadowRoot && this.shadowRoot.getElementById('p'); if (!b || !this._h) return;
    const admin = !!(this._h.user && this._h.user.is_admin), on = window.__esvStartFace === -1; const k = admin + '|' + on; if (this._pk === k) return; this._pk = k;
    b.style.display = admin ? 'flex' : 'none'; b.classList.toggle('on', on);
    b.querySelector('ha-icon').setAttribute('icon', on ? 'mdi:pin' : 'mdi:pin-outline'); b.querySelector('span').textContent = on ? 'Main page' : 'Make this the main page';
  }
  async _pin() {
    if (this._saving || window.__echoMoved) return; this._saving = true; const b = this.shadowRoot.getElementById('p'), t = b.querySelector('span');
    try {
      const url = esvDash(), cfg = await this._h.callWS({ type: 'lovelace/config', url_path: url });
      if (!cfg.strategy) throw new Error('no settings');
      t.textContent = 'Saving…';
      await this._h.callWS({ type: 'lovelace/config/save', url_path: url, config: Object.assign({}, cfg, { strategy: Object.assign({}, cfg.strategy, { start_page: window.__esvStartFace === -1 ? '1' : '-1' }) }) });
      setTimeout(() => location.reload(), 400);
    } catch (e) { t.textContent = 'Could not save'; this._pk = ''; setTimeout(() => this._pinState(), 3000); }
    this._saving = false;
  }
}
customElements.get('esv-dashboard-page') || customElements.define('esv-dashboard-page', EsvDashboardPage);

function esvHomeFace(dash, s) {
  const btns = esvList(s.home_buttons).slice(0, 10);
  const on = !!(s.home_climate || s.home_camera || btns.length);
  const walk = (o) => {
    if (!o || typeof o !== 'object') return;
    if (Array.isArray(o.cards)) {
      const i = o.cards.findIndex((c) => c && c.custom_fields && c.custom_fields.home);
      if (i >= 0) {
        if (!on) o.cards.splice(i, 1);
        else o.cards[i].triggers_update = [s.home_climate, s.home_camera, ...btns, 'sensor.time'].filter(Boolean);
      }
      o.cards.forEach(walk);
    }
    if (Array.isArray(o.views)) o.views.forEach(walk);
  };
  walk(dash);
}

function esvSuggested(schema) {
  const out = {};
  for (const f of schema || []) {
    if (f.type === 'expandable') out[f.name] = esvSuggested(f.schema);
    else if (f.description && f.description.suggested_value !== undefined && f.description.suggested_value !== null) out[f.name] = f.description.suggested_value;
    else if (f.default !== undefined) out[f.name] = f.default;
  }
  return out;
}

async function esvPointViewAssist(hass, s) {
  const reg = await hass.callWS({ type: 'config/entity_registry/get', entity_id: s.va_sensor });
  const entry = reg && reg.config_entry_id;
  if (!entry) throw new Error('no View Assist entry for ' + s.va_sensor);
  let f = await hass.callApi('POST', 'config/config_entries/options/flow', { handler: entry, show_advanced_options: true });
  try {
    if (f.type === 'menu') {
      if (!(f.menu_options || []).includes('dashboard_options')) throw new Error('this View Assist version has no dashboard options');
      f = await hass.callApi('POST', 'config/config_entries/options/flow/' + f.flow_id, { next_step_id: 'dashboard_options' });
    }
    const names = (f.data_schema || []).map((x) => x.name);
    if (!names.includes('home')) throw new Error('no home screen option');
    const data = esvSuggested(f.data_schema);
    data.dashboard = '/' + s.dash;
    data.home = '/' + s.dash + '/echo-show';
    if (names.includes('music')) data.music = '/' + s.dash + '/echo-show';
    const r = await hass.callApi('POST', 'config/config_entries/options/flow/' + f.flow_id, data);
    if (r.type !== 'create_entry') throw new Error((r.errors && JSON.stringify(r.errors)) || r.type);
  } catch (e) {
    await hass.callApi('DELETE', 'config/config_entries/options/flow/' + f.flow_id).catch(() => null);
    throw e;
  }
}

window.customCards = window.customCards || [];
console.info('%c ECHO-SHOW-VIEW %c ' + ESV_VERSION + ' ', 'color:#fff;background:#1e88e5;font-weight:700', 'color:#1e88e5');
