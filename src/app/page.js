"use client";
import { useState } from "react";

export default function Home() {
  const [sepet, setSepet] = useState([]);
  const [panelAcik, setPanelAcik] = useState(false);
  const [seciliUrun, setSeciliUrun] = useState(null);

  const urunler = [
    { id: 1, isim: "Classic Silver", fiyat: 2450, renkler: ["#C0C0C0", "#A9A9A9", "#808080"], detay: "Klasik gümüş doku ve paslanmaz çelik." },
    { id: 2, isim: "Midnight Black", fiyat: 3100, renkler: ["#1A1A1A", "#333333", "#000000"], detay: "Mat siyah kaplama ve deri kordon." },
    { id: 3, isim: "Rose Gold", fiyat: 4250, renkler: ["#B76E79", "#E1A1AC", "#8C545E"], detay: "Lüks altın alaşım ve safir cam." },
    { id: 4, isim: "Ocean Blue", fiyat: 3750, renkler: ["#000080", "#0000FF", "#191970"], detay: "Profesyonel dalış saati konsepti." },
    { id: 5, isim: "Titanium Sport", fiyat: 5100, renkler: ["#555555", "#777777", "#333333"], detay: "Hafif titanyum ve silikon kordon." },
    { id: 6, isim: "Vintage Gold", fiyat: 2900, renkler: ["#D4AF37", "#FFD700", "#B8860B"], detay: "Retro tasarım ve hasır kordon." }
  ];

  const sepeteEkle = (u, renk) => {
    setSepet([...sepet, { ...u, sepetId: Math.random(), seciliRenk: renk }]);
    setPanelAcik(true);
  };

  const sepettenSil = (sId) => setSepet(sepet.filter(item => item.sepetId !== sId));
  const toplamTutar = sepet.reduce((toplam, urun) => toplam + urun.fiyat, 0);

  return (
    <div style={{ backgroundColor: '#834343', minHeight: '100vh', color: '#111', fontFamily: "sans-serif" }}>
      
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 5%', position: 'sticky', top: 0, zIndex: 100, backgroundColor: 'rgb(124, 124, 124)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #eee' }}>
        <h1 style={{ fontWeight: '900', fontSize: 'clamp(16px, 4vw, 22px)', margin: 0 }}>WATCH CO.</h1>
        <button onClick={() => setPanelAcik(true)} style={{ backgroundColor: '#000000', color: '#ffffff', padding: '8px 15px', borderRadius: '50px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}>
          SEPET ({sepet.length})
        </button>
      </header>

      <main style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '20px', 
        padding: '30px 5%', 
        maxWidth: '1400px', 
        margin: '0 auto',
        justifyContent: 'center' 
      }}>
        {urunler.map((u) => (
          <ProductCard key={u.id} urun={u} sepeteEkle={sepeteEkle} setSeciliUrun={setSeciliUrun} />
        ))}
      </main>

      {seciliUrun && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '15px' }}>
          <div style={{ backgroundColor: '#ffffff', width: '100%', maxWidth: '600px', borderRadius: '25px', padding: '30px', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
            <button onClick={() => setSeciliUrun(null)} style={{ position: 'absolute', top: '15px', right: '15px', fontSize: '20px', cursor: 'pointer', border: 'none', background: '#f5f5f5', borderRadius: '50%', width: '35px', height: '35px' }}>✕</button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ height: '250px', borderRadius: '15px', overflow: 'hidden' }}><ImageSlider urun={seciliUrun} /></div>
              <div style={{ textAlign: 'center' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '900', margin: '0 0 10px 0' }}>{seciliUrun.isim}</h2>
                <p style={{ fontSize: '18px', color: '#000000', fontWeight: 'bold' }}>{seciliUrun.fiyat} TL</p>
                <p style={{ margin: '15px 0', lineHeight: '1.4', fontSize: '14px', color: '#555' }}>{seciliUrun.detay}</p>
                <button onClick={() => { sepeteEkle(seciliUrun, seciliUrun.renkler[0]); setSeciliUrun(null); }} style={{ width: '100%', padding: '15px', backgroundColor: '#000', color: '#fff', borderRadius: '12px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>SEPETE EKLE</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {panelAcik && (
        <div style={{ position: 'fixed', top: 0, right: 0, width: '100%', height: '100%', zIndex: 1000, display: 'flex' }}>
          <div onClick={() => setPanelAcik(false)} style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }}></div>
          <div style={{ 
            width: 'min(100%, 380px)', 
            backgroundColor: '#ffffff', 
            display: 'flex', 
            flexDirection: 'column', 
            boxShadow: '-10px 0 20px rgba(0,0,0,0.1)' 
          }}>
            <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #000' }}>
              <h2 style={{ fontWeight: '900', margin: 0, fontSize: '18px' }}>SEPETİM</h2>
              <button onClick={() => setPanelAcik(false)} style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }}>✕</button>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {sepet.length === 0 ? <p style={{ padding: '20px', color: '#888', textAlign: 'center' }}>Sepetiniz boş.</p> : sepet.map((item, index) => (
                <div key={item.sepetId} style={{ display: 'flex', gap: '12px', padding: '15px 20px', alignItems: 'center', backgroundColor: index % 2 === 0 ? '#ffffff' : '#f1f1f1', borderBottom: '1px solid #eee' }}>
                  <div style={{ width: '50px', height: '50px', backgroundColor: item.seciliRenk, borderRadius: '8px', flexShrink: 0 }}></div>
                  <div style={{ flex: 1 }}>
                    <b style={{ fontSize: '14px', display: 'block' }}>{item.isim}</b>
                    <span style={{ fontSize: '13px', color: '#555' }}>{item.fiyat} TL</span>
                  </div>
                  <button onClick={() => sepettenSil(item.sepetId)} style={{ color: '#ff4d4d', border: '1px solid #ff4d4d', background: '#fff', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '10px', fontWeight: '900' }}>SİL</button>
                </div>
              ))}
            </div>

            {sepet.length > 0 && (
              <div style={{ padding: '20px', borderTop: '2px solid #000' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                  <span style={{ fontWeight: 'bold' }}>TOPLAM:</span>
                  <span style={{ fontWeight: '900', fontSize: '18px' }}>{toplamTutar} TL</span>
                </div>
                <button style={{ width: '100%', padding: '15px', backgroundColor: '#000', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>ÖDEMEYE GEÇ</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ImageSlider({ urun }) {
  const [index, setIndex] = useState(0);
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div style={{ display: 'flex', width: '300%', height: '100%', transform: `translateX(-${(index * 100) / 3}%)`, transition: 'transform 0.5s ease' }}>
        {urun.renkler.map((renk, i) => (
          <div key={i} style={{ width: '100%', height: '100%', backgroundColor: renk }}></div>
        ))}
      </div>
      <button onClick={(e) => { e.stopPropagation(); setIndex(index === 0 ? 2 : index - 1); }} style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'rgba(255,255,255,0.8)', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', zIndex: 10 }}>‹</button>
      <button onClick={(e) => { e.stopPropagation(); setIndex(index === 2 ? 0 : index + 1); }} style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'rgba(255,255,255,0.8)', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', zIndex: 10 }}>›</button>
      <div style={{ position: 'absolute', bottom: '10px', width: '100%', display: 'flex', justifyContent: 'center', gap: '5px' }}>
        {[0,1,2].map((i) => (
          <div key={i} style={{ width: i === index ? '15px' : '5px', height: '5px', backgroundColor: '#fff', borderRadius: '10px' }}></div>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ urun, sepeteEkle, setSeciliUrun }) {
  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid #eee', borderRadius: '20px', overflow: 'hidden', width: '100%' }}>
      <div style={{ height: '260px', cursor: 'pointer' }} onClick={() => setSeciliUrun(urun)}>
        <ImageSlider urun={urun} />
      </div>
      <div style={{ padding: '15px', textAlign: 'center' }}>
        <h4 style={{ margin: 0, fontSize: '16px' }}>{urun.isim}</h4>
        <p style={{ fontWeight: '900', margin: '8px 0', fontSize: '18px' }}>{urun.fiyat} TL</p>
        <button onClick={() => sepeteEkle(urun, urun.renkler[0])} style={{ width: '100%', padding: '12px', backgroundColor: '#000', color: '#fff', borderRadius: '10px', cursor: 'pointer', border: 'none', fontWeight: 'bold' }}>SEPETE EKLE</button>
      </div>
    </div>
  );
}
