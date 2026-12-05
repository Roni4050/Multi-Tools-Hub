/**
 * MultiTools Hub - Universal Image Conversion Engine (Optimized: Web Workers + Zero-CLS + Lazy Thumbnails)
 * 100% client-side, zero server upload image conversion engine
 * Supports: PNG, JPG/JPEG, WebP, AVIF, GIF, BMP, TIFF, SVG, HEIC, ICO
 * Supports Single file and Bulk file processing with individual downloads & off-thread ZIP export
 */
(function UniversalImageConverter() {
  'use strict';
  const _t = (k, v) => (typeof window.MTH_T === 'function' ? window.MTH_T(k, v, k) : k.replace(/\{([a-zA-Z0-9_]+)\}/g, (m, p) => (v && p in v ? v[p] : m)));

  const FORMAT_CONFIG = {
    png: { name: 'PNG', mime: 'image/png', ext: 'png', lossy: false, hasAlpha: true },
    jpg: { name: 'JPG', mime: 'image/jpeg', ext: 'jpg', lossy: true, hasAlpha: false },
    jpeg: { name: 'JPEG', mime: 'image/jpeg', ext: 'jpg', lossy: true, hasAlpha: false },
    webp: { name: 'WebP', mime: 'image/webp', ext: 'webp', lossy: true, hasAlpha: true },
    avif: { name: 'AVIF', mime: 'image/avif', ext: 'avif', lossy: true, hasAlpha: true },
    gif: { name: 'GIF', mime: 'image/gif', ext: 'gif', lossy: false, hasAlpha: true },
    bmp: { name: 'BMP', mime: 'image/bmp', ext: 'bmp', lossy: false, hasAlpha: false },
    tiff: { name: 'TIFF', mime: 'image/tiff', ext: 'tiff', lossy: false, hasAlpha: true },
    tif: { name: 'TIFF', mime: 'image/tiff', ext: 'tiff', lossy: false, hasAlpha: true },
    ico: { name: 'ICO', mime: 'image/x-icon', ext: 'ico', lossy: false, hasAlpha: true },
    svg: { name: 'SVG', mime: 'image/svg+xml', ext: 'svg', lossy: false, hasAlpha: true },
    heic: { name: 'HEIC', mime: 'image/heic', ext: 'heic', lossy: true, hasAlpha: false },
    heif: { name: 'HEIF', mime: 'image/heif', ext: 'heif', lossy: true, hasAlpha: false }
  };

  const SVG_DOWNLOAD_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>';
  const SVG_ARCHIVE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 flex-shrink-0" aria-hidden="true"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>';
  const SVG_CLOSE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  function resolveAssetUrl(relPath) {
    try {
      return new URL(relPath, window.location.href).href;
    } catch (e) {
      return relPath;
    }
  }

  function ensureJSZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    const sources = [
      '/assets/js/vendor/jszip.min.js',
      '../assets/js/vendor/jszip.min.js',
      'assets/js/vendor/jszip.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'
    ];
    return new Promise((resolve, reject) => {
      let idx = 0;
      function next() {
        if (window.JSZip) return resolve(window.JSZip);
        if (idx >= sources.length) return reject(new Error('Failed to load JSZip engine.'));
        const script = document.createElement('script');
        script.src = sources[idx++];
        script.onload = () => { if (window.JSZip) resolve(window.JSZip); else next(); };
        script.onerror = () => { script.remove(); next(); };
        document.head.appendChild(script);
      }
      next();
    });
  }

  // ── Pure JavaScript Real Encoders (shared between main-thread fallback & Web Worker) ──

  function encodeBMP(imageData) {
    const width = imageData.width;
    const height = imageData.height;
    const data = imageData.data;
    const extraBytes = (4 - (width * 3) % 4) % 4;
    const imageSize = (width * 3 + extraBytes) * height;
    const fileSize = 54 + imageSize;
    const buffer = new ArrayBuffer(fileSize);
    const view = new DataView(buffer);

    view.setUint16(0, 0x424D, false);
    view.setUint32(2, fileSize, true);
    view.setUint16(6, 0, true);
    view.setUint16(8, 0, true);
    view.setUint32(10, 54, true);

    view.setUint32(14, 40, true);
    view.setInt32(18, width, true);
    view.setInt32(22, height, true);
    view.setUint16(26, 1, true);
    view.setUint16(28, 24, true);
    view.setUint32(30, 0, true);
    view.setUint32(34, imageSize, true);
    view.setInt32(38, 2835, true);
    view.setInt32(42, 2835, true);
    view.setUint32(46, 0, true);
    view.setUint32(50, 0, true);

    let offset = 54;
    for (let y = height - 1; y >= 0; y--) {
      for (let x = 0; x < width; x++) {
        const p = (y * width + x) * 4;
        view.setUint8(offset++, data[p + 2]);
        view.setUint8(offset++, data[p + 1]);
        view.setUint8(offset++, data[p]);
      }
      for (let pad = 0; pad < extraBytes; pad++) {
        view.setUint8(offset++, 0);
      }
    }

    return new Blob([buffer], { type: 'image/bmp' });
  }

  function buildIcoBlobFromPngBytes(pngBytes, size) {
    const buffer = new ArrayBuffer(6 + 16 + pngBytes.length);
    const view = new DataView(buffer);
    view.setUint16(0, 0, true);
    view.setUint16(2, 1, true);
    view.setUint16(4, 1, true);
    view.setUint8(6, size >= 256 ? 0 : size);
    view.setUint8(7, size >= 256 ? 0 : size);
    view.setUint8(8, 0);
    view.setUint8(9, 0);
    view.setUint16(10, 1, true);
    view.setUint16(12, 32, true);
    view.setUint32(14, pngBytes.length, true);
    view.setUint32(18, 22, true);
    const u8 = new Uint8Array(buffer);
    u8.set(pngBytes, 22);
    return new Blob([buffer], { type: 'image/x-icon' });
  }

  async function encodeICO(sourceCanvas, size = 32) {
    const icoCanvas = document.createElement('canvas');
    icoCanvas.width = size;
    icoCanvas.height = size;
    const ctx = icoCanvas.getContext('2d');
    ctx.drawImage(sourceCanvas, 0, 0, size, size);
    const pngBlob = await new Promise(r => icoCanvas.toBlob(r, 'image/png'));
    const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
    return buildIcoBlobFromPngBytes(pngBytes, size);
  }

  function encodeTIFF(imageData) {
    const w = imageData.width;
    const h = imageData.height;
    const data = imageData.data;
    const numPixels = w * h;
    const stripBytes = numPixels * 3;
    const numEntries = 11;
    const ifdOffset = 8;
    const ifdSize = 2 + numEntries * 12 + 4;
    const valOffset = ifdOffset + ifdSize;
    const stripOffset = valOffset + 24;
    const totalSize = stripOffset + stripBytes;

    const buffer = new ArrayBuffer(totalSize);
    const view = new DataView(buffer);
    view.setUint16(0, 0x4949, false);
    view.setUint16(2, 42, true);
    view.setUint32(4, ifdOffset, true);

    let p = ifdOffset;
    view.setUint16(p, numEntries, true); p += 2;
    function writeTag(tag, type, count, val) {
      view.setUint16(p, tag, true);
      view.setUint16(p + 2, type, true);
      view.setUint32(p + 4, count, true);
      view.setUint32(p + 8, val, true);
      p += 12;
    }

    writeTag(256, 4, 1, w);
    writeTag(257, 4, 1, h);
    writeTag(258, 3, 3, valOffset);
    writeTag(259, 3, 1, 1);
    writeTag(262, 3, 1, 2);
    writeTag(273, 4, 1, stripOffset);
    writeTag(277, 3, 1, 3);
    writeTag(278, 4, 1, h);
    writeTag(279, 4, 1, stripBytes);
    writeTag(282, 5, 1, valOffset + 8);
    writeTag(283, 5, 1, valOffset + 16);
    view.setUint32(p, 0, true);

    view.setUint16(valOffset, 8, true);
    view.setUint16(valOffset + 2, 8, true);
    view.setUint16(valOffset + 4, 8, true);
    view.setUint32(valOffset + 8, 72, true);
    view.setUint32(valOffset + 12, 1, true);
    view.setUint32(valOffset + 16, 72, true);
    view.setUint32(valOffset + 20, 1, true);

    let dataP = stripOffset;
    for (let i = 0; i < numPixels; i++) {
      const src = i * 4;
      view.setUint8(dataP++, data[src]);
      view.setUint8(dataP++, data[src + 1]);
      view.setUint8(dataP++, data[src + 2]);
    }
    return new Blob([buffer], { type: 'image/tiff' });
  }

  function encodeGIF(imageData) {
    const w = imageData.width;
    const h = imageData.height;
    const rgba = imageData.data;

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

    const out = [0x47, 0x49, 0x46, 0x38, 0x39, 0x61];
    out.push(w & 0xff, (w >> 8) & 0xff, h & 0xff, (h >> 8) & 0xff, 0xf7, 0x00, 0x00);
    for (let i = 0; i < palette.length; i++) out.push(palette[i]);
    out.push(0x2c, 0x00, 0x00, 0x00, 0x00, w & 0xff, (w >> 8) & 0xff, h & 0xff, (h >> 8) & 0xff, 0x00, 8);

    const CLEAR = 256;
    const EOI = 257;
    const dict = new Map();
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
    out.push(0x00, 0x3b);
    return new Blob([new Uint8Array(out)], { type: 'image/gif' });
  }

  // ── Dedicated OffscreenCanvas Image Conversion Web Worker ──────────────────

  let conversionWorker = null;
  let workerMsgId = 0;
  const workerPending = new Map();

  function getConversionWorker() {
    if (conversionWorker) return conversionWorker;
    if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap === 'undefined') {
      return null;
    }
    try {
      const workerCode = `
        ${encodeBMP.toString()}
        ${buildIcoBlobFromPngBytes.toString()}
        ${encodeTIFF.toString()}
        ${encodeGIF.toString()}

        self.onmessage = async (e) => {
          const { id, file, targetFmt, quality, bgColor, hasAlpha } = e.data;
          try {
            const bitmap = await createImageBitmap(file);
            const origW = bitmap.width;
            const origH = bitmap.height;
            const needsReadback = targetFmt === 'bmp' || targetFmt === 'tiff' || targetFmt === 'tif' || targetFmt === 'gif';
            const canvas = new OffscreenCanvas(origW, origH);
            const ctx = canvas.getContext('2d', needsReadback ? { willReadFrequently: true } : undefined);

            if (!hasAlpha || targetFmt === 'jpg' || targetFmt === 'jpeg' || targetFmt === 'bmp') {
              ctx.fillStyle = bgColor;
              ctx.fillRect(0, 0, origW, origH);
            } else {
              ctx.clearRect(0, 0, origW, origH);
            }

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(bitmap, 0, 0, origW, origH);

            // Generate compact 80x80 preview thumbnail off-thread so result cards never decode multi-MP output PNGs
            const thumbCanvas = new OffscreenCanvas(80, 80);
            const tCtx = thumbCanvas.getContext('2d');
            if (!hasAlpha || targetFmt === 'jpg' || targetFmt === 'jpeg' || targetFmt === 'bmp') {
              tCtx.fillStyle = bgColor;
              tCtx.fillRect(0, 0, 80, 80);
            }
            const scale = Math.max(80 / origW, 80 / origH);
            const drawW = origW * scale;
            const drawH = origH * scale;
            tCtx.drawImage(bitmap, (80 - drawW) / 2, (80 - drawH) / 2, drawW, drawH);
            bitmap.close();

            let outputBlob;
            if (targetFmt === 'bmp') {
              outputBlob = encodeBMP(ctx.getImageData(0, 0, origW, origH));
            } else if (targetFmt === 'ico') {
              const sz = Math.min(256, Math.max(16, origW));
              const icoCanvas = new OffscreenCanvas(sz, sz);
              icoCanvas.getContext('2d').drawImage(canvas, 0, 0, sz, sz);
              const pngBlob = await icoCanvas.convertToBlob({ type: 'image/png' });
              outputBlob = buildIcoBlobFromPngBytes(new Uint8Array(await pngBlob.arrayBuffer()), sz);
            } else if (targetFmt === 'tiff' || targetFmt === 'tif') {
              outputBlob = encodeTIFF(ctx.getImageData(0, 0, origW, origH));
            } else if (targetFmt === 'gif') {
              outputBlob = encodeGIF(ctx.getImageData(0, 0, origW, origH));
            } else if (targetFmt === 'avif') {
              outputBlob = await canvas.convertToBlob({ type: 'image/avif', quality });
              if (!outputBlob || outputBlob.type !== 'image/avif') {
                throw new Error('Your browser does not natively support client-side AVIF encoding. Please convert to WebP or PNG, or use Chrome/Firefox.');
              }
            } else if (targetFmt === 'jpg' || targetFmt === 'jpeg') {
              outputBlob = await canvas.convertToBlob({ type: 'image/jpeg', quality });
            } else if (targetFmt === 'webp') {
              outputBlob = await canvas.convertToBlob({ type: 'image/webp', quality });
            } else {
              outputBlob = await canvas.convertToBlob({ type: 'image/png' });
            }

            let thumbBlob = null;
            try {
              thumbBlob = await thumbCanvas.convertToBlob({ type: 'image/webp', quality: 0.8 });
            } catch (err) {
              thumbBlob = await thumbCanvas.convertToBlob({ type: 'image/jpeg', quality: 0.8 });
            }

            self.postMessage({ id, ok: true, outputBlob, thumbBlob, width: origW, height: origH });
          } catch (err) {
            self.postMessage({ id, ok: false, error: err && err.message ? err.message : String(err) });
          }
        };
      `;
      const workerBlobUrl = URL.createObjectURL(new Blob([workerCode], { type: 'application/javascript' }));
      const w = new Worker(workerBlobUrl);
      URL.revokeObjectURL(workerBlobUrl);
      w.onmessage = (ev) => {
        const msg = ev.data;
        const entry = workerPending.get(msg.id);
        if (!entry) return;
        workerPending.delete(msg.id);
        if (msg.ok) entry.resolve(msg);
        else entry.reject(new Error(msg.error));
      };
      w.onerror = () => {
        // Disable worker on fatal runtime error and reject pending tasks so fallback takes over
        workerPending.forEach((p) => p.reject(new Error('WORKER_FALLBACK')));
        workerPending.clear();
        conversionWorker = null;
      };
      conversionWorker = w;
      return conversionWorker;
    } catch (e) {
      return null;
    }
  }

  function convertViaWorker(worker, file, targetFmt, quality, bgColor, hasAlpha) {
    return new Promise((resolve, reject) => {
      const id = ++workerMsgId;
      workerPending.set(id, { resolve, reject });
      worker.postMessage({ id, file, targetFmt, quality, bgColor, hasAlpha });
    });
  }

  // ── Dedicated ZIP Web Worker ──────────────────────────────────────────────

  async function buildZipInWorker(items, targetFmt) {
    const jszipUrl = resolveAssetUrl('../assets/js/vendor/jszip.min.js');
    const compressMethod = ['bmp', 'tiff', 'tif', 'svg', 'ico'].includes(targetFmt) ? 'DEFLATE' : 'STORE';

    if (typeof Worker !== 'undefined' && window.location.protocol !== 'file:') {
      try {
        const zipWorkerSrc = `
          self.onmessage = async (e) => {
            const { jszipUrl, files, compressMethod } = e.data;
            try {
              importScripts(jszipUrl);
              const zip = new self.JSZip();
              for (let i = 0; i < files.length; i++) {
                zip.file(files[i].filename, files[i].blob, {
                  compression: compressMethod,
                  compressionOptions: compressMethod === 'DEFLATE' ? { level: 1 } : undefined
                });
              }
              const zipBlob = await zip.generateAsync({ type: 'blob' });
              self.postMessage({ ok: true, zipBlob });
            } catch (err) {
              self.postMessage({ ok: false, error: err && err.message ? err.message : String(err) });
            }
          };
        `;
        const wUrl = URL.createObjectURL(new Blob([zipWorkerSrc], { type: 'application/javascript' }));
        const zipWorker = new Worker(wUrl);
        URL.revokeObjectURL(wUrl);
        const resultBlob = await new Promise((resolve, reject) => {
          zipWorker.onmessage = (ev) => {
            zipWorker.terminate();
            if (ev.data && ev.data.ok) resolve(ev.data.zipBlob);
            else reject(new Error((ev.data && ev.data.error) || 'ZIP worker error'));
          };
          zipWorker.onerror = (err) => {
            zipWorker.terminate();
            reject(err);
          };
          zipWorker.postMessage({
            jszipUrl,
            compressMethod,
            files: items.map(it => ({ filename: it.result.filename, blob: it.result.blob }))
          });
        });
        return resultBlob;
      } catch (workerErr) {
        console.warn('ZIP worker unavailable, falling back to main thread:', workerErr);
      }
    }

    // Main-thread fallback with STORE optimization for pre-compressed formats
    const JSZipCtor = await ensureJSZip();
    const zip = new JSZipCtor();
    items.forEach(item => {
      zip.file(item.result.filename, item.result.blob, {
        compression: compressMethod,
        compressionOptions: compressMethod === 'DEFLATE' ? { level: 1 } : undefined
      });
    });
    return zip.generateAsync({ type: 'blob' });
  }

  // ── Main-Thread Image Decoding & Conversion Fallback ──────────────────────

  async function loadImage(file) {
    const ext = file.name.split('.').pop().toLowerCase();

    if ((ext === 'heic' || ext === 'heif') && window.heic2any) {
      try {
        const convertedBlob = await window.heic2any({ blob: file, toType: 'image/png' });
        const actualBlob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
        return await loadImageFromBlob(actualBlob);
      } catch (e) {
        console.warn('heic2any failed, falling back:', e);
      }
    }

    if (ext === 'svg' || file.type === 'image/svg+xml') {
      const text = await file.text();
      const blob = new Blob([text], { type: 'image/svg+xml;charset=utf-8' });
      return await loadImageFromBlob(blob);
    }

    return await loadImageFromBlob(file).catch(err => {
      if (ext === 'heic' || ext === 'heif') {
        throw new Error('Your browser does not natively decode HEIC/HEIF images (native HEIC decoding is currently supported in Safari/macOS/iOS). Please use Safari or convert from JPG/PNG.');
      }
      throw err;
    });
  }

  function loadImageFromBlob(blob) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        resolve({ img, width: img.naturalWidth || img.width || 600, height: img.naturalHeight || img.height || 400 });
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to decode image file. Format may be unsupported or corrupted.'));
      };
      img.src = url;
    });
  }

  async function convertOnMainThread(file, options) {
    const { targetFormat, quality = 0.92, bgColor = '#ffffff' } = options;
    const targetFmt = targetFormat.toLowerCase();
    const config = FORMAT_CONFIG[targetFmt] || FORMAT_CONFIG.png;

    const { img, width: origW, height: origH } = await loadImage(file);
    const needsReadback = targetFmt === 'bmp' || targetFmt === 'tiff' || targetFmt === 'tif' || targetFmt === 'gif';
    const canvas = document.createElement('canvas');
    canvas.width = origW;
    canvas.height = origH;
    const ctx = canvas.getContext('2d', needsReadback ? { willReadFrequently: true } : undefined);

    if (!config.hasAlpha || targetFmt === 'jpg' || targetFmt === 'jpeg' || targetFmt === 'bmp') {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, origW, origH);
    } else {
      ctx.clearRect(0, 0, origW, origH);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, origW, origH);

    // Compact 80x80 cover thumbnail for UI preview
    const thumbCanvas = document.createElement('canvas');
    thumbCanvas.width = 80;
    thumbCanvas.height = 80;
    const tCtx = thumbCanvas.getContext('2d');
    const scale = Math.max(80 / origW, 80 / origH);
    const drawW = origW * scale;
    const drawH = origH * scale;
    tCtx.drawImage(img, (80 - drawW) / 2, (80 - drawH) / 2, drawW, drawH);

    let outputBlob;
    switch (targetFmt) {
      case 'bmp':
        outputBlob = encodeBMP(ctx.getImageData(0, 0, origW, origH));
        break;
      case 'ico':
        outputBlob = await encodeICO(canvas, Math.min(256, Math.max(16, origW)));
        break;
      case 'tiff':
      case 'tif':
        outputBlob = encodeTIFF(ctx.getImageData(0, 0, origW, origH));
        break;
      case 'gif':
        outputBlob = encodeGIF(ctx.getImageData(0, 0, origW, origH));
        break;
      case 'avif':
        outputBlob = await new Promise(res => canvas.toBlob(res, 'image/avif', quality));
        if (!outputBlob || outputBlob.type !== 'image/avif') {
          throw new Error('Your browser does not natively support client-side AVIF encoding. Please convert to WebP or PNG, or use Chrome/Firefox.');
        }
        break;
      case 'jpg':
      case 'jpeg':
        outputBlob = await new Promise(res => canvas.toBlob(res, 'image/jpeg', quality));
        break;
      case 'webp':
        outputBlob = await new Promise(res => canvas.toBlob(res, 'image/webp', quality));
        break;
      case 'png':
      default:
        outputBlob = await new Promise(res => canvas.toBlob(res, 'image/png'));
        break;
    }

    const thumbBlob = await new Promise(res => thumbCanvas.toBlob(res, 'image/jpeg', 0.8));
    return { outputBlob, thumbBlob, width: origW, height: origH };
  }

  async function convertFile(file, options) {
    const { targetFormat, quality = 0.92, bgColor = '#ffffff' } = options;
    const targetFmt = targetFormat.toLowerCase();
    const config = FORMAT_CONFIG[targetFmt] || FORMAT_CONFIG.png;
    const ext = file.name.split('.').pop().toLowerCase();
    const isSvgOrHeic = ext === 'svg' || file.type === 'image/svg+xml' || ext === 'heic' || ext === 'heif';

    let converted;
    const worker = !isSvgOrHeic ? getConversionWorker() : null;
    if (worker) {
      try {
        converted = await convertViaWorker(worker, file, targetFmt, quality, bgColor, config.hasAlpha);
      } catch (workerErr) {
        converted = await convertOnMainThread(file, options);
      }
    } else {
      converted = await convertOnMainThread(file, options);
    }

    const baseFilename = file.name.replace(/\.[^/.]+$/, '');
    const outFilename = `${baseFilename}.${config.ext}`;
    const dataUrl = URL.createObjectURL(converted.outputBlob);
    const thumbUrl = converted.thumbBlob ? URL.createObjectURL(converted.thumbBlob) : dataUrl;

    return {
      blob: converted.outputBlob,
      filename: outFilename,
      origSize: file.size,
      newSize: converted.outputBlob.size,
      width: converted.width,
      height: converted.height,
      dataUrl,
      thumbUrl
    };
  }

  // ── Universal UI Controller ───────────────────────────────────────────────
  function initEngine() {
    const mainEl = document.querySelector('main[data-source-format]');
    const sourceFmt = (mainEl ? mainEl.getAttribute('data-source-format') : 'png') || 'png';
    const targetFmt = (mainEl ? mainEl.getAttribute('data-target-format') : 'webp') || 'webp';

    const dropZone = document.getElementById('drop-zone') || document.getElementById('converter-dropzone');
    const fileInput = document.getElementById('file-input') || document.getElementById('converter-file-input');
    const sampleBtn = document.getElementById('sample-btn');
    const qualitySlider = document.getElementById('quality-slider');
    const qualityVal = document.getElementById('quality-val');
    const bgColorInput = document.getElementById('bg-color-input');

    const fileQueueSection = document.getElementById('file-queue-section');
    const fileQueueCount = document.getElementById('file-queue-count');
    const fileQueueList = document.getElementById('file-queue-list') || document.getElementById('conversion-file-list');
    const clearQueueBtn = document.getElementById('clear-queue-btn') || document.getElementById('clear-all-btn');

    const convertBtn = document.getElementById('convert-btn') || document.getElementById('convert-all-btn');
    const progressWrap = document.getElementById('progress-wrap') || document.getElementById('conversion-progress-wrap');
    const progressBar = document.getElementById('progress-bar') || document.getElementById('conversion-progress-bar');
    const progressText = document.getElementById('progress-text');

    const resultsSection = document.getElementById('results-section');
    const resultsSummary = document.getElementById('results-summary');
    const downloadZipBtn = document.getElementById('download-zip-btn');
    const convertedFilesList = document.getElementById('converted-files-list');

    let queuedFiles = [];
    let isConverting = false;

    function revokeItemUrls(item) {
      if (!item || !item.result) return;
      if (item.result.dataUrl) URL.revokeObjectURL(item.result.dataUrl);
      if (item.result.thumbUrl && item.result.thumbUrl !== item.result.dataUrl) {
        URL.revokeObjectURL(item.result.thumbUrl);
      }
      item.result = null;
    }

    window.addEventListener('pagehide', () => {
      queuedFiles.forEach(revokeItemUrls);
      if (conversionWorker) {
        conversionWorker.terminate();
        conversionWorker = null;
      }
    });

    if (qualitySlider && qualityVal) {
      qualitySlider.addEventListener('input', () => {
        qualityVal.textContent = `${qualitySlider.value}%`;
      });
    }

    if (dropZone && fileInput) {
      ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.add('border-amber-500', 'bg-amber-500/5');
        }, false);
      });

      ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.remove('border-amber-500', 'bg-amber-500/5');
        }, false);
      });

      dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = Array.from(dt.files || []);
        if (files.length) handleIncomingFiles(files);
      });

      dropZone.addEventListener('click', (e) => {
        if (e.target.closest('#sample-btn')) return;
        fileInput.click();
      });

      fileInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length) handleIncomingFiles(files);
      });
    }

    if (sampleBtn) {
      sampleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        generateSampleGraphic();
      });
    }

    function generateSampleGraphic() {
      const sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = 800;
      sampleCanvas.height = 500;
      const ctx = sampleCanvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 800, 500);
      grad.addColorStop(0, '#4f46e5');
      grad.addColorStop(0.5, '#6366f1');
      grad.addColorStop(1, '#06b6d4');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 800, 500);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.beginPath();
      ctx.arc(650, 120, 160, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(150, 380, 120, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText('MultiTools Hub', 60, 120);

      ctx.font = '22px sans-serif';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.fillText(`Sample ${sourceFmt.toUpperCase()} Graphic`, 60, 170);

      ctx.font = '14px monospace';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.fillText(`Dimensions: 800 x 500 px • 100% In-Browser Privacy`, 60, 230);
      ctx.fillText(`Ready to convert to: ${targetFmt.toUpperCase()}`, 60, 260);

      sampleCanvas.toBlob((blob) => {
        const sampleFile = new File([blob], `sample_${sourceFmt}_graphic.${sourceFmt}`, {
          type: FORMAT_CONFIG[sourceFmt] ? FORMAT_CONFIG[sourceFmt].mime : 'image/png'
        });
        handleIncomingFiles([sampleFile]);
      }, FORMAT_CONFIG[sourceFmt] ? FORMAT_CONFIG[sourceFmt].mime : 'image/png');
    }

    function handleIncomingFiles(files) {
      if (!files || !files.length) return;
      files.forEach(f => {
        queuedFiles.push({
          id: 'item_' + Math.random().toString(36).slice(2, 11),
          file: f,
          result: null,
          status: 'pending',
          errorMsg: null
        });
      });
      renderQueue();
      if (resultsSection) resultsSection.classList.add('hidden');
      if (progressWrap) progressWrap.classList.add('hidden');
    }

    function getStatusBadgeParts(item) {
      if (item.status === 'converting') {
        return { text: _t('Converting...'), cls: 'text-xs text-amber-500 font-medium', title: '' };
      }
      if (item.status === 'done') {
        return { text: _t('Done'), cls: 'text-xs text-emerald-500 font-semibold', title: '' };
      }
      if (item.status === 'error') {
        return { text: _t('Failed'), cls: 'text-xs text-rose-500', title: item.errorMsg || _t('Failed') };
      }
      return { text: _t('Ready'), cls: 'text-xs text-slate-400 font-mono', title: '' };
    }

    function updateQueueItemStatus(item) {
      const badgeEl = document.getElementById(`q-status-${item.id}`);
      if (!badgeEl) return;
      const parts = getStatusBadgeParts(item);
      badgeEl.className = parts.cls;
      badgeEl.textContent = parts.text;
      if (parts.title) badgeEl.setAttribute('title', parts.title);
      else badgeEl.removeAttribute('title');
    }

    function renderQueue() {
      if (fileQueueCount) fileQueueCount.textContent = queuedFiles.length;
      if (fileQueueSection) {
        fileQueueSection.classList.toggle('hidden', queuedFiles.length === 0);
      }
      if (convertBtn) {
        convertBtn.disabled = queuedFiles.length === 0 || isConverting;
      }

      if (!fileQueueList) return;

      fileQueueList.innerHTML = queuedFiles.map((item, idx) => {
        const f = item.file;
        const parts = getStatusBadgeParts(item);
        const safeName = escapeHtml(f.name);
        const extBadge = escapeHtml(f.name.split('.').pop().slice(0, 3));

        return `
          <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center flex-shrink-0 text-xs font-bold uppercase">${extBadge}</div>
              <div class="min-w-0">
                <p class="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px] sm:max-w-xs">${safeName}</p>
                <p class="text-[11px] text-slate-400">${formatBytes(f.size)}</p>
              </div>
            </div>
            <div class="flex items-center gap-2 flex-shrink-0">
              <span id="q-status-${item.id}" class="${parts.cls}"${parts.title ? ` title="${escapeHtml(parts.title)}"` : ''}>${parts.text}</span>
              <button type="button" onclick="window._removeQueueItem(${idx})" class="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors" aria-label="Remove ${safeName}">
                ${SVG_CLOSE_ICON}
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    window._removeQueueItem = function (idx) {
      if (queuedFiles[idx]) revokeItemUrls(queuedFiles[idx]);
      queuedFiles.splice(idx, 1);
      renderQueue();
    };

    if (clearQueueBtn) {
      clearQueueBtn.addEventListener('click', () => {
        queuedFiles.forEach(revokeItemUrls);
        queuedFiles = [];
        renderQueue();
        if (resultsSection) resultsSection.classList.add('hidden');
        if (progressWrap) progressWrap.classList.add('hidden');
      });
    }

    function buildResultRowElement(item) {
      const res = item.result;
      const safeFilename = escapeHtml(res.filename);
      const savings = res.origSize > 0 ? Math.round((1 - res.newSize / res.origSize) * 100) : 0;
      const savingsBadge = savings > 0
        ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-500 whitespace-nowrap">-${savings}%</span>`
        : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-500/10 text-slate-400 font-mono whitespace-nowrap">${formatBytes(res.newSize)}</span>`;

      const row = document.createElement('div');
      row.id = `res-row-${item.id}`;
      row.className = 'converted-result-row flex items-center justify-between gap-3 pt-3 first:pt-0';
      row.innerHTML = `
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <img src="${res.thumbUrl}" width="40" height="40" loading="lazy" decoding="async" alt="${safeFilename}" class="converted-thumb-img w-10 h-10 rounded-lg object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0">
          <div class="min-w-0 flex-1">
            <p class="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[180px] sm:max-w-xs">${safeFilename}</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5 whitespace-nowrap">
              <span>${formatBytes(res.origSize)} &rarr; ${formatBytes(res.newSize)}</span>
              ${savingsBadge}
            </p>
          </div>
        </div>
        <a href="${res.dataUrl}" download="${safeFilename}" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors flex-shrink-0 whitespace-nowrap">
          ${SVG_DOWNLOAD_ICON}
          <span>${_t('Download')}</span>
        </a>
      `;
      return row;
    }

    function buildPendingRowElement(item) {
      const row = document.createElement('div');
      row.id = `res-row-${item.id}`;
      row.className = 'converted-result-row flex items-center justify-between gap-3 pt-3 first:pt-0';
      row.innerHTML = `
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <div class="w-10 h-10 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex-shrink-0"></div>
          <div class="min-w-0 flex-1 space-y-1.5">
            <p class="text-xs font-bold text-slate-500 dark:text-slate-400 truncate max-w-[180px] sm:max-w-xs">${escapeHtml(item.file.name)}</p>
            <p class="text-[11px] text-slate-400 dark:text-slate-500">${_t('Queued for conversion...')}</p>
          </div>
        </div>
        <span class="px-3.5 py-1.5 rounded-xl bg-slate-200/60 dark:bg-slate-800 text-slate-400 text-xs font-semibold flex-shrink-0">${_t('Waiting')}</span>
      `;
      return row;
    }

    function buildErrorRowElement(item) {
      const row = document.createElement('div');
      row.id = `res-row-${item.id}`;
      row.className = 'converted-result-row flex items-center justify-between gap-3 pt-3 first:pt-0';
      row.innerHTML = `
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <div class="w-10 h-10 rounded-lg bg-rose-500/10 text-rose-500 border border-rose-500/20 flex items-center justify-center flex-shrink-0 text-xs font-bold">!</div>
          <div class="min-w-0 flex-1">
            <p class="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[180px] sm:max-w-xs">${escapeHtml(item.file.name)}</p>
            <p class="text-[11px] text-rose-500 truncate">${escapeHtml(item.errorMsg || _t('Conversion failed'))}</p>
          </div>
        </div>
        <span class="px-3.5 py-1.5 rounded-xl bg-rose-500/10 text-rose-500 text-xs font-semibold flex-shrink-0">${_t('Failed')}</span>
      `;
      return row;
    }

    function reserveResultsPanelSync(total) {
      if (!resultsSection) return;
      resultsSection.classList.remove('hidden');

      if (resultsSection.firstElementChild) {
        resultsSection.firstElementChild.classList.add('flex-wrap', 'gap-3');
      }

      if (resultsSummary) {
        resultsSummary.style.minHeight = '1.25rem';
        resultsSummary.textContent = _t('Converting 0 / {total} to {fmt}...', { total, fmt: targetFmt.toUpperCase() });
      }

      if (downloadZipBtn) {
        if (total > 1) {
          downloadZipBtn.classList.remove('hidden');
          downloadZipBtn.disabled = true;
          downloadZipBtn.classList.add('whitespace-nowrap');
          downloadZipBtn.style.minWidth = '184px';
          downloadZipBtn.style.minHeight = '36px';
          downloadZipBtn.innerHTML = `${SVG_ARCHIVE_ICON}<span>${_t('Download All as ZIP ({count})', { count: total })}</span>`;
        } else {
          downloadZipBtn.classList.add('hidden');
        }
      }

      if (convertedFilesList) {
        const visibleCount = Math.min(total, 4);
        const reservedPx = visibleCount >= 4 ? 260 : visibleCount * 60 + (visibleCount - 1) * 8;
        convertedFilesList.style.minHeight = `${reservedPx}px`;
        convertedFilesList.style.maxHeight = '260px';
        convertedFilesList.style.overflowY = total > 4 ? 'auto' : 'visible';

        const frag = document.createDocumentFragment();
        const initialPlaceholders = Math.min(total, 12);
        for (let i = 0; i < initialPlaceholders; i++) {
          frag.appendChild(buildPendingRowElement(queuedFiles[i]));
        }
        convertedFilesList.innerHTML = '';
        convertedFilesList.appendChild(frag);
      }
    }

    // Convert Action
    if (convertBtn) {
      convertBtn.addEventListener('click', async () => {
        if (!queuedFiles.length || isConverting) return;
        isConverting = true;
        convertBtn.disabled = true;

        const total = queuedFiles.length;

        // SYNCHRONOUSLY reserve progress + result slots inside the user click frame (hadRecentInput = true -> 0 CLS)
        if (progressWrap) progressWrap.classList.remove('hidden');
        if (progressBar) progressBar.style.width = '5%';
        if (progressText) {
          progressText.classList.add('truncate', 'block', 'max-w-full');
          progressText.textContent = _t('Converting 1 of {total}: {name}...', { total, name: queuedFiles[0].file.name });
        }
        reserveResultsPanelSync(total);

        const qualityValNum = qualitySlider ? parseInt(qualitySlider.value, 10) / 100 : 0.92;
        const currentBg = bgColorInput ? bgColorInput.value : '#ffffff';
        let completedCount = 0;

        for (let i = 0; i < total; i++) {
          const item = queuedFiles[i];
          revokeItemUrls(item);
          item.status = 'converting';
          updateQueueItemStatus(item);

          const pct = Math.round(((i + 0.3) / total) * 100);
          if (progressBar) progressBar.style.width = `${pct}%`;
          if (progressText) progressText.textContent = _t('Converting {current} of {total}: {name}...', { current: i + 1, total, name: item.file.name });

          try {
            const res = await convertFile(item.file, {
              targetFormat: targetFmt,
              quality: qualityValNum,
              bgColor: currentBg
            });
            item.result = res;
            item.status = 'done';
            completedCount++;

            if (convertedFilesList) {
              const existingRow = document.getElementById(`res-row-${item.id}`);
              const finalRow = buildResultRowElement(item);
              if (existingRow) existingRow.replaceWith(finalRow);
              else convertedFilesList.appendChild(finalRow);
            }
          } catch (err) {
            console.error('Conversion failed for item:', item.file.name, err);
            item.status = 'error';
            item.errorMsg = err.message;
            if (convertedFilesList) {
              const existingRow = document.getElementById(`res-row-${item.id}`);
              const errRow = buildErrorRowElement(item);
              if (existingRow) existingRow.replaceWith(errRow);
              else convertedFilesList.appendChild(errRow);
            }
          }
          updateQueueItemStatus(item);
          if (resultsSummary) {
            resultsSummary.textContent = _t('{done} / {total} converted to {fmt}...', { done: completedCount, total, fmt: targetFmt.toUpperCase() });
          }
        }

        if (progressBar) progressBar.style.width = '100%';
        if (progressText) progressText.textContent = _t('Conversion complete!');

        // Finalize without collapsing reserved containers (0 CLS, <16ms INP)
        isConverting = false;
        convertBtn.disabled = false;

        const successfulItems = queuedFiles.filter(item => item.status === 'done' && item.result);
        if (resultsSummary) {
          resultsSummary.textContent = _t('{done} of {total} converted to {fmt}', { done: successfulItems.length, total: queuedFiles.length, fmt: targetFmt.toUpperCase() });
        }

        if (successfulItems.length === 1) {
          const single = successfulItems[0];
          requestAnimationFrame(() => {
            downloadBlob(single.result.blob, single.result.filename);
            if (window.showToast) window.showToast(_t('Image converted & downloaded!'), 'success');
          });
        }

        if (downloadZipBtn) {
          if (successfulItems.length > 1) {
            downloadZipBtn.classList.remove('hidden');
            downloadZipBtn.disabled = false;
            downloadZipBtn.innerHTML = `${SVG_ARCHIVE_ICON}<span>${_t('Download All as ZIP ({count})', { count: successfulItems.length })}</span>`;
            downloadZipBtn.onclick = async () => {
              if (!successfulItems.length) return;
              downloadZipBtn.disabled = true;
              downloadZipBtn.innerHTML = `${SVG_ARCHIVE_ICON}<span>${_t('Preparing ZIP...')}</span>`;

              try {
                const zipBlob = await buildZipInWorker(successfulItems, targetFmt);
                downloadBlob(zipBlob, `Converted_${targetFmt.toUpperCase()}_Images.zip`);
                if (window.showToast) window.showToast(_t('Downloaded all converted files as ZIP!'), 'success');
              } catch (err) {
                console.error('ZIP error:', err);
                if (window.showToast) window.showToast(_t('Failed to create ZIP: {message}', { message: err.message }), 'error');
              } finally {
                downloadZipBtn.disabled = false;
                downloadZipBtn.innerHTML = `${SVG_ARCHIVE_ICON}<span>${_t('Download All as ZIP ({count})', { count: successfulItems.length })}</span>`;
              }
            };
          } else {
            downloadZipBtn.classList.add('hidden');
          }
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEngine);
  } else {
    initEngine();
  }
})();
