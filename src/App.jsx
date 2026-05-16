import { useState } from "react";

export default function App() {
  const [materi, setMateri] = useState("");
  const [jumlah, setJumlah] = useState(5);
  const [tipe, setTipe] = useState("essay");
  const [kelas, setKelas] = useState("Kelas 7");
  const [mapel, setMapel] = useState("Matematika");
  const [level, setLevel] = useState("Mudah");
  const [soal, setSoal] = useState([]);
  const [namaGuru, setNamaGuru] = useState("");
  const [timer, setTimer] = useState(30);
  const [nilai, setNilai] = useState(null);

  const essayTemplates = [
    "Jelaskan pengertian {materi}!",
    "Apa fungsi utama dari {materi}?",
    "Sebutkan manfaat {materi}!",
    "Mengapa {materi} penting dipelajari?",
    "Tuliskan kesimpulan tentang {materi}!",
  ];

  const pilihanGandaTemplates = [
    {
      soal: "Apa pengertian dari {materi}?",
      opsi: ["Jawaban A", "Jawaban B", "Jawaban C", "Jawaban D"],
      jawaban: "Jawaban A",
    },
    {
      soal: "Manakah yang termasuk contoh {materi}?",
      opsi: ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
      jawaban: "Pilihan B",
    },
  ];

  const generateSoal = () => {
    if (!materi) {
      alert("Masukkan materi terlebih dahulu!");
      return;
    }

    const hasil = [];

    for (let i = 0; i < jumlah; i++) {
      if (tipe === "essay") {
        const random =
          essayTemplates[
            Math.floor(Math.random() * essayTemplates.length)
          ];

        hasil.push({
          tipe: "essay",
          pertanyaan: random.replaceAll("{materi}", materi),
          jawaban: "Jawaban disesuaikan guru",
        });
      } else {
        const random =
          pilihanGandaTemplates[
            Math.floor(
              Math.random() * pilihanGandaTemplates.length
            )
          ];

        hasil.push({
          tipe: "pg",
          pertanyaan: random.soal.replaceAll(
            "{materi}",
            materi
          ),
          opsi: random.opsi,
          jawaban: random.jawaban,
        });
      }
    }

    if (tipe === "isian") {
      hasil.push({
        tipe: "isian",
        pertanyaan: `Lengkapilah kalimat tentang ${materi}!`,
        jawaban: materi,
      });
    }

    if (tipe === "menjodohkan") {
      hasil.push({
        tipe: "menjodohkan",
        pertanyaan: `Jodohkan konsep berikut tentang ${materi}!`,
        jawaban: "A-1, B-2, C-3",
      });
    }

    setSoal(hasil);
  };

  const downloadTxt = () => {
    const content = soal
      .map((item, index) => {
        if (item.tipe === "essay") {
          return `${index + 1}. ${item.pertanyaan}
Jawaban: ${item.jawaban}`;
        }

        return `${index + 1}. ${item.pertanyaan}
A. ${item.opsi[0]}
B. ${item.opsi[1]}
C. ${item.opsi[2]}
D. ${item.opsi[3]}
Jawaban: ${item.jawaban}`;
      })
      .join("\n\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bank-soal.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div style={styles.body}>
      <div style={styles.card}>
        <div style={styles.headerGradient}>
          <h1 style={{ fontSize: 36, marginBottom: 10 }}>
            📘 Aplikasi Pembuat Soal Otomatis
          </h1>

          <p style={{ fontSize: 18 }}>
            Generator soal modern untuk guru dan madrasah
          </p>

          <p style={{ marginTop: 10 }}>
            Mapel: {mapel} | Level: {level} | {kelas}
          </p>
        </div>

        <input
          type="text"
          placeholder="Nama Guru"
          value={namaGuru}
          onChange={(e) => setNamaGuru(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Masukkan materi"
          value={materi}
          onChange={(e) => setMateri(e.target.value)}
          style={styles.input}
        />

        <select
          value={kelas}
          onChange={(e) => setKelas(e.target.value)}
          style={styles.input}
        >
          <option>Kelas 1</option>
          <option>Kelas 2</option>
          <option>Kelas 3</option>
          <option>Kelas 4</option>
          <option>Kelas 5</option>
          <option>Kelas 6</option>
          <option>Kelas 7</option>
          <option>Kelas 8</option>
          <option>Kelas 9</option>
        </select>

        <select
          value={mapel}
          onChange={(e) => setMapel(e.target.value)}
          style={styles.input}
        >
          <option>Matematika</option>
          <option>IPA</option>
          <option>IPS</option>
          <option>Bahasa Indonesia</option>
          <option>Bahasa Inggris</option>
          <option>Bahasa Arab</option>
          <option>Fiqih</option>
        </select>

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          style={styles.input}
        >
          <option>Mudah</option>
          <option>Sedang</option>
          <option>Sulit</option>
        </select>

        <select
          value={tipe}
          onChange={(e) => setTipe(e.target.value)}
          style={styles.input}
        >
          <option value="essay">Essay</option>
          <option value="pg">Pilihan Ganda</option>
          <option value="isian">Isian Singkat</option>
          <option value="menjodohkan">Menjodohkan</option>
        </select>

        <input
          type="number"
          value={jumlah}
          onChange={(e) => setJumlah(Number(e.target.value))}
          style={styles.input}
        />

        <button onClick={generateSoal} style={styles.button}>
          🚀 Buat Soal AI
        </button>

        {soal.length > 0 && (
          <>
            <button
              onClick={downloadTxt}
              style={styles.downloadButton}
            >
              📥 Download Soal
            </button>
            <button
              onClick={() => setNilai(100)}
              style={styles.button}
            >
              📝 Hitung Nilai
            </button>
          </>
        )}

        <div style={styles.infoBox}>
          <h3>📊 Informasi Ujian</h3>

          <p>👨‍🏫 Guru: {namaGuru || "Belum diisi"}</p>

          <p>📚 Mapel: {mapel}</p>

          <p>🎯 Level: {level}</p>

          <p>🏫 Kelas: {kelas}</p>

          <p>⏱️ Timer: {timer} Menit</p>
        </div>

        <div style={{ marginTop: 20 }}>
          {soal.map((item, index) => (
            <div key={index} style={styles.soalBox}>
              <h3>
                {index + 1}. {item.pertanyaan}
              </h3>

              {item.tipe === "pg" && (
                <div>
                  <p>A. {item.opsi[0]}</p>
                  <p>B. {item.opsi[1]}</p>
                  <p>C. {item.opsi[2]}</p>
                  <p>D. {item.opsi[3]}</p>
                </div>
              )}

              {item.tipe === "menjodohkan" && (
                <div>
                  <p>A → 1</p>
                  <p>B → 2</p>
                  <p>C → 3</p>
                </div>
              )}

              <p>
                <b>Kunci Jawaban:</b> {item.jawaban}
              </p>

              {nilai && (
                <p>
                  <b>Nilai:</b> {nilai}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  infoBox: {
    backgroundColor: "#eff6ff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    border: "1px solid #bfdbfe",
  },

  headerGradient: {
    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
    padding: 30,
    borderRadius: 20,
    color: "white",
    marginBottom: 25,
    textAlign: "center",
  },

  body: {
    backgroundColor: "#f1f5f9",
    minHeight: "100vh",
    padding: 30,
    fontFamily: "Arial",
  },

  card: {
    backgroundColor: "white",
    maxWidth: 900,
    margin: "0 auto",
    padding: 30,
    borderRadius: 20,
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },

  title: {
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",
    color: "gray",
    marginBottom: 30,
  },

  input: {
    width: "100%",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    border: "1px solid #ccc",
    fontSize: 16,
  },

  button: {
    boxShadow: "0 4px 10px rgba(37,99,235,0.3)",
    width: "100%",
    padding: 15,
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: 10,
    fontSize: 18,
    cursor: "pointer",
    marginBottom: 10,
  },

  downloadButton: {
    boxShadow: "0 4px 10px rgba(22,163,74,0.3)",
    width: "100%",
    padding: 15,
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: 10,
    fontSize: 18,
    cursor: "pointer",
  },

  soalBox: {
    backgroundColor: "#f8fafc",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    border: "1px solid #ddd",
    transition: "0.3s",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
};
