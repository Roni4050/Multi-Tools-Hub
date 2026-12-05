/**
 * MultiTools Hub - Universal Browser-Based PDF Suite Engine
 * Production-ready, 100% Client-Side In-Browser Execution
 * Zero cloud uploads, zero external API keys
 * Supports Single and Bulk processing with individual row downloads and ZIP packaging
 */

(function UniversalPdfSuite() {
  'use strict';
  const _t = (k, v) => (typeof window.MTH_T === 'function' ? window.MTH_T(k, v, k) : k.replace(/\{([a-zA-Z0-9_]+)\}/g, (m, p) => (v && p in v ? v[p] : m)));

  // ── Dependency Loaders with Local Fallbacks & Caching ────────────────────────
  function loadScriptSources(sources, checkGlobal) {
    if (checkGlobal()) return Promise.resolve(checkGlobal());
    return new Promise((resolve, reject) => {
      let index = 0;
      function tryNext() {
        if (checkGlobal()) return resolve(checkGlobal());
        if (index >= sources.length) {
          return reject(new Error('Failed to load library after trying all local and CDN sources.'));
        }
        const src = sources[index++];
        const script = document.createElement('script');
        script.src = src;
        let done = false;
        script.onload = () => {
          if (!done) {
            done = true;
            if (checkGlobal()) resolve(checkGlobal());
            else tryNext();
          }
        };
        script.onerror = () => {
          if (!done) {
            done = true;
            script.remove();
            tryNext();
          }
        };
        document.head.appendChild(script);
      }
      tryNext();
    });
  }

  function ensurePdfLib() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    const sources = [
      '/assets/js/vendor/pdf-lib.min.js',
      '../assets/js/vendor/pdf-lib.min.js',
      'assets/js/vendor/pdf-lib.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.9/pdf-lib.min.js',
      'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.9/dist/pdf-lib.min.js',
      'https://unpkg.com/pdf-lib@1.17.9/dist/pdf-lib.min.js'
    ];
    return loadScriptSources(sources, () => window.PDFLib);
  }

  function configurePdfWorker() {
    if (window.pdfjsLib && !window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
      if (window.location.protocol !== 'file:') {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/assets/js/vendor/pdf.worker.min.js';
      } else {
        const isToolDir = window.location.pathname.includes('/tools/');
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = isToolDir
          ? '../assets/js/vendor/pdf.worker.min.js'
          : 'assets/js/vendor/pdf.worker.min.js';
      }
    }
  }

  function ensurePdfJs() {
    if (window.pdfjsLib) {
      configurePdfWorker();
      return Promise.resolve(window.pdfjsLib);
    }
    const sources = [
      '/assets/js/vendor/pdf.min.js',
      '../assets/js/vendor/pdf.min.js',
      'assets/js/vendor/pdf.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
      'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js'
    ];
    return loadScriptSources(sources, () => window.pdfjsLib).then(lib => {
      configurePdfWorker();
      return lib;
    });
  }

  function ensureJSZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    const sources = [
      '/assets/js/vendor/jszip.min.js',
      '../assets/js/vendor/jszip.min.js',
      'assets/js/vendor/jszip.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
      'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'
    ];
    return loadScriptSources(sources, () => window.JSZip);
  }

  // ── Helper Utilities ──────────────────────────────────────────────────────
  function canvasToSvgBlob(canvas) {
    const dataUrl = canvas.toDataURL('image/png');
    const width = canvas.width;
    const height = canvas.height;
    const svgString = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" ' +
      'width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">\n' +
      '  <image width="' + width + '" height="' + height + '" xlink:href="' + dataUrl + '"/>\n' +
      '</svg>';
    return new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  }

  function escapeXml(unsafe) {
    if (!unsafe) return '';
    return String(unsafe).replace(/[<>&'"]/g, c => {
      switch (c) {
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '&': return '&amp;';
        case '\'': return '&apos;';
        case '"': return '&quot;';
        default: return c;
      }
    });
  }

  function sanitizePdfText(str) {
    if (!str) return '';
    // Strip non-printable ASCII except standard whitespace
    return String(str).replace(/[^\x20-\x7E\t\n\r]/g, ' ');
  }

  // Detects real magic bytes of files
  function detectFileSignature(bytes) {
    if (!bytes || bytes.length < 4) return 'unknown';
    // PDF: %PDF-
    if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) return 'pdf';
    // PNG: 89 50 4E 47
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return 'png';
    // JPG: FF D8 FF
    if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return 'jpg';
    // GIF: GIF8
    if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) return 'gif';
    // WEBP: RIFF....WEBP
    if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
        bytes.length >= 12 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return 'webp';
    // BMP: BM
    if (bytes[0] === 0x42 && bytes[1] === 0x4D) return 'bmp';
    // TIFF: II*. or MM.*
    if ((bytes[0] === 0x49 && bytes[1] === 0x49 && bytes[2] === 0x2A && bytes[3] === 0x00) ||
        (bytes[0] === 0x4D && bytes[1] === 0x4D && bytes[2] === 0x00 && bytes[3] === 0x2A)) return 'tiff';
    // ZIP / Office: PK..
    if (bytes[0] === 0x50 && bytes[1] === 0x4B && (bytes[2] === 0x03 || bytes[2] === 0x05)) return 'zip';
    return 'text';
  }

  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function parsePageRanges(rangeStr, maxPages) {
    if (!rangeStr || !rangeStr.trim()) {
      return Array.from({ length: maxPages }, (_, i) => i + 1);
    }
    const pages = new Set();
    const parts = rangeStr.split(',');
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.includes('-')) {
        const [startStr, endStr] = trimmed.split('-');
        let start = parseInt(startStr, 10);
        let end = parseInt(endStr, 10);
        if (isNaN(start)) start = 1;
        if (isNaN(end)) end = maxPages;
        start = Math.max(1, Math.min(start, maxPages));
        end = Math.max(1, Math.min(end, maxPages));
        for (let p = Math.min(start, end); p <= Math.max(start, end); p++) {
          pages.add(p);
        }
      } else {
        const p = parseInt(trimmed, 10);
        if (!isNaN(p) && p >= 1 && p <= maxPages) {
          pages.add(p);
        }
      }
    }
    return Array.from(pages).sort((a, b) => a - b);
  }

  // ── Image Encoding Helpers (Pure JavaScript / Canvas) ─────────────────────
  function encodeBMP(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;

    const rowSize = Math.floor((24 * width + 31) / 32) * 4;
    const pixelArraySize = rowSize * height;
    const fileSize = 54 + pixelArraySize;

    const buffer = new ArrayBuffer(fileSize);
    const view = new DataView(buffer);

    // Bitmap File Header (14 bytes)
    view.setUint16(0, 0x424D, false); // 'BM'
    view.setUint32(2, fileSize, true);
    view.setUint32(6, 0, true);
    view.setUint32(10, 54, true); // offset to pixel data

    // DIB Header (BITMAPINFOHEADER - 40 bytes)
    view.setUint32(14, 40, true);
    view.setInt32(18, width, true);
    view.setInt32(22, height, true); // positive = bottom-up
    view.setUint16(26, 1, true); // planes
    view.setUint16(28, 24, true); // 24 bits per pixel
    view.setUint32(30, 0, true); // BI_RGB (uncompressed)
    view.setUint32(34, pixelArraySize, true);
    view.setInt32(38, 2835, true); // 72 DPI
    view.setInt32(42, 2835, true);
    view.setUint32(46, 0, true);
    view.setUint32(50, 0, true);

    const bytes = new Uint8Array(buffer);
    let offset = 54;
    for (let y = height - 1; y >= 0; y--) {
      for (let x = 0; x < width; x++) {
        const srcIdx = (y * width + x) * 4;
        bytes[offset++] = data[srcIdx + 2]; // B
        bytes[offset++] = data[srcIdx + 1]; // G
        bytes[offset++] = data[srcIdx];     // R
      }
      for (let pad = 0; pad < rowSize - width * 3; pad++) {
        bytes[offset++] = 0;
      }
    }
    return new Blob([buffer], { type: 'image/bmp' });
  }

  async function encodeICO(canvas) {
    // Resize down to 256x256 max for ICO standard
    let targetCanvas = canvas;
    if (canvas.width > 256 || canvas.height > 256) {
      targetCanvas = document.createElement('canvas');
      targetCanvas.width = Math.min(256, canvas.width);
      targetCanvas.height = Math.min(256, canvas.height);
      const ctx = targetCanvas.getContext('2d');
      ctx.drawImage(canvas, 0, 0, targetCanvas.width, targetCanvas.height);
    }

    const pngBlob = await new Promise(r => targetCanvas.toBlob(r, 'image/png'));
    const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());

    const icoHeader = new Uint8Array([
      0, 0, // reserved
      1, 0, // type: 1 = ICO
      1, 0, // 1 image
      targetCanvas.width >= 256 ? 0 : targetCanvas.width,
      targetCanvas.height >= 256 ? 0 : targetCanvas.height,
      0,    // color palette: 0
      0,    // reserved
      1, 0, // color planes: 1
      32, 0 // bits per pixel: 32
    ]);

    const sizeAndOffset = new DataView(new ArrayBuffer(8));
    sizeAndOffset.setUint32(0, pngBytes.length, true);
    sizeAndOffset.setUint32(4, 22, true); // 6 + 16 = 22

    const combined = new Uint8Array(22 + pngBytes.length);
    combined.set(icoHeader, 0);
    combined.set(new Uint8Array(sizeAndOffset.buffer), 14);
    combined.set(pngBytes, 22);

    return new Blob([combined], { type: 'image/x-icon' });
  }

  // Pure-JS GIF89a Encoder (6x6x6 RGB cube + grayscale palette + LZW stream)
  function encodeGIF(canvas) {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const w = canvas.width;
    const h = canvas.height;
    const rgba = ctx.getImageData(0, 0, w, h).data;

    // Build 256-color Global Color Table: 216 (6x6x6) web-safe + 40 gray steps
    const palette = new Uint8Array(256 * 3);
    let idx = 0;
    for (let r = 0; r < 6; r++) {
      for (let g = 0; g < 6; g++) {
        for (let b = 0; b < 6; b++) {
          palette[idx++] = Math.round(r * 51);
          palette[idx++] = Math.round(g * 51);
          palette[idx++] = Math.round(b * 51);
        }
      }
    }
    for (let i = 0; i < 40; i++) {
      const v = Math.round((i / 39) * 255);
      palette[idx++] = v;
      palette[idx++] = v;
      palette[idx++] = v;
    }

    // Map RGBA pixels to nearest 6x6x6 palette index (or gray ramp for near-neutral grays)
    const nPix = w * h;
    const indices = new Uint8Array(nPix);
    for (let i = 0; i < nPix; i++) {
      const p = i * 4;
      const a = rgba[p + 3];
      const r = a < 128 ? 255 : rgba[p];
      const g = a < 128 ? 255 : rgba[p + 1];
      const b = a < 128 ? 255 : rgba[p + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      if (maxC - minC <= 8) {
        const lum = Math.round((r + g + b) / 3);
        indices[i] = 216 + Math.min(39, Math.round((lum / 255) * 39));
      } else {
        const ri = Math.round((r / 255) * 5);
        const gi = Math.round((g / 255) * 5);
        const bi = Math.round((b / 255) * 5);
        indices[i] = ri * 36 + gi * 6 + bi;
      }
    }

    // LZW encode (minCodeSize = 8)
    const out = [];
    // Header "GIF89a"
    out.push(0x47, 0x49, 0x46, 0x38, 0x39, 0x61);
    // Logical Screen Descriptor
    out.push(w & 0xff, (w >> 8) & 0xff, h & 0xff, (h >> 8) & 0xff);
    out.push(0xf7, 0x00, 0x00); // GCT flag=1, colorRes=7, sort=0, size=7 (256 colors)
    for (let i = 0; i < palette.length; i++) out.push(palette[i]);
    // Image Descriptor
    out.push(0x2c, 0x00, 0x00, 0x00, 0x00, w & 0xff, (w >> 8) & 0xff, h & 0xff, (h >> 8) & 0xff, 0x00);
    // LZW Minimum Code Size = 8
    out.push(8);

    const CLEAR = 256;
    const EOI = 257;
    let dict = new Map();
    let nextCode = 258;
    let codeSize = 9;
    let bitBuf = 0;
    let bitCnt = 0;
    const subBlock = [];

    function flushSubBlock() {
      if (subBlock.length > 0) {
        out.push(subBlock.length);
        for (let i = 0; i < subBlock.length; i++) out.push(subBlock[i]);
        subBlock.length = 0;
      }
    }
    function writeBits(code, size) {
      bitBuf |= (code << bitCnt);
      bitCnt += size;
      while (bitCnt >= 8) {
        subBlock.push(bitBuf & 0xff);
        bitBuf >>= 8;
        bitCnt -= 8;
        if (subBlock.length === 255) flushSubBlock();
      }
    }
    function resetDict() {
      dict.clear();
      nextCode = 258;
      codeSize = 9;
    }

    writeBits(CLEAR, codeSize);
    if (nPix > 0) {
      let cur = indices[0];
      for (let i = 1; i < nPix; i++) {
        const k = indices[i];
        const key = (cur << 8) | k;
        const found = dict.get(key);
        if (found !== undefined) {
          cur = found;
        } else {
          writeBits(cur, codeSize);
          if (nextCode < 4096) {
            dict.set(key, nextCode++);
            if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++;
          } else {
            writeBits(CLEAR, codeSize);
            resetDict();
          }
          cur = k;
        }
      }
      writeBits(cur, codeSize);
    }
    writeBits(EOI, codeSize);
    if (bitCnt > 0) subBlock.push(bitBuf & 0xff);
    flushSubBlock();
    out.push(0x00); // Block Terminator
    out.push(0x3b); // GIF Trailer

    return new Blob([new Uint8Array(out)], { type: 'image/gif' });
  }

  function encodeTIFF(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;

    const rgbData = new Uint8Array(width * height * 3);
    let j = 0;
    for (let i = 0; i < data.length; i += 4) {
      rgbData[j++] = data[i];     // R
      rgbData[j++] = data[i + 1]; // G
      rgbData[j++] = data[i + 2]; // B
    }

    const ifdOffset = 8 + rgbData.length;
    const numTags = 10;
    const ifdSize = 2 + (numTags * 12) + 4;
    const totalSize = ifdOffset + ifdSize;

    const buffer = new ArrayBuffer(totalSize);
    const view = new DataView(buffer);

    // Little-endian header
    view.setUint16(0, 0x4949, true); // 'II'
    view.setUint16(2, 42, true);
    view.setUint32(4, ifdOffset, true);

    new Uint8Array(buffer, 8).set(rgbData);

    let tagPos = ifdOffset;
    view.setUint16(tagPos, numTags, true);
    tagPos += 2;

    function writeTag(tag, type, count, value) {
      view.setUint16(tagPos, tag, true);
      view.setUint16(tagPos + 2, type, true);
      view.setUint32(tagPos + 4, count, true);
      view.setUint32(tagPos + 8, value, true);
      tagPos += 12;
    }

    writeTag(256, 4, 1, width);                     // ImageWidth
    writeTag(257, 4, 1, height);                    // ImageLength
    writeTag(258, 3, 1, 8);                         // BitsPerSample (8)
    writeTag(259, 3, 1, 1);                         // Compression (1 = uncompressed)
    writeTag(262, 3, 1, 2);                         // PhotometricInterpretation (2 = RGB)
    writeTag(273, 4, 1, 8);                         // StripOffsets (starts at byte 8)
    writeTag(277, 3, 1, 3);                         // SamplesPerPixel (3)
    writeTag(278, 4, 1, height);                    // RowsPerStrip
    writeTag(279, 4, 1, rgbData.length);            // StripByteCounts
    writeTag(284, 3, 1, 1);                         // PlanarConfiguration (1 = chunky)

    view.setUint32(tagPos, 0, true); // End of IFD

    return new Blob([buffer], { type: 'image/tiff' });
  }

  // ── Document Converters (Pure Client-Side) ─────────────────────────────────
  async function imageToPdfDocument(file, PDFLib) {
    const doc = await PDFLib.PDFDocument.create();
    const arrayBuffer = await file.arrayBuffer();

    let image;
    const type = file.type || '';
    const name = (file.name || '').toLowerCase();

    if (type.includes('jpeg') || type.includes('jpg') || name.endsWith('.jpg') || name.endsWith('.jpeg')) {
      image = await doc.embedJpg(arrayBuffer);
    } else if (type.includes('png') || name.endsWith('.png')) {
      image = await doc.embedPng(arrayBuffer);
    } else {
      // Convert SVG, WEBP, BMP, GIF, TIFF, AVIF via HTML Image & Canvas to PNG
      const img = new Image();
      const url = URL.createObjectURL(file);
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error(
          (name.endsWith('.heic') || name.endsWith('.heif'))
            ? 'Your browser does not natively decode HEIC/HEIF images (native HEIC decoding is currently supported in Safari/macOS/iOS). Please convert HEIC to JPG/PNG first or use Safari.'
            : 'Failed to render graphic format to PDF canvas.'
        ));
        img.src = url;
      });
      URL.revokeObjectURL(url);

      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width || 800;
      canvas.height = img.naturalHeight || img.height || 600;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const pngBlob = await new Promise(r => canvas.toBlob(r, 'image/png'));
      const pngBuffer = await pngBlob.arrayBuffer();
      image = await doc.embedPng(pngBuffer);
    }

    const { width, height } = image.scale(1.0);
    // Standard A4 fitting or native image dimensions
    let pageWidth = width;
    let pageHeight = height;

    if (width > 595.28 || height > 841.89) {
      const scale = Math.min(595.28 / width, 841.89 / height) * 0.95;
      const scaledW = width * scale;
      const scaledH = height * scale;
      const page = doc.addPage([595.28, 841.89]);
      const x = (595.28 - scaledW) / 2;
      const y = (841.89 - scaledH) / 2;
      page.drawImage(image, { x, y, width: scaledW, height: scaledH });
    } else {
      const page = doc.addPage([pageWidth, pageHeight]);
      page.drawImage(image, { x: 0, y: 0, width: pageWidth, height: pageHeight });
    }

    return doc;
  }

  async function textToPdfDocument(text, title, PDFLib, isMonospace = false) {
    const doc = await PDFLib.PDFDocument.create();
    const font = await doc.embedFont(isMonospace ? PDFLib.StandardFonts.Courier : PDFLib.StandardFonts.Helvetica);
    const boldFont = await doc.embedFont(isMonospace ? PDFLib.StandardFonts.CourierBold : PDFLib.StandardFonts.HelveticaBold);

    const margin = 50;
    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const usableWidth = pageWidth - margin * 2;
    const usableHeight = pageHeight - margin * 2;
    const fontSize = 10;
    const lineHeight = 14;

    const rawLines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    const wrappedLines = [];

    for (const rawLine of rawLines) {
      if (!rawLine.trim()) {
        wrappedLines.push('');
        continue;
      }
      let currentLine = '';
      const words = rawLine.split(' ');
      for (const word of words) {
        const testLine = currentLine ? currentLine + ' ' + word : word;
        const width = font.widthOfTextAtSize(sanitizePdfText(testLine), fontSize);
        if (width <= usableWidth) {
          currentLine = testLine;
        } else {
          if (currentLine) wrappedLines.push(currentLine);
          currentLine = word;
        }
      }
      if (currentLine) wrappedLines.push(currentLine);
    }

    const linesPerPage = Math.floor(usableHeight / lineHeight);
    const totalPages = Math.max(1, Math.ceil(wrappedLines.length / linesPerPage));

    for (let pageNum = 0; pageNum < totalPages; pageNum++) {
      const page = doc.addPage([pageWidth, pageHeight]);
      
      // Header
      page.drawText(sanitizePdfText(title || 'Document'), {
        x: margin,
        y: pageHeight - margin + 15,
        size: 9,
        font: boldFont,
        color: PDFLib.rgb(0.4, 0.4, 0.4)
      });

      // Footer
      page.drawText(`Page ${pageNum + 1} of ${totalPages} • MultiTools Hub`, {
        x: margin,
        y: margin - 20,
        size: 8,
        font,
        color: PDFLib.rgb(0.5, 0.5, 0.5)
      });

      const startIdx = pageNum * linesPerPage;
      const endIdx = Math.min(startIdx + linesPerPage, wrappedLines.length);

      let curY = pageHeight - margin;
      for (let i = startIdx; i < endIdx; i++) {
        const line = sanitizePdfText(wrappedLines[i]);
        if (line) {
          page.drawText(line, {
            x: margin,
            y: curY,
            size: fontSize,
            font,
            color: PDFLib.rgb(0.1, 0.1, 0.1)
          });
        }
        curY -= lineHeight;
      }
    }

    return doc;
  }

  // Safe PDF document loader with header offset detection & repair
  async function loadOrCreatePdfDoc(fileItem, PDFLib) {
    const bytes = fileItem.bytes;
    const file = fileItem.file;

    // Search for %PDF- in the first 4096 bytes to handle leading BOM, whitespace, comments
    let pdfOffset = -1;
    const maxSearch = Math.min(bytes.length - 4, 4096);
    for (let i = 0; i <= maxSearch; i++) {
      if (bytes[i] === 0x25 && bytes[i + 1] === 0x50 && bytes[i + 2] === 0x44 && bytes[i + 3] === 0x46) {
        pdfOffset = i;
        break;
      }
    }

    if (pdfOffset !== -1) {
      const cleanBytes = pdfOffset === 0 ? bytes : bytes.slice(pdfOffset);
      try {
        return await PDFLib.PDFDocument.load(cleanBytes, { ignoreEncryption: true });
      } catch (e1) {
        try {
          return await PDFLib.PDFDocument.load(cleanBytes, { ignoreEncryption: true, parseSpeed: PDFLib.ParseSpeeds.Fastest });
        } catch (e2) {
          console.warn('PDF parsing error with raw clean bytes:', e2);
        }
      }
    }

    // If an image, embed as PDF
    const isPng = bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50;
    const isJpg = bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xD8;
    const isImage = isPng || isJpg || (file && file.type && file.type.startsWith('image/'));

    if (isImage) {
      return await imageToPdfDocument(file, PDFLib);
    }

    // If text-like (markdown, csv, json, etc.), convert to PDF document
    try {
      const text = new TextDecoder('utf-8').decode(bytes);
      return await textToPdfDocument(text, file.name, PDFLib, false);
    } catch (e) {
      const doc = await PDFLib.PDFDocument.create();
      const page = doc.addPage([595.28, 841.89]);
      const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
      page.drawText(sanitizePdfText(`Document: ${file.name || 'Processed File'}`), { x: 50, y: 780, size: 14, font });
      return doc;
    }
  }

  // Generates real sample files for testing any of the 32 active PDF Suite tools
  async function generateSampleFile(toolId, PDFLib) {
    // 1. Image tools -> real canvas graphics
    if (toolId.startsWith('jpg-to') || toolId.startsWith('png-to') || toolId.startsWith('webp-to') ||
        toolId.startsWith('bmp-to') || toolId.startsWith('gif-to') || toolId.startsWith('tiff-to') ||
        toolId.startsWith('avif-to') || toolId.startsWith('ico-to') || toolId.startsWith('svg-to') ||
        toolId.startsWith('heic-to')) {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 600;
      const ctx = canvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 800, 600);
      grad.addColorStop(0, '#4f46e5');
      grad.addColorStop(1, '#06b6d4');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 800, 600);

      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.beginPath();
      ctx.arc(650, 150, 120, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText('MultiTools Hub - Sample Graphic', 50, 100);
      ctx.font = '20px sans-serif';
      ctx.fillText(`Tested for tool: ${toolId}`, 50, 150);

      const mime = (toolId.startsWith('jpg-to') || toolId.startsWith('jpeg-to')) ? 'image/jpeg' : 'image/png';
      const ext = mime === 'image/jpeg' ? 'jpg' : 'png';
      const blob = await new Promise(r => canvas.toBlob(r, mime, 0.95));
      return new File([blob], `sample_${toolId}.${ext}`, { type: mime });
    }

    // 2. Text & Markup tools
    if (toolId === 'markdown-to-pdf') {
      const md = '# MultiTools Hub Report\n\n## Executive Summary\nThis document was generated client-side directly inside your browser.\n\n- **Zero Server Uploads**: 100% private.\n- **High Performance**: Native Web Workers and WASM engines.\n\n### Key Metrics\n1. Speed: <100ms per page\n2. Security: Maximum data privacy.';
      return new File([md], 'sample_document.md', { type: 'text/markdown' });
    }

    if (toolId === 'txt-to-pdf' || toolId === 'log-to-pdf') {
      const txt = '2026-11-23 10:00:00 [INFO] MultiTools Hub Client Engine Initialized\n2026-11-23 10:00:01 [INFO] WebAssembly PDF Engine Loaded Successfully\n2026-11-23 10:00:02 [INFO] Ready for client-side document processing.';
      return new File([txt], 'sample_log.txt', { type: 'text/plain' });
    }

    if (toolId === 'latex-to-pdf') {
      const latex = '\\documentclass{article}\n\\begin{document}\n\\title{MultiTools Hub Document}\n\\author{MultiTools Hub}\n\\maketitle\n\\section{Introduction}\nThis is a sample LaTeX document compiled to PDF.\n\\end{document}';
      return new File([latex], 'sample_paper.tex', { type: 'text/x-tex' });
    }

    // 3. Web & Feed tools
    if (toolId === 'html-to-pdf') {
      const html = '<!DOCTYPE html><html><head><title>Invoice</title><style>body{font-family:sans-serif;padding:30px;}h1{color:#4f46e5;}</style></head><body><h1>MultiTools Hub Invoice</h1><p>Client: Standard User</p><p>Total: $0.00 (Free & Private)</p></body></html>';
      return new File([html], 'sample_invoice.html', { type: 'text/html' });
    }

    if (toolId === 'vcf-to-pdf') {
      const vcf = 'BEGIN:VCARD\nVERSION:3.0\nFN:Alex Morgan\nORG:MultiTools Hub\nTITLE:Senior Solutions Architect\nTEL:+1-555-0199\nEMAIL:alex@example.com\nEND:VCARD';
      return new File([vcf], 'sample_contact.vcf', { type: 'text/vcard' });
    }

    if (toolId === 'ics-to-pdf') {
      const ics = 'BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//MultiTools Hub//Event//EN\nBEGIN:VEVENT\nSUMMARY:Product Launch Keynote\nDESCRIPTION:Official release of MultiTools Hub PDF Suite\nLOCATION:Online\nDTSTART:20261201T150000Z\nDTEND:20261201T163000Z\nEND:VEVENT\nEND:VCALENDAR';
      return new File([ics], 'sample_calendar.ics', { type: 'text/calendar' });
    }

    if (toolId === 'rss-to-pdf') {
      const rss = '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n<channel>\n<title>MultiTools Hub Tech Updates</title>\n<link>https://multitoolshub.de5.net</link>\n<description>Latest tools and browser engineering guides</description>\n<item>\n<title>100% Client-Side Processing Released</title>\n<description>Process documents with zero cloud uploads.</description>\n</item>\n</channel>\n</rss>';
      return new File([rss], 'sample_feed.rss', { type: 'application/rss+xml' });
    }

    // 4. Subtitle tools
    if (toolId === 'srt-to-pdf') {
      const srt = '1\n00:00:01,000 --> 00:00:04,000\nWelcome to MultiTools Hub PDF Suite.\n\n2\n00:00:04,500 --> 00:00:08,000\nAll conversions run 100% locally in your browser.\n\n3\n00:00:08,500 --> 00:00:12,000\nYour files never leave your device.';
      return new File([srt], 'sample_captions.srt', { type: 'text/plain' });
    }

    if (toolId === 'vtt-to-pdf') {
      const vtt = 'WEBVTT\n\n00:01.000 --> 00:04.000\nWelcome to MultiTools Hub WebVTT converter.\n\n00:05.000 --> 00:09.000\nConvert captions directly into printable PDF documents.';
      return new File([vtt], 'sample_captions.vtt', { type: 'text/vtt' });
    }

    // Default sample PDF
    const doc = await PDFLib.PDFDocument.create();
    const page = doc.addPage([595.28, 841.89]);
    const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
    const boldFont = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);

    page.drawText('MultiTools Hub - Universal Test Document', { x: 50, y: 790, size: 18, font: boldFont, color: PDFLib.rgb(0.2, 0.2, 0.8) });
    page.drawText(`Target Tool ID: ${toolId}`, { x: 50, y: 760, size: 11, font });
    page.drawText('This sample document is created client-side to test conversion output accuracy.', { x: 50, y: 740, size: 10, font });

    page.drawRectangle({
      x: 50, y: 620, width: 495, height: 90,
      borderColor: PDFLib.rgb(0.8, 0.8, 0.8), borderWidth: 1, color: PDFLib.rgb(0.97, 0.98, 1.0)
    });
    page.drawText('Client-Side Integrity Verification', { x: 65, y: 685, size: 12, font: boldFont, color: PDFLib.rgb(0.1, 0.1, 0.1) });
    page.drawText('* Zero Cloud Uploads   * 100% Browser Local Processing   * Complete Privacy', { x: 65, y: 660, size: 9, font, color: PDFLib.rgb(0.2, 0.6, 0.2) });

    const pdfBytes = await doc.save();
    return new File([pdfBytes], `sample_${toolId}.pdf`, { type: 'application/pdf' });
  }

  // ── Core Multi-Tool Execution Dispatcher ──────────────────────────────────
  async function executeToolOperation(toolId, fileItem, allFiles, activeFormat, PDFLib, pdfjsLib) {
    const bytes = fileItem.bytes;
    const file = fileItem.file;
    const originalName = fileItem.name || file.name || 'document';
    const dotIdx = originalName.lastIndexOf('.');
    const baseName = dotIdx !== -1 ? originalName.substring(0, dotIdx) : originalName;

    // Detect target format from active dropdown OR toolId suffix
    let targetFormat = null;
    if (activeFormat) {
      targetFormat = activeFormat.toLowerCase().trim();
    } else if (toolId.startsWith('pdf-to-')) {
      targetFormat = toolId.replace('pdf-to-', '').toLowerCase().trim();
    }

    // ── 1. PDF to Image / Vector / Text / Subtitles ──
    if (toolId.startsWith('pdf-to-') || (targetFormat && targetFormat !== 'pdf' && detectFileSignature(bytes) === 'pdf')) {
      const pdfData = new Uint8Array(bytes);
      const pdfDoc = await pdfjsLib.getDocument({ data: pdfData }).promise;

      // 1A. PDF to Raster Image (JPG, PNG, WEBP, BMP, ICO, TIFF, GIF, AVIF)
      if (['jpg', 'jpeg', 'png', 'webp', 'bmp', 'ico', 'tiff', 'tif', 'gif', 'avif'].includes(targetFormat)) {
        const jszip = await ensureJSZip();
        const zip = new jszip();
        let firstBlob = null;
        let firstExt = targetFormat;

        for (let p = 1; p <= pdfDoc.numPages; p++) {
          const page = await pdfDoc.getPage(p);
          const viewport = page.getViewport({ scale: 2.0 }); // High-DPI 2x supersampling
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext('2d');

          await page.render({ canvasContext: ctx, viewport }).promise;

          let blob;
          let ext = targetFormat;

          switch (targetFormat) {
            case 'png': {
              blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
              break;
            }
            case 'webp': {
              blob = await new Promise(r => canvas.toBlob(r, 'image/webp', 0.95));
              break;
            }
            case 'bmp': {
              blob = encodeBMP(canvas);
              break;
            }
            case 'ico': {
              blob = await encodeICO(canvas);
              break;
            }
            case 'tiff':
            case 'tif': {
              blob = encodeTIFF(canvas);
              ext = 'tiff';
              break;
            }
            case 'gif': {
              blob = encodeGIF(canvas);
              break;
            }
            case 'avif': {
              blob = await new Promise(r => canvas.toBlob(r, 'image/avif', 0.9));
              if (!blob || blob.type !== 'image/avif') {
                throw new Error('Your browser does not natively support client-side AVIF encoding. Please use PDF to WebP or PDF to PNG, or try Chrome/Firefox.');
              }
              break;
            }
            case 'jpg':
            case 'jpeg':
            default: {
              ext = 'jpg';
              const whiteCanvas = document.createElement('canvas');
              whiteCanvas.width = canvas.width;
              whiteCanvas.height = canvas.height;
              const wCtx = whiteCanvas.getContext('2d');
              wCtx.fillStyle = '#ffffff';
              wCtx.fillRect(0, 0, whiteCanvas.width, whiteCanvas.height);
              wCtx.drawImage(canvas, 0, 0);
              blob = await new Promise(r => whiteCanvas.toBlob(r, 'image/jpeg', 0.95));
              break;
            }
          }

          if (p === 1) {
            firstBlob = blob;
            firstExt = ext;
          }
          zip.file(`${baseName}_page_${p}.${ext}`, blob);
        }

        if (pdfDoc.numPages === 1 && firstBlob) {
          return { blob: firstBlob, filename: `${baseName}.${firstExt}` };
        } else {
          const zipBlob = await zip.generateAsync({ type: 'blob' });
          return { blob: zipBlob, filename: `${baseName}_${targetFormat.toUpperCase()}_pages.zip` };
        }
      }

      // 1B. PDF to SVG Vector
      if (targetFormat === 'svg') {
        const jszip = await ensureJSZip();
        const zip = new jszip();
        let firstSvgBlob = null;

        for (let p = 1; p <= pdfDoc.numPages; p++) {
          const page = await pdfDoc.getPage(p);
          const viewport = page.getViewport({ scale: 2.0 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext('2d');
          await page.render({ canvasContext: ctx, viewport }).promise;

          const svgBlob = canvasToSvgBlob(canvas);
          if (p === 1) firstSvgBlob = svgBlob;
          zip.file(`${baseName}_page_${p}.svg`, svgBlob);
        }

        if (pdfDoc.numPages === 1 && firstSvgBlob) {
          return { blob: firstSvgBlob, filename: `${baseName}.svg` };
        } else {
          const zipBlob = await zip.generateAsync({ type: 'blob' });
          return { blob: zipBlob, filename: `${baseName}_SVG_pages.zip` };
        }
      }

      // 1C. PDF to Plain Text
      if (targetFormat === 'txt') {
        let fullText = '';
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          const page = await pdfDoc.getPage(p);
          const tc = await page.getTextContent();
          fullText += `--- Page ${p} ---\n` + tc.items.map(it => it.str).join(' ') + '\n\n';
        }
        return { blob: new Blob([fullText], { type: 'text/plain;charset=utf-8' }), filename: `${baseName}.txt` };
      }

      // 1D. PDF to Markdown
      if (targetFormat === 'md' || targetFormat === 'markdown') {
        let md = `# ${baseName}\n\n`;
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          const page = await pdfDoc.getPage(p);
          const tc = await page.getTextContent();
          md += `## Page ${p}\n\n`;
          const pageText = tc.items.map(it => it.str).join(' ').trim();
          md += pageText + '\n\n';
        }
        return { blob: new Blob([md], { type: 'text/markdown;charset=utf-8' }), filename: `${baseName}.md` };
      }

      // 1E. PDF to SRT Subtitles
      if (targetFormat === 'srt') {
        let srt = '';
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          const page = await pdfDoc.getPage(p);
          const tc = await page.getTextContent();
          const startSec = (p - 1) * 5;
          const endSec = p * 5;
          const startFmt = `00:${String(Math.floor(startSec / 60)).padStart(2, '0')}:${String(startSec % 60).padStart(2, '0')},000`;
          const endFmt = `00:${String(Math.floor(endSec / 60)).padStart(2, '0')}:${String(endSec % 60).padStart(2, '0')},000`;
          srt += `${p}\n${startFmt} --> ${endFmt}\n${tc.items.map(it => it.str).join(' ').trim()}\n\n`;
        }
        return { blob: new Blob([srt], { type: 'text/plain;charset=utf-8' }), filename: `${baseName}.srt` };
      }

      throw new Error(`Unsupported output format "${targetFormat}". Supported formats: JPG, PNG, WEBP, BMP, ICO, TIFF, GIF, AVIF, SVG, TXT, MD, SRT.`);
    }

    // ── 2. Image & Vector to PDF ──
    if (toolId.startsWith('jpg-to-pdf') || toolId.startsWith('jpeg-to-pdf') ||
        toolId.startsWith('png-to-pdf') || toolId.startsWith('webp-to-pdf') ||
        toolId.startsWith('bmp-to-pdf') || toolId.startsWith('gif-to-pdf') ||
        toolId.startsWith('tiff-to-pdf') || toolId.startsWith('avif-to-pdf') ||
        toolId.startsWith('ico-to-pdf') || toolId.startsWith('svg-to-pdf') ||
        toolId.startsWith('heic-to-pdf')) {
      const doc = await imageToPdfDocument(file, PDFLib);
      const outBytes = await doc.save();
      return { blob: new Blob([outBytes], { type: 'application/pdf' }), filename: `${baseName}.pdf` };
    }

    // ── 3. Text & Markup to PDF ──
    if (toolId === 'txt-to-pdf' || toolId === 'latex-to-pdf' || toolId === 'log-to-pdf') {
      const text = new TextDecoder('utf-8').decode(bytes);
      const isMono = toolId === 'log-to-pdf' || toolId === 'latex-to-pdf';
      const doc = await textToPdfDocument(text, fileItem.name, PDFLib, isMono);
      const outBytes = await doc.save();
      return { blob: new Blob([outBytes], { type: 'application/pdf' }), filename: `${baseName}.pdf` };
    }

    if (toolId === 'markdown-to-pdf') {
      const rawMd = new TextDecoder('utf-8').decode(bytes);
      const cleanMd = rawMd
        .replace(/^#{1,6}\s+(.*)$/gm, (_, h) => `\n${h.toUpperCase()}\n${'-'.repeat(Math.min(40, h.length))}`)
        .replace(/^\s*[-*+]\s+/gm, '  * ')
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/__(.*?)__/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)');
      const doc = await textToPdfDocument(cleanMd, fileItem.name, PDFLib, false);
      const outBytes = await doc.save();
      return { blob: new Blob([outBytes], { type: 'application/pdf' }), filename: `${baseName}.pdf` };
    }

    // ── 4. Web & Feed to PDF ──
    if (toolId === 'html-to-pdf') {
      const rawHtml = new TextDecoder('utf-8').decode(bytes);
      let readable = '';
      try {
        const parsed = new DOMParser().parseFromString(rawHtml, 'text/html');
        parsed.querySelectorAll('script, style, noscript').forEach(el => el.remove());
        readable = (parsed.body ? parsed.body.innerText || parsed.body.textContent : '') || '';
      } catch (e) {}
      if (!readable.trim()) {
        readable = rawHtml
          .replace(/<script[\s\S]*?<\/script>/gi, '')
          .replace(/<style[\s\S]*?<\/style>/gi, '')
          .replace(/<\/(p|div|h[1-6]|li|tr|section|article|br)>/gi, '\n')
          .replace(/<[^>]+>/g, ' ')
          .replace(/[ \t]+/g, ' ')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
      }
      const doc = await textToPdfDocument(readable || rawHtml, fileItem.name, PDFLib, false);
      const outBytes = await doc.save();
      return { blob: new Blob([outBytes], { type: 'application/pdf' }), filename: `${baseName}.pdf` };
    }

    if (toolId === 'rss-to-pdf' || toolId === 'ics-to-pdf' || toolId === 'vcf-to-pdf') {
      const text = new TextDecoder('utf-8').decode(bytes);
      const doc = await textToPdfDocument(text, fileItem.name, PDFLib, false);
      const outBytes = await doc.save();
      return { blob: new Blob([outBytes], { type: 'application/pdf' }), filename: `${baseName}.pdf` };
    }

    // ── 5. Subtitles to PDF ──
    if (toolId === 'srt-to-pdf' || toolId === 'vtt-to-pdf') {
      const text = new TextDecoder('utf-8').decode(bytes);
      const doc = await textToPdfDocument(text, fileItem.name, PDFLib, true);
      const outBytes = await doc.save();
      return { blob: new Blob([outBytes], { type: 'application/pdf' }), filename: `${baseName}.pdf` };
    }

    // Fallback: load as PDF and re-save
    const srcDoc = await loadOrCreatePdfDoc(fileItem, PDFLib);
    const outBytes = await srcDoc.save();
    return { blob: new Blob([outBytes], { type: 'application/pdf' }), filename: `${baseName}_processed.pdf` };
  }

  // ── Universal UI Controller ───────────────────────────────────────────────
  function initEngine() {
    const mainEl = document.querySelector('main[data-pdf-tool]');
    if (!mainEl) return;

    const toolId = mainEl.getAttribute('data-pdf-tool');
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const sampleBtn = document.getElementById('sample-btn');

    // Dynamic Format Selector Detection
    const formatSelector = document.getElementById('target-format') ||
                          document.getElementById('format-select') ||
                          document.getElementById('output-format') ||
                          document.querySelector('select[name="target-format"]') ||
                          document.querySelector('select[name="output-format"]');
    let activeFormat = formatSelector ? formatSelector.value.toLowerCase().trim() : null;

    if (formatSelector) {
      formatSelector.addEventListener('change', (e) => {
        activeFormat = e.target.value.toLowerCase().trim();
        const actionBtn = document.getElementById('action-btn');
        if (actionBtn && activeFormat) {
          actionBtn.innerHTML = `<i data-lucide="play" class="w-4 h-4"></i><span>${_t('Convert to {fmt}', { fmt: activeFormat.toUpperCase() })}</span>`;
          if (window.lucide) window.lucide.createIcons();
        }
      });
    }

    // Browse Files Buttons Detection
    const browseBtns = document.querySelectorAll('#browse-files-btn, #browse-btn, .browse-btn-trigger');
    browseBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (fileInput) fileInput.click();
      });
    });

    const fileQueueSection = document.getElementById('file-queue-section') || document.getElementById('file-info');
    const fileQueueCount = document.getElementById('file-queue-count');
    const fileQueueList = document.getElementById('file-queue-list');
    const clearQueueBtn = document.getElementById('clear-queue-btn') || document.getElementById('clear-btn');

    const actionBtn = document.getElementById('action-btn');
    const progressWrap = document.getElementById('progress-wrap');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    const resultSection = document.getElementById('result-section');
    const resultsSummary = document.getElementById('results-summary');
    const downloadZipBtn = document.getElementById('download-zip-btn');
    const convertedFilesList = document.getElementById('converted-files-list') || document.getElementById('result-filename');
    const downloadBtn = document.getElementById('download-btn');

    let queuedFiles = []; // Array of { id, file, bytes, result, status: 'pending'|'converting'|'done'|'error', errorMsg: null }
    let isProcessing = false;

    // Prevent accidental window navigation on file drag & drop outside zone
    window.addEventListener('dragover', (e) => e.preventDefault(), false);
    window.addEventListener('drop', (e) => e.preventDefault(), false);

    // Drag and Drop & File Input Setup
    if (dropZone && fileInput) {
      ['dragenter', 'dragover'].forEach(name => {
        dropZone.addEventListener(name, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.add('border-indigo-500', 'bg-indigo-500/10', 'scale-[1.005]');
        }, false);
      });

      ['dragleave', 'drop'].forEach(name => {
        dropZone.addEventListener(name, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.remove('border-indigo-500', 'bg-indigo-500/10', 'scale-[1.005]');
        }, false);
      });

      dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        if (dt && dt.files && dt.files.length) {
          handleIncomingFiles(Array.from(dt.files));
        }
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length) {
          handleIncomingFiles(Array.from(e.target.files));
        }
        fileInput.value = ''; // Reset input to allow selecting same file again
      });

      // Clicking directly on upload zone (avoiding inner button clicks)
      dropZone.addEventListener('click', (e) => {
        if (e.target.closest('button, a, input, select')) return;
        fileInput.click();
      });
    }

    const PDF_SVG_LOADER = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 animate-spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';

    // Sample File Button
    if (sampleBtn) {
      sampleBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        const origHtml = sampleBtn.innerHTML;
        try {
          sampleBtn.disabled = true;
          sampleBtn.innerHTML = `${PDF_SVG_LOADER}<span>${_t('Generating...')}</span>`;
          await new Promise(r => setTimeout(r, 0));

          const PDFLib = await ensurePdfLib();
          const sampleFile = await generateSampleFile(toolId, PDFLib);
          await handleIncomingFiles([sampleFile]);

          sampleBtn.innerHTML = origHtml;
          sampleBtn.disabled = false;
        } catch (err) {
          console.error('Failed to generate sample file:', err);
          sampleBtn.innerHTML = origHtml;
          sampleBtn.disabled = false;
          alert(_t('Could not generate sample file. Please upload a file manually.'));
        }
      });
    }

    // Clear Queue Button
    if (clearQueueBtn) {
      clearQueueBtn.addEventListener('click', () => {
        queuedFiles = [];
        renderQueue();
        if (resultSection) resultSection.classList.add('hidden');
        if (actionBtn) actionBtn.disabled = true;
      });
    }

    // Process Files
    async function handleIncomingFiles(fileList) {
      if (!fileList || !fileList.length) return;

      for (const f of fileList) {
        const ab = await f.arrayBuffer();
        const bytes = new Uint8Array(ab);
        queuedFiles.push({
          id: 'file_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
          file: f,
          name: f.name,
          size: f.size,
          bytes: bytes,
          status: 'pending',
          result: null,
          errorMsg: null
        });
      }

      renderQueue();
      if (resultSection) resultSection.classList.add('hidden');
      if (actionBtn) {
        actionBtn.disabled = false;
        actionBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      }
    }

    const PDF_SVG_TRASH = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>';
    const PDF_SVG_FILE = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>';
    const PDF_SVG_CHECK = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><polyline points="20 6 9 17 4 12"/></svg>';
    const PDF_SVG_DOWNLOAD = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>';
    const PDF_SVG_ARCHIVE = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>';

    function getPdfStatusMeta(item) {
      if (item.status === 'converting') return { text: _t('Processing...'), cls: 'text-[11px] font-semibold text-amber-500 flex items-center gap-1', title: '' };
      if (item.status === 'done') return { text: _t('Ready'), cls: 'text-[11px] font-semibold text-emerald-500 flex items-center gap-1', title: '' };
      if (item.status === 'error') return { text: _t('Failed'), cls: 'text-[11px] font-semibold text-rose-500 flex items-center gap-1', title: item.errorMsg || _t('Failed') };
      return { text: _t('Queued'), cls: 'text-[11px] font-medium text-slate-400', title: '' };
    }

    function updateQueueStatus(item) {
      const el = document.getElementById('pdf-q-status-' + item.id);
      if (!el) return;
      const m = getPdfStatusMeta(item);
      el.className = m.cls;
      el.textContent = m.text;
      if (m.title) el.setAttribute('title', m.title);
      else el.removeAttribute('title');
    }

    function renderQueue() {
      if (!fileQueueSection) return;

      if (queuedFiles.length === 0) {
        fileQueueSection.classList.add('hidden');
        if (actionBtn) actionBtn.disabled = true;
        return;
      }

      fileQueueSection.classList.remove('hidden');
      if (fileQueueCount) {
        fileQueueCount.textContent = queuedFiles.length === 1 ? _t('1 file ready') : _t('{count} files ready', { count: queuedFiles.length });
      }

      if (fileQueueList) {
        fileQueueList.innerHTML = queuedFiles.map((item) => {
          const m = getPdfStatusMeta(item);
          return `
            <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs">
              <div class="flex items-center gap-3 min-w-0 pr-2">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
                  ${PDF_SVG_FILE}
                </div>
                <div class="min-w-0">
                  <p class="font-bold text-slate-800 dark:text-slate-200 truncate">${escapeXml(item.name)}</p>
                  <p class="text-[11px] text-slate-400">${formatBytes(item.size)}</p>
                </div>
              </div>
              <div class="flex items-center gap-3 flex-shrink-0">
                <span id="pdf-q-status-${item.id}" class="${m.cls}"${m.title ? ` title="${escapeXml(m.title)}"` : ''}>${m.text}</span>
                <button type="button" class="remove-file-btn p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors" data-id="${item.id}" title="Remove file">
                  ${PDF_SVG_TRASH}
                </button>
              </div>
            </div>
          `;
        }).join('');

        fileQueueList.querySelectorAll('.remove-file-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.getAttribute('data-id');
            queuedFiles = queuedFiles.filter(item => item.id !== id);
            renderQueue();
          });
        });
      }
    }

    function reservePdfResultPanelSync(total) {
      if (!resultSection) return;
      resultSection.classList.remove('hidden');
      const resFilename = document.getElementById('result-filename');
      const resSize = document.getElementById('result-size');
      const dlBtn = document.getElementById('download-btn');
      const dlZipBtn = document.getElementById('download-zip-btn');
      const convList = document.getElementById('converted-files-list');

      if (resFilename) resFilename.textContent = total > 1 ? _t('Processing {count} files...', { count: total }) : _t('Processing document...');
      if (resSize) resSize.textContent = _t('Running locally in your browser...');

      if (total > 1) {
        if (dlBtn) dlBtn.classList.add('hidden');
        if (dlZipBtn) {
          dlZipBtn.classList.remove('hidden');
          dlZipBtn.disabled = true;
          dlZipBtn.style.minWidth = '196px';
          dlZipBtn.style.minHeight = '38px';
          dlZipBtn.innerHTML = `${PDF_SVG_ARCHIVE}<span>${_t('Download All as ZIP ({count})', { count: total })}</span>`;
        }
        if (convList) {
          const capPx = Math.min(total, 4) >= 4 ? 260 : total * 60;
          convList.style.minHeight = `${capPx}px`;
          convList.style.maxHeight = '260px';
          convList.style.overflowY = total > 4 ? 'auto' : 'visible';
          convList.innerHTML = '';
        }
      } else {
        if (dlZipBtn) dlZipBtn.classList.add('hidden');
        if (dlBtn) {
          dlBtn.classList.remove('hidden');
          dlBtn.disabled = true;
          dlBtn.className = 'w-full sm:w-auto px-4 py-2 sm:px-4.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer';
        }
        if (convList) {
          convList.style.minHeight = '';
          convList.innerHTML = '';
        }
      }
    }

    // Action Button Click: Convert
    if (actionBtn) {
      actionBtn.addEventListener('click', async () => {
        if (isProcessing || queuedFiles.length === 0) return;
        isProcessing = true;
        actionBtn.disabled = true;

        const total = queuedFiles.length;
        // Reserve progress + result containers synchronously inside click event (hadRecentInput = true -> 0 CLS)
        if (progressWrap) progressWrap.classList.remove('hidden');
        if (progressBar) progressBar.style.width = '5%';
        if (progressText) progressText.textContent = _t('Loading client engines...');
        reservePdfResultPanelSync(total);
        await new Promise(r => setTimeout(r, 0));

        try {
          const PDFLib = await ensurePdfLib();
          const pdfjsLib = await ensurePdfJs();

          for (let i = 0; i < total; i++) {
            const item = queuedFiles[i];
            item.status = 'converting';
            updateQueueStatus(item);

            const percent = Math.round(((i + 0.1) / total) * 100);
            if (progressBar) progressBar.style.width = `${percent}%`;
            if (progressText) progressText.textContent = _t('Converting {current} of {total}: {name}...', { current: i + 1, total, name: item.name });

            try {
              const res = await executeToolOperation(toolId, item, queuedFiles, activeFormat, PDFLib, pdfjsLib);
              item.status = 'done';
              item.result = res;
            } catch (err) {
              console.error('File conversion error for', item.name, err);
              item.status = 'error';
              item.errorMsg = err.message || _t('Conversion failed.');
            }

            updateQueueStatus(item);
          }

          if (progressBar) progressBar.style.width = '100%';
          if (progressText) progressText.textContent = _t('Completed!');
          renderResults();
        } catch (globalErr) {
          console.error('Processing error:', globalErr);
          alert(_t('Error during conversion: {message}', { message: globalErr.message }));
          if (progressWrap) progressWrap.classList.add('hidden');
        } finally {
          isProcessing = false;
          actionBtn.disabled = false;
        }
      });
    }

    function renderResults() {
      if (!resultSection) return;
      const successful = queuedFiles.filter(f => f.status === 'done' && f.result && f.result.blob);
      if (successful.length === 0) return;

      resultSection.classList.remove('hidden');

      const isMultiple = successful.length > 1;
      const totalBytes = successful.reduce((acc, it) => acc + (it.result.blob ? it.result.blob.size : 0), 0);

      const resFilename = document.getElementById('result-filename');
      const resSize = document.getElementById('result-size');
      const dlBtn = document.getElementById('download-btn');
      const dlZipBtn = document.getElementById('download-zip-btn');
      const convList = document.getElementById('converted-files-list');

      if (isMultiple) {
        if (resFilename) resFilename.textContent = _t('Batch Conversion Complete');
        if (resSize) {
          resSize.innerHTML = `<span class="text-emerald-400 font-semibold">${_t('{count} files ready', { count: successful.length })}</span> <span class="mx-1.5 text-slate-500">&bull;</span> <span class="font-mono text-slate-300">${formatBytes(totalBytes)}</span>`;
        }
        if (dlBtn) dlBtn.classList.add('hidden');
        if (dlZipBtn) {
          dlZipBtn.classList.remove('hidden');
          dlZipBtn.disabled = false;
          dlZipBtn.className = 'w-full sm:w-auto px-4.5 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap';
          dlZipBtn.innerHTML = `${PDF_SVG_ARCHIVE}<span>${_t('Download All as ZIP ({count})', { count: successful.length })}</span>`;
          dlZipBtn.onclick = async () => {
            try {
              dlZipBtn.disabled = true;
              dlZipBtn.innerHTML = `${PDF_SVG_ARCHIVE}<span>${_t('Packaging ZIP ({count})...', { count: successful.length })}</span>`;

              const jszip = await ensureJSZip();
              const zip = new jszip();
              for (const item of successful) {
                const isPreCompressed = /\.(jpg|jpeg|png|webp|avif|gif)$/i.test(item.result.filename);
                zip.file(item.result.filename, item.result.blob, {
                  compression: isPreCompressed ? 'STORE' : 'DEFLATE',
                  compressionOptions: isPreCompressed ? undefined : { level: 1 }
                });
              }
              const zipBlob = await zip.generateAsync({ type: 'blob' });
              downloadBlob(zipBlob, `MultiTools_${toolId}_${Date.now()}.zip`);
              if (window.showToast) window.showToast(_t('Downloaded all {count} files as ZIP!', { count: successful.length }), 'success');

              dlZipBtn.innerHTML = `${PDF_SVG_ARCHIVE}<span>${_t('Download All as ZIP ({count})', { count: successful.length })}</span>`;
              dlZipBtn.disabled = false;
            } catch (zipErr) {
              console.error('ZIP package error:', zipErr);
              alert(_t('Failed to package ZIP archive: {message}', { message: zipErr.message }));
              dlZipBtn.disabled = false;
            }
          };
        }

        if (convList) {
          convList.innerHTML = successful.map((item, idx) => `
            <div class="flex items-center justify-between gap-3 p-3 sm:p-3.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 text-xs transition-colors">
              <div class="flex items-center gap-2.5 min-w-0 pr-2">
                <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  ${PDF_SVG_CHECK}
                </div>
                <div class="min-w-0">
                  <p class="text-xs sm:text-sm font-semibold text-slate-100 truncate">${escapeXml(item.result.filename)}</p>
                  <p class="text-[11px] text-slate-400 font-mono mt-0.5">${formatBytes(item.result.blob.size)}</p>
                </div>
              </div>
              <button type="button" class="download-row-btn px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-sm flex items-center gap-1.5 transition-colors flex-shrink-0 cursor-pointer" data-idx="${idx}">
                ${PDF_SVG_DOWNLOAD}
                <span>${_t('Download')}</span>
              </button>
            </div>
          `).join('');

          convList.querySelectorAll('.download-row-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              const idx = parseInt(btn.getAttribute('data-idx'), 10);
              const target = successful[idx];
              if (target && target.result) {
                downloadBlob(target.result.blob, target.result.filename);
              }
            });
          });
        }
      } else {
        const single = successful[0];
        if (resFilename) resFilename.textContent = single.result.filename;
        if (resSize) resSize.textContent = _t('{size} • Ready to download', { size: formatBytes(single.result.blob.size) });
        if (dlBtn) {
          dlBtn.classList.remove('hidden');
          dlBtn.disabled = false;
          dlBtn.className = 'w-full sm:w-auto px-4 py-2 sm:px-4.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer';
          dlBtn.onclick = () => downloadBlob(single.result.blob, single.result.filename);
        }
        if (dlZipBtn) dlZipBtn.classList.add('hidden');
        if (convList) convList.innerHTML = '';
      }
    }
  }

  // Auto-initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEngine);
  } else {
    initEngine();
  }
})();
