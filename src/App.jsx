import './App.css'

function App() {
  return (
    <main className="landing">
      <header className="topbar">
        <a className="brand" href="/" aria-label="SalomatAI home">
          <img src="/salomatai-logo.png" alt="SalomatAI logo" className="brand-logo" />
          <span>SalomatAI</span>
        </a>
        <a className="topbar-link" href="https://t.me/salomatai" target="_blank" rel="noreferrer">
          Telegram
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="tag">AI asosida sog'lom hayot</div>
          <h1>Sog'lom ovqatlanish uchun aqlli yordamchi</h1>
          <p className="hero-text">
            SalomatAI ovqatni rasmdan aniqlaydi, kaloriya miqdorini hisoblaydi va siz
            uchun shaxsiy kunlik menyuni taklif qiladi. Endi dietangizga va tuzilgan
            menyuga mos taomlarni yetkazib berish imkoniyati ham mavjud.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href="https://t.me/salomatai"
              target="_blank"
              rel="noreferrer"
            >
              Telegram kanalga obuna bo'ling
            </a>
            <p className="status-note">
              App hali productionda emas. Chiqish sanasi va yangiliklar Telegram kanalida.
            </p>
          </div>
        </div>
      </section>

      <section className="section features">
        <h2>SalomatAI yechimi</h2>
        <article className="feature-row">
          <h3>AI ovqat aniqlash</h3>
          <p>Rasmdan ovqatni aniqlab, kaloriya miqdorini avtomatik hisoblaydi.</p>
        </article>
        <article className="feature-row">
          <h3>Shaxsiy menyu generator</h3>
          <p>Foydalanuvchi ehtiyojiga mos kunlik ovqatlanish rejasini AI tavsiya qiladi.</p>
        </article>
        <article className="feature-row">
          <h3>Smart Food Delivery</h3>
          <p>
            AI shakllantirgan menyuga mos nonushta, tushlik va kechki ovqatlarni
            sizga tayyor holda yetkazib beradi.
          </p>
        </article>
        <article className="feature-row">
          <h3>Dietaga mos yetkazib berish</h3>
          <p>
            Ozish, vazn ushlash yoki mushak oshirish maqsadingizga mos porsiya va
            kaloriyadagi taomlar kundalik rejangiz bo'yicha yetkaziladi.
          </p>
        </article>
      </section>

      <section className="section">
        <h2>Qanday ishlaydi?</h2>
        <div className="steps">
          <div className="step-item">
            <span className="step-index">1</span>
            <p>Ovqat rasmini yuklaysiz yoki taom ma'lumotini kiritasiz.</p>
          </div>
          <div className="step-item">
            <span className="step-index">2</span>
            <p>AI kaloriya va foydali tahlil natijasini chiqaradi.</p>
          </div>
          <div className="step-item">
            <span className="step-index">3</span>
            <p>Shaxsiy menyu va sog'lom ratsion tavsiyalarini olasiz.</p>
          </div>
          <div className="step-item">
            <span className="step-index">4</span>
            <p>Menyuga mos taomlar uyingizgacha yetkazib beriladi.</p>
          </div>
        </div>
      </section>

      <section className="section contact">
        <h2>Aloqa</h2>
        <p>Hamkorlik yoki savollar bo'yicha bog'laning:</p>
        <div className="contact-links">
          <a href="https://t.me/salomatai" target="_blank" rel="noreferrer">
            Telegram kanal
          </a>
          <span>•</span>
          <a href="mailto:immuhammadrasul@gmail.com">immuhammadrasul@gmail.com</a>
          <span>•</span>
          <a href="tel:+998901234567">+998 93 361 5775</a>
        </div>
      </section>

      <footer className="footer">
        <p>SalomatAI bilan sog'lom hayot sari aqlli qadam tashlang.</p>
      </footer>
    </main>
  )
}

export default App
