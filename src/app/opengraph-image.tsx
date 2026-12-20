import { ImageResponse } from 'next/og';

export const alt = 'thedevscale: digital marketing and web development agency';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        backgroundColor: '#060620',
        backgroundImage:
          'radial-gradient(circle at 85% 10%, rgba(60,207,193,0.35) 0%, rgba(6,6,32,0) 50%)',
        color: '#ffffff',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            backgroundColor: '#3ccfc1',
            color: '#060620',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          d
        </div>
        <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>thedevscale</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
          We build the website, then bring the right people to it.
        </div>
        <div style={{ fontSize: 30, color: 'rgba(255,255,255,0.75)' }}>
          Web development · SEO · Google Ads · Social · Content
        </div>
      </div>
    </div>,
    size,
  );
}
