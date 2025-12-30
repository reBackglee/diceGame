import { useState, useRef } from 'react';
import './index.css';

// --- ÖNEMLİ: Kendi Dosya İsimlerinizi Buraya Yazın ---
// Bu dizi, 1'den 6'ya kadar olan zar yüzlerinin dosya isimlerini sırayla tutar.
// İndeks 0 -> Zar 1'in görseli
// İndeks 5 -> Zar 6'nın görseli
const DICE_FILENAMES = [
  'dice1.png', 
  'dice2.png', 
  'dice3.png', 
  'dice4.png', 
  'dice5.png', 
  'dice6.png'  
];
// ----------------------------------------------------


function App() {
  // --- STATE TANIMLARI ---
  const [player1Name, setPlayer1Name] = useState("Player 1");
  const [dice1, setDice1] = useState(6); // Başlangıç zarı: 6
  const [dice2, setDice2] = useState(6); // Başlangıç zarı: 6
  const [result, setResult] = useState("Zar At! 🎲");
  const [isRolling, setIsRolling] = useState(false);

  const intervalRef = useRef(null);

  // --- FONKSİYONLAR ---

  const rollDice = () => {
    if (isRolling) return;

    setIsRolling(true);
    setResult("Zarlar Dönüyor...");

    // Animasyon: Rastgele sayılar üret
    intervalRef.current = setInterval(() => {
      setDice1(Math.ceil(Math.random() * 6));
      setDice2(Math.ceil(Math.random() * 6));
    }, 100);

    // 3 saniye sonra durdur ve sonucu belirle
    setTimeout(() => {
      clearInterval(intervalRef.current);
      
      const finalDice1 = Math.ceil(Math.random() * 6);
      const finalDice2 = Math.ceil(Math.random() * 6);
      
      setDice1(finalDice1);
      setDice2(finalDice2);
      
      determineWinner(finalDice1, finalDice2);
      setIsRolling(false);
    }, 3000);
  };

  const determineWinner = (p1, p2) => {
    if (p1 > p2) {
      setResult(`🚩 ${player1Name} Wins!`);
    } else if (p2 > p1) {
      setResult("PC Wins! 🚩");
    } else {
      setResult("Draw! 🤝");
    }
  };

  // --- GÖRÜNÜM (JSX) ---
  return (
    <div className="container">
      <h1>{result}</h1>

      <div className="dice-area">
        {/* Oyuncu 1 Alanı */}
        <div className="player-col">
          <input 
            type="text" 
            className="name-input"
            value={player1Name}
            onChange={(e) => setPlayer1Name(e.target.value)}
            disabled={isRolling}
          />
          {/* DEĞİŞİKLİK BURADA: Diziden ismi çekiyoruz */}
          {/* dice1 değeri 1 ise, dizinin 0. elemanını çeker */}
          <img 
            src={`/${DICE_FILENAMES[dice1 - 1]}`} 
            alt="Dice 1" 
            className={`dice-img ${isRolling ? 'rolling' : ''}`} 
          />
        </div>

        {/* PC (Player 2) Alanı */}
        <div className="player-col">
          <p className="pc-label">PC</p>
           {/* DEĞİŞİKLİK BURADA: Diziden ismi çekiyoruz */}
          <img 
            src={`/${DICE_FILENAMES[dice2 - 1]}`} 
            alt="Dice 2" 
            className={`dice-img ${isRolling ? 'rolling' : ''}`} 
          />
        </div>
      </div>

      <button 
        className="btn" 
        onClick={rollDice} 
        disabled={isRolling}
      >
        {isRolling ? "Atılıyor..." : "Zar At"}
      </button>

      <footer>
        www 🎲 Dicee Game 🎲 com
      </footer>
    </div>
  );
}

export default App;