
"use client";

import { useState } from "react";

export default function Home() {
  const [page, setPage] = useState("home");
  const [room, setRoom] = useState("");
  const [code, setCode] = useState("");
  const [family, setFamily] = useState("");
  const [person, setPerson] = useState("");
  const [amount, setAmount] = useState("");
  const [families, setFamilies] = useState<any[]>([]);
  const [roomCode, setRoomCode] = useState("");

  const createRoom = () => {
    if (!room) return;
    const newCode = Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();
    setRoomCode(newCode);
    setPage("owner");
  };

  const addFamily = () => {
    if (!family) return;
    setFamilies([
      ...families,
      { name: family, people: [] }
    ]);
    setFamily("");
    setPage("addPerson");
  };

  const addPerson = () => {
    if (!person || !amount) return;
    const updated = [...families];
    if (updated.length === 0) {
      updated.push({ name: "العائلة", people: [] });
    }
    updated[updated.length - 1].people.push({
      name: person,
      amount: Number(amount)
    });
    setFamilies(updated);
    setPerson("");
    setAmount("");
    setPage("owner");
  };

  const total = families.reduce(
    (sum, f) =>
      sum + f.people.reduce(
        (s: number, p: any) => s + p.amount, 0
      ), 0
  );

  return (
    <main dir="rtl" style={{
      minHeight: "100vh",
      background: "#f5f8f5",
      fontFamily: "Arial",
      padding: 20
    }}>
      <header style={{
        background: "white",
        padding: 20,
        borderRadius: 15,
        display: "flex",
        justifyContent: "space-between",
        color: "#075b43"
      }}>
        <h2>🌿 عانيّة</h2>
        <span>المساهمات العائلية</span>
      </header>

      {page === "home" && (
        <section style={box}>
          <h1>ساهم مع عائلتك</h1>
          <p>منصة تنظيم المساهمات العائلية</p>
          <button onClick={() => setPage("create")} style={btn}>
            إنشاء غرفة جديدة
          </button>
          <button onClick={() => setPage("search")} style={btn}>
            البحث عن غرفة
          </button>
        </section>
      )}

      {page === "create" && (
        <section style={box}>
          <h2>إنشاء غرفة</h2>
          <input
            style={input}
            placeholder="اسم الغرفة مثال: زواج موسى محمد"
            value={room}
            onChange={e => setRoom(e.target.value)}
          />
          <button onClick={createRoom} style={btn}>
            إنشاء
          </button>
        </section>
      )}

      {page === "owner" && (
        <section style={box}>
          <h2>{room}</h2>
          <p>كود الغرفة: <b>{roomCode}</b></p>
          <h3>إجمالي المساهمات</h3>
          <h1 style={{color:"#075b43"}}>
            {total} ريال
          </h1>
          <h3>العوائل</h3>
          {families.map((f, i) => (
            <details key={i} style={familyBox}>
              <summary>
                {f.name} - {
                  f.people.reduce(
                    (s:number,p:any)=>s+p.amount,0
                  )
                } ريال
              </summary>
              {f.people.map((p:any,j:number)=>(
                <p key={j}>
                  {p.name} - {p.amount} ريال
                </p>
              ))}
            </details>
          ))}
          <button onClick={() => setPage("addFamily")} style={btn}>
            إضافة عائلة
          </button>
        </section>
      )}

      {page === "search" && (
        <section style={box}>
          <h2>البحث عن غرفة</h2>
          <input
            style={input}
            placeholder="أدخل كود الغرفة"
            value={code}
            onChange={e=>setCode(e.target.value)}
          />
          <button onClick={() =>
            alert("يلزم ربط البحث بقاعدة البيانات")
          } style={btn}>
            بحث
          </button>
        </section>
      )}

      {page === "addFamily" && (
        <section style={box}>
          <h2>إنشاء عائلة</h2>
          <input
            style={input}
            placeholder="اسم العائلة"
            value={family}
            onChange={e=>setFamily(e.target.value)}
          />
          <button onClick={addFamily} style={btn}>
            إنشاء العائلة
          </button>
        </section>
      )}

      {page === "addPerson" && (
        <section style={box}>
          <h2>إضافة شخص</h2>
          <input
            style={input}
            placeholder="اسم الشخص"
            value={person}
            onChange={e=>setPerson(e.target.value)}
          />
          <input
            style={input}
            type="number"
            placeholder="المبلغ بالريال"
            value={amount}
            onChange={e=>setAmount(e.target.value)}
          />
          <button onClick={addPerson} style={btn}>
            متابعة للدفع
          </button>
          <p>الدفع الإلكتروني يحتاج ربط بوابة دفع.</p>
        </section>
      )}

      <footer style={{textAlign:"center",marginTop:40,color:"#777"}}>
        عانيّة © 2026
      </footer>
    </main>
  );
}

const box = {
  background: "white",
  padding: 25,
  borderRadius: 15,
  marginTop: 25,
  boxShadow: "0 3px 15px #00000008"
};

const btn = {
  display: "block",
  width: "100%",
  padding: 15,
  marginTop: 15,
  border: "none",
  borderRadius: 10,
  background: "#075b43",
  color: "white",
  fontSize: 17,
  cursor: "pointer"
};

const input = {
  width: "100%",
  padding: 14,
  marginTop: 15,
  border: "1px solid #ddd",
  borderRadius: 10,
  fontSize: 16
};

const familyBox = {
  background: "#eef5f0",
  padding: 15,
  marginTop: 12,
  borderRadius: 10
};
