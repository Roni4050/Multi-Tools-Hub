/**
 * MultiTools Hub - Universal Image Conversion Engine
 * Production-ready, 100% client-side, zero server upload image conversion engine
 * Supports: PNG, JPG/JPEG, WebP, AVIF, GIF, BMP, TIFF, SVG, HEIC, ICO
 * Supports Single file and Bulk file processing with individual downloads & ZIP export
 */
(function UniversalImageConverter() {
  'use strict';

  // Format configurations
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

  function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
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
    setTimeout(() => URL.revokeObjectURL(url), 2500);
  }

  function ensureJSZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    const sources = [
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

  // ── Pure JavaScript Real Encoders ──────────────────────────────────────────

  // Encodes Canvas ImageData into 24-bit Windows BMP
  function encodeBMP(imageData) {
    const width = imageData.width;
    const height = imageData.height;
    const data = imageData.data;
    const extraBytes = (4 - (width * 3) % 4) % 4;
    const imageSize = (width * 3 + extraBytes) * height;
    const fileSize = 54 + imageSize;
    const buffer = new ArrayBuffer(fileSize);
    const view = new DataView(buffer);

    // Bitmap File Header (14 bytes)
    view.setUint16(0, 0x424D, false); // 'BM'
    view.setUint32(2, fileSize, true);
    view.setUint16(6, 0, true);
    view.setUint16(8, 0, true);
    view.setUint32(10, 54, true);

    // DIB Header - BITMAPINFOHEADER (40 bytes)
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
        view.setUint8(offset++, data[p + 2]); // Blue
        view.setUint8(offset++, data[p + 1]); // Green
        view.setUint8(offset++, data[p]);     // Red
      }
      for (let pad = 0; pad < extraBytes; pad++) {
        view.setUint8(offset++, 0);
      }
    }

    return new Blob([buffer], { type: 'image/bmp' });
  }

  // Encodes Canvas into multi-resolution or single-resolution Windows ICO
  async function encodeICO(sourceCanvas, size = 32) {
    const icoCanvas = document.createElement('canvas');
    icoCanvas.width = size;
    icoCanvas.height = size;
    const ctx = icoCanvas.getContext('2d');
    ctx.drawImage(sourceCanvas, 0, 0, size, size);

    const pngBlob = await new Promise(r => icoCanvas.toBlob(r, 'image/png'));
    const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());

    const buffer = new ArrayBuffer(6 + 16 + pngBytes.length);
    const view = new DataView(buffer);

    // ICONDIR header
    view.setUint16(0, 0, true); // reserved
    view.setUint16(2, 1, true); // type 1 = icon
    view.setUint16(4, 1, true); // 1 image

    // ICONDIRENTRY
    view.setUint8(6, size >= 256 ? 0 : size); // width
    view.setUint8(7, size >= 256 ? 0 : size); // height
    view.setUint8(8, 0); // color palette count
    view.setUint8(9, 0); // reserved
    view.setUint16(10, 1, true); // color planes
    view.setUint16(12, 32, true); // bits per pixel
    view.setUint32(14, pngBytes.length, true); // bytes in resource
    view.setUint32(18, 22, true); // offset of (ICONDIR + ICONDIRENTRY) = 22

    const u8 = new Uint8Array(buffer);
    u8.set(pngBytes, 22);

    return new Blob([buffer], { type: 'image/x-icon' });
  }

  // Encodes Canvas ImageData into uncompressed baseline TIFF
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
    const stripOffset = valOffset + 24; // extra storage for offsets
    const totalSize = stripOffset + stripBytes;

    const buffer = new ArrayBuffer(totalSize);
    const view = new DataView(buffer);

    // Little-endian header
    view.setUint16(0, 0x4949, false); // 'II'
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

    writeTag(256, 4, 1, w); // ImageWidth
    writeTag(257, 4, 1, h); // ImageLength
    writeTag(258, 3, 3, valOffset); // BitsPerSample -> [8,8,8]
    writeTag(259, 3, 1, 1); // Compression (1 = uncompressed)
    writeTag(262, 3, 1, 2); // PhotometricInterpretation (2 = RGB)
    writeTag(273, 4, 1, stripOffset); // StripOffsets
    writeTag(277, 3, 1, 3); // SamplesPerPixel
    writeTag(278, 4, 1, h); // RowsPerStrip
    writeTag(279, 4, 1, stripBytes); // StripByteCounts
    writeTag(282, 5, 1, valOffset + 8); // XResolution (72/1)
    writeTag(283, 5, 1, valOffset + 16); // YResolution (72/1)
    view.setUint32(p, 0, true); // next IFD = 0

    // Values section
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
      view.setUint8(dataP++, data[src]);     // R
      view.setUint8(dataP++, data[src + 1]); // G
      view.setUint8(dataP++, data[src + 2]); // B
    }

    return new Blob([buffer], { type: 'image/tiff' });
  }

  // Encodes ImageData into genuine GIF89a (256-color palette + LZW stream)
  async function encodeGIF(imageData) {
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

    const out = [0x47, 0x49, 0x46, 0x38, 0x39, 0x61]; // GIF89a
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

  // Decodes any image format into HTMLImageElement
  async function loadImage(file) {
    const ext = file.name.split('.').pop().toLowerCase();

    // HEIC decoding fallback via heic2any if available
    if ((ext === 'heic' || ext === 'heif') && window.heic2any) {
      try {
        const convertedBlob = await window.heic2any({ blob: file, toType: 'image/png' });
        const actualBlob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
        return await loadImageFromBlob(actualBlob);
      } catch (e) {
        console.warn('heic2any failed, falling back:', e);
      }
    }

    // SVG decoding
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

  // Core conversion worker
  async function convertFile(file, options) {
    const { targetFormat, quality = 0.92, bgColor = '#ffffff' } = options;
    const targetFmt = targetFormat.toLowerCase();
    const config = FORMAT_CONFIG[targetFmt] || FORMAT_CONFIG.png;

    const { img, width: origW, height: origH } = await loadImage(file);

    const canvas = document.createElement('canvas');
    canvas.width = origW;
    canvas.height = origH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    // Background color handling for formats without transparency (like JPG/BMP)
    if (!config.hasAlpha || targetFmt === 'jpg' || targetFmt === 'jpeg' || targetFmt === 'bmp') {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, origW, origH);
    } else {
      ctx.clearRect(0, 0, origW, origH);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, origW, origH);

    let outputBlob;
    const baseFilename = file.name.replace(/\.[^/.]+$/, '');
    const outFilename = `${baseFilename}.${config.ext}`;

    switch (targetFmt) {
      case 'bmp': {
        const imgData = ctx.getImageData(0, 0, origW, origH);
        outputBlob = encodeBMP(imgData);
        break;
      }
      case 'ico': {
        outputBlob = await encodeICO(canvas, Math.min(256, Math.max(16, origW)));
        break;
      }
      case 'tiff':
      case 'tif': {
        const imgData = ctx.getImageData(0, 0, origW, origH);
        outputBlob = encodeTIFF(imgData);
        break;
      }
      case 'gif': {
        const imgData = ctx.getImageData(0, 0, origW, origH);
        outputBlob = await encodeGIF(imgData);
        break;
      }
      case 'avif': {
        outputBlob = await new Promise(res => canvas.toBlob(res, 'image/avif', quality));
        if (!outputBlob || outputBlob.type !== 'image/avif') {
          throw new Error('Your browser does not natively support client-side AVIF encoding. Please convert to WebP or PNG, or use Chrome/Firefox.');
        }
        break;
      }
      case 'jpg':
      case 'jpeg': {
        outputBlob = await new Promise(res => canvas.toBlob(res, 'image/jpeg', quality));
        break;
      }
      case 'webp': {
        outputBlob = await new Promise(res => canvas.toBlob(res, 'image/webp', quality));
        break;
      }
      case 'png':
      default: {
        outputBlob = await new Promise(res => canvas.toBlob(res, 'image/png'));
        break;
      }
    }

    return {
      blob: outputBlob,
      filename: outFilename,
      origSize: file.size,
      newSize: outputBlob.size,
      width: origW,
      height: origH,
      dataUrl: URL.createObjectURL(outputBlob)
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

    let queuedFiles = []; // Array of { id, file, result: null, status: 'pending'|'converting'|'done'|'error', errorMsg: null }
    let isConverting = false;

    if (qualitySlider && qualityVal) {
      qualitySlider.addEventListener('input', () => {
        qualityVal.textContent = `${qualitySlider.value}%`;
      });
    }

    // Drag and Drop & File Input Setup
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

    // Sample Graphic Generator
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

      // Gradient background
      const grad = ctx.createLinearGradient(0, 0, 800, 500);
      grad.addColorStop(0, '#4f46e5');
      grad.addColorStop(0.5, '#6366f1');
      grad.addColorStop(1, '#06b6d4');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 800, 500);

      // Geometric shapes
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.beginPath();
      ctx.arc(650, 120, 160, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(150, 380, 120, 0, Math.PI * 2);
      ctx.fill();

      // Text branding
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
          id: 'item_' + Math.random().toString(36).substr(2, 9),
          file: f,
          result: null,
          status: 'pending',
          errorMsg: null
        });
      });
      renderQueue();
      if (resultsSection) resultsSection.classList.add('hidden');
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
        let statusBadge = '<span class="text-xs text-slate-400 font-mono">Ready</span>';
        if (item.status === 'converting') {
          statusBadge = '<span class="text-xs text-amber-500 font-medium animate-pulse">Converting...</span>';
        } else if (item.status === 'done') {
          statusBadge = '<span class="text-xs text-emerald-500 font-semibold">Done</span>';
        } else if (item.status === 'error') {
          statusBadge = `<span class="text-xs text-rose-500" title="${item.errorMsg || 'Error'}">Failed</span>`;
        }

        return `
          <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center flex-shrink-0 text-xs font-bold uppercase">
                ${f.name.split('.').pop().slice(0, 3)}
              </div>
              <div class="min-w-0">
                <p class="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px] sm:max-w-xs">${f.name}</p>
                <p class="text-[11px] text-slate-400">${formatBytes(f.size)}</p>
              </div>
            </div>
            <div class="flex items-center gap-2 flex-shrink-0">
              ${statusBadge}
              <button type="button" onclick="window._removeQueueItem(${idx})" class="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors">
                <i data-lucide="x" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        `;
      }).join('');

      if (window.lucide) window.lucide.createIcons();
    }

    window._removeQueueItem = function (idx) {
      if (queuedFiles[idx] && queuedFiles[idx].result && queuedFiles[idx].result.dataUrl) {
        URL.revokeObjectURL(queuedFiles[idx].result.dataUrl);
      }
      queuedFiles.splice(idx, 1);
      renderQueue();
    };

    if (clearQueueBtn) {
      clearQueueBtn.addEventListener('click', () => {
        queuedFiles.forEach(item => {
          if (item.result && item.result.dataUrl) URL.revokeObjectURL(item.result.dataUrl);
        });
        queuedFiles = [];
        renderQueue();
        if (resultsSection) resultsSection.classList.add('hidden');
      });
    }

    // Convert Action
    if (convertBtn) {
      convertBtn.addEventListener('click', async () => {
        if (!queuedFiles.length || isConverting) return;
        isConverting = true;
        convertBtn.disabled = true;

        if (progressWrap) progressWrap.classList.remove('hidden');
        const qualityValNum = qualitySlider ? parseInt(qualitySlider.value, 10) / 100 : 0.92;
        const currentBg = bgColorInput ? bgColorInput.value : '#ffffff';

        let completedCount = 0;
        const total = queuedFiles.length;

        for (let i = 0; i < total; i++) {
          const item = queuedFiles[i];
          item.status = 'converting';
          renderQueue();

          const pct = Math.round(((i + 0.3) / total) * 100);
          if (progressBar) progressBar.style.width = `${pct}%`;
          if (progressText) progressText.textContent = `Converting ${i + 1} of ${total}: ${item.file.name}...`;

          try {
            const res = await convertFile(item.file, {
              targetFormat: targetFmt,
              quality: qualityValNum,
              bgColor: currentBg
            });
            item.result = res;
            item.status = 'done';
            completedCount++;
          } catch (err) {
            console.error('Conversion failed for item:', item.file.name, err);
            item.status = 'error';
            item.errorMsg = err.message;
          }
        }

        if (progressBar) progressBar.style.width = '100%';
        if (progressText) progressText.textContent = 'Conversion complete!';

        setTimeout(() => {
          if (progressWrap) progressWrap.classList.add('hidden');
          isConverting = false;
          convertBtn.disabled = false;
          renderQueue();
          renderResults();
        }, 600);
      });
    }

    function renderResults() {
      if (!resultsSection) return;
      const successfulItems = queuedFiles.filter(item => item.status === 'done' && item.result);
      if (!successfulItems.length) return;

      resultsSection.classList.remove('hidden');
      if (resultsSummary) {
        resultsSummary.textContent = `${successfulItems.length} of ${queuedFiles.length} file(s) converted successfully to ${targetFmt.toUpperCase()}`;
      }

      // If single file, trigger direct download automatically
      if (successfulItems.length === 1) {
        const item = successfulItems[0];
        downloadBlob(item.result.blob, item.result.filename);
        if (window.showToast) window.showToast('Image converted & downloaded!', 'success');
      }

      if (convertedFilesList) {
        convertedFilesList.innerHTML = successfulItems.map(item => {
          const res = item.result;
          const savings = Math.round((1 - res.newSize / res.origSize) * 100);
          const savingsBadge = savings > 0
            ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-500">-${savings}%</span>`
            : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-500/10 text-slate-400 font-mono">${formatBytes(res.newSize)}</span>`;

          return `
            <div class="flex items-center justify-between gap-3 pt-3 first:pt-0">
              <div class="flex items-center gap-3 min-w-0">
                <img src="${res.dataUrl}" alt="${res.filename}" class="w-10 h-10 rounded-lg object-cover border border-slate-200 dark:border-slate-700">
                <div class="min-w-0">
                  <p class="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[180px] sm:max-w-xs">${res.filename}</p>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                    <span>${formatBytes(res.origSize)} &rarr; ${formatBytes(res.newSize)}</span>
                    ${savingsBadge}
                  </p>
                </div>
              </div>
              <a href="${res.dataUrl}" download="${res.filename}" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors flex-shrink-0">
                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                <span>Download</span>
              </a>
            </div>
          `;
        }).join('');
      }

      // Download All as ZIP Setup (Prominent Top/Front Action)
      if (downloadZipBtn) {
        if (successfulItems.length > 1) {
          downloadZipBtn.classList.remove('hidden');
          downloadZipBtn.innerHTML = `<i data-lucide="archive" class="w-4 h-4"></i><span>Download All as ZIP (${successfulItems.length})</span>`;
          downloadZipBtn.onclick = async () => {
            if (!successfulItems.length) return;
            downloadZipBtn.disabled = true;
            downloadZipBtn.innerHTML = '<span class="animate-spin mr-1">⌛</span> Zipping...';

            try {
              const jszip = await ensureJSZip();
              const zip = new jszip();
              successfulItems.forEach(item => {
                zip.file(item.result.filename, item.result.blob);
              });

              const zipBlob = await zip.generateAsync({ type: 'blob' });
              downloadBlob(zipBlob, `Converted_${targetFmt.toUpperCase()}_Images.zip`);
              if (window.showToast) window.showToast('Downloaded all converted files as ZIP!', 'success');
            } catch (err) {
              console.error('ZIP error:', err);
              if (window.showToast) window.showToast('Failed to create ZIP: ' + err.message, 'error');
            } finally {
              downloadZipBtn.disabled = false;
              downloadZipBtn.innerHTML = `<i data-lucide="archive" class="w-4 h-4"></i><span>Download All as ZIP (${successfulItems.length})</span>`;
              if (window.lucide) window.lucide.createIcons();
            }
          };
        } else {
          downloadZipBtn.classList.add('hidden');
        }
      }

      if (window.lucide) window.lucide.createIcons();
    }
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEngine);
  } else {
    initEngine();
  }
})();
