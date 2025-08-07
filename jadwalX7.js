const { DateTime } = require('luxon');

// 1. Objek jadwal SEKARANG DENGAN PELAJARAN YANG SUDAH DIUPDATE
const jadwalX7 = {
  Monday: {
    pelajaran: [
        '08.00 - 09.20: (15a) PJOK X - Tedi Okiriyan Permana, S.Pd',
        '09.20 - 10.00: (15a) PJOK X - Tedi Okiriyan Permana, S.Pd',
        '10.30 - 11.50: (2a) DPK 1 X TKJ - Chaerudin, S.Pd',
        '12.30 - 13.30: (2a) DPK 1 X TKJ - Chaerudin, S.Pd',
        '13.30 - 14.30: (11a) B. Indonesia X - Dewi Komalasari, S.Pd.'
    ],
    seragam: 'Seragam OSIS lengkap',
    piket: ['Agi', 'Aprilliani', 'Fahri Akbar', 'M. Daffa', 'M. Ghifari', 'Neyla', 'Riska', 'Siti Amalia', 'Sarif'],
    note: [
      'untuk yang tidak melaksanakan piket akan diberi hukuman yaitu piket selama seminggu (sudah kesepakatan bersama)',
      'jika tidak hadir/absen tolong konfirmasi terlebih dahulu kepada sekretaris'
    ]
  },
  Tuesday: {
    pelajaran: [
        '07.00 - 08.20: (18b) Seni Budaya - Hj. Susanti, S.Pd',
        '08.20 - 10.10: (11a) B. Indonesia X - Dewi Komalasari, S.Pd.',
        '10.10 - 10.50: (3) Projek IPAS - Suyati, S.Pd.',
        '12.15 - 12.45: (3) Projek IPAS - Suyati, S.Pd.',
        '12.45 - 14.15: (16a) PAI X - Ade Imron, S.Pd.I'
    ],
    seragam: 'Seragam putih abu',
    piket: ['Ajeng', 'Bunga', 'Haura', 'Fiqri', 'Fauzan', 'Nur Nalsa', 'Slyvter', 'Tiara'],
    note: [
      'untuk yang tidak melaksanakan piket akan diberi hukuman yaitu piket selama seminggu (sudah kesepakatan bersama)',
      'jika tidak hadir/absen tolong konfirmasi terlebih dahulu kepada sekretaris'
    ]
  },
  Wednesday: {
    pelajaran: [
        '07.00 - 09.00: (3) Projek IPAS - Suyati, S.Pd.',
        '09.00 - 09.40: (13a) DPK 2 X TKJ - M. Darmanto, S.Sos',
        '10.10 - 11.30: (13a) DPK 2 X TKJ - M. Darmanto, S.Sos',
        '12.15 - 14.15: (12c) Informatika TKJ - Tarmani, S.Pd.'
    ],
    seragam: 'Seragam olahraga dari rumah',
    piket: ['Kahfi', 'Desti', 'Hani', 'Mita', 'Nazwa A', 'Sasa', 'Fadi', 'Zahra'],
    note: [
      'membawa baju ganti',
      'jika tidak hadir/absen tolong konfirmasi terlebih dahulu kepada sekretaris'
    ]
  },
  Thursday: {
    pelajaran: [
        '07.00 - 08.20: (8a) PP X - Junaedi, S.Sos',
        '08.20 - 10.10: (4a) Matematika X - Andi Sulistio, M.Pd',
        '10.10 - 11.30: (4a) Matematika X - Andi Sulistio, M.Pd',
        '12.15 - 13.15: (10a) B.Inggris X - Ade Suryani, S.Pd',
        '13.15 - 14.15: (8d) Sejarah X - Junaedi, S.Sos'
    ],
    seragam: 'Baju Batik bebas, bawahan boleh abu/hitam/putih',
    piket: ['Andisty', 'Dias', 'Abdul Mujib', 'Naswa', 'Savaira', 'Randi', 'Jihan', 'Silfa. F'],
    note: [
      'membawa baju olahraga',
      'jika tidak hadir/absen tolong konfirmasi terlebih dahulu kepada sekretaris'
    ]
  },
  Friday: {
    pelajaran: [
        '08.00 - 11.40: (13a) DPK 2 X TKJ - M. Darmanto, S.Sos (Ada 3 sesi di jam ini)',
        '12.30 - 13.30: (10a) B.Inggris X - Ade Suryani, S.Pd'
    ],
    seragam: 'Seragam muslim/muslimah',
    piket: ['Elisa', 'M. Jakarra', 'Reza', 'Rosa', 'Sret Suliandari', 'Ramli', 'Widya', 'Maryam'],
    note: [
      'jika tidak hadir/absen tolong konfirmasi terlebih dahulu kepada sekretaris'
    ]
  }
};


// 2. Fungsi format pesan diubah sedikit untuk menerima tanggal dari luar
function formatJadwal(jadwalData, tanggalOtomatis) {
  return `Assalamualaikum wr.wb
izinkan kami untuk memberikan informasi kepada teman-teman X-7

🗓️ TANGGAL
• ${tanggalOtomatis}

🕐 JAM MASUK
• 6.30 (diberi toleransi 10 menit)

📖 JADWAL PELAJARAN 📖
${jadwalData.pelajaran.map((j, i) => `${i + 1}. ${j}`).join('\n')}

👕 SERAGAM/PAKAIAN
• ${jadwalData.seragam}

🧹 JADWAL PIKET 🧹
${jadwalData.piket.map((n, i) => `${i + 1}. ${n}`).join('\n')}

NOTE :
${jadwalData.note.map((n, i) => `${i + 1}. ${n}`).join('\n')}`;
}


function jadwalX7Scheduler(sock) {
  sock.lastSentDate = sock.lastSentDate || {};
  const chatId = '120363389326937699@g.us';

  setInterval(async () => {
    const now = DateTime.now().setZone('Asia/Jakarta');
    const jamTarget = 19;
    const menitTarget = 10;

    if (now.hour === jamTarget && now.minute === menitTarget) {
      const todayDate = now.toISODate();
      const hariIni = now.toFormat('cccc');

      if (sock.lastSentDate[chatId] === todayDate) {
        return;
      }

      const targetHari = { Sunday: 'Monday', Monday: 'Tuesday', Tuesday: 'Wednesday', Wednesday: 'Thursday', Thursday: 'Friday' }[hariIni];

      if (!targetHari) {
        return;
      }
      
      try {
        const jadwalBesok = jadwalX7[targetHari];

        const weekdayMap = { Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6, Sunday: 7 };
        const targetWeekday = weekdayMap[targetHari];
        
        let targetDate = now.set({ weekday: targetWeekday });

        if (targetDate.startOf('day') <= now.startOf('day')) {
          targetDate = targetDate.plus({ weeks: 1 });
        }
        
        const tanggalOtomatis = targetDate.setLocale('id').toFormat('cccc, dd MMMM yyyy');

        const teks = formatJadwal(jadwalBesok, tanggalOtomatis);
       
        await sock.sendMessage(chatId, {
          text: teks,
           contextInfo: {
            mentionedJid: [m.sender],
            externalAdReply: {
                thumbnailUrl: 'https://files.catbox.moe/rj3ic1.jpg',
                mediaType: 1,
                renderLargerThumbnail: true
            }
        }
    });

        console.log(`[SUCCESS] 🚀 Jadwal untuk ${targetHari} berhasil dikirim!`);
        sock.lastSentDate[chatId] = todayDate;

      } catch (err) {
        console.error('[ERROR] ❌ Gagal total pas mau kirim jadwal:', err);
      }
    }
  }, 30 * 1000);
}

module.exports = {
  jadwalX7: jadwalX7Scheduler
};