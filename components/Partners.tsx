import React from 'react';

const PARTNER_LOGOS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD1y-3iHJOv8iFU-u_pjoiclyXUJ1WMRW8RhNZ9Q1viq7HQ0bdTxpIvFjMo882WPncNQMKPqByyX24vDuKCurDEsp9qc4lyqmGRIIQW5TExUD3lFz6UvaZylFkMHTdg-Q46a5ShSvYy302F0NwyaWTgLjK2vs2uqsfVFDAlHGqUtw_uTB9QQNZuLY653NrBfQwmpH-UML0RfVgBQPVonCZ60W8J9aJB67p0aVhMjXgvBr06FIZPfjgL7kf0ZKnNZTAQecdI2I5_nPU",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD9HJc4Qnm1NYey63yqAomX9EjdIzJqkzWMOHotWDnH64Erbo5mMtFPA2NAQeuFb5NzXahiQGNRBJQE3g9-i9BuhnraNdo7tyF-AC2ZGQVGMKrxjxDgEfPmr-XAzn6Poz0XcpscCoVaFovUCayayrb8Isj-poIGd-xEydDomIWz0-LcwgNFk_Pz6-cWK1CZr6t7Q4fe4wFO56vfQAXmnTGEgLhncYqU7snnwNoMqwyd0ScVVG1DSf3F6KUGBiQKZrWZWR_A0NBn55g",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB0HkqkZ0PRAnpaMv6W7aG8UD_jSizHQ2pKu-0SsUHI_rwBRUJiFkBQVrf6Z9tIGz3apXPLU_LW4h8WOJ7xT0FCvh6Boy0O4wwWDzR0gGpGWzuD0GOHe6xknXQAvXtg67uXUPhFHrq-6A3jTc6AuzZyaxL6iZpuwIIEeqW3i78ZqMBUtLWV__BViptXN40nZGyVDC955dNNrlTm6tQ1hkvb5B9GAOV3wul73ycr2zi3C5YeTrEj1PBI75SAi-wOaVaO2YoCNcJ5Wec",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDq7yLE5cdtVm_FH16-8ZJT5VOiQJclt137yiwnjnd_zS1i4yqb3aDgDhg3mPINblxI_eBObVpCqxkjNQ4pC-ubhdiIhu4OfQXKs_uSVao-8dU2EXTjAAitPwp7PdKBxP5DqZvRv48beWmocJ-xoCaTzV0u1prJZpaeFfoUMGXdyEiYyFNdy6JRy3J-39pJInLCh0DkZShFF7pXgU1tlJNP4yZrPpE_A_uD38mJOonTheSTTcRsUCdLwkJYXiJU3o0G-6Pqu92ae2Q",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBCG7KAhtxJJ1HHctF_xYq1ueUvnrEDr37wBtI74_Tyb1pK5FVAWlEicrq93eIKlDo0Te_Qt0p-IGHFInvfcHhoHPC1km9m78CsU-h3MuAMznyZ2ooRf5LQn72iMXRYUW5AuYflToVAWC_WECxuzq169su-6XstL2rRe8MKSL6Yn1ybGgiZi7dev6lQUhQ19mcXTzTnWrJUOQGLfz_xCRQXSNiwlpvpEzjjvOtTJdJJyxMs7vw_BcuZb3c1fKoN1Q0VFHESNI1WapQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCAUjEmc9c8MIGsYU75g0tDtjbXmKa3aVuAluvyde0k-Yf42BUyTKkddGmdMjvIqk2CZ2cpDw8zctNs3qOsBVYtXndPx7hs-AXfWRDd6py0xrthxIYIM8JZeSo7ThKBlnN16qJ5sH02x2mdi86VfLlPvpuOenyB8Vg4sqWjRr_nzjubVciOgFXZAktJnRKVE41GLJKnYbXF0LUUR9204oAcpq5is_X0MXMGaPuGHzjTU2IRXqRPMHAsrG0vdKgJ0r6d8x9Xf6nJnrI"
];

const Partners: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50 overflow-hidden border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest">Our Trusted Partners in Japan</h3>
      </div>
      
      <div className="flex overflow-hidden space-x-16 group">
        <div className="flex space-x-16 animate-scroll group-hover:pause min-w-full">
          {/* First set of logos */}
          <div className="flex items-center space-x-16">
            {PARTNER_LOGOS.map((src, i) => (
              <img 
                key={`p1-${i}`} 
                src={src} 
                alt="Partner Logo" 
                className="h-10 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0" 
              />
            ))}
          </div>
          {/* Second set for seamless loop */}
          <div className="flex items-center space-x-16">
            {PARTNER_LOGOS.map((src, i) => (
              <img 
                key={`p2-${i}`} 
                src={src} 
                alt="Partner Logo" 
                className="h-10 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0" 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;