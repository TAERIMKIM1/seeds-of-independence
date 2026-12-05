import QRCode from 'qrcode';
export default {
  async fetch() {
    const svg = await QRCode.toString('https://seeds-of-independence.vercel.app/',{type:'svg',margin:4,errorCorrectionLevel:'M'});
    return new Response(svg,{headers:{'content-type':'image/svg+xml','cache-control':'public, max-age=86400'}});
  }
};
