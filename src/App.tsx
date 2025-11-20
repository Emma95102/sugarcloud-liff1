import { useEffect, useState } from "react";
import { initLiff, getProfile } from "./liff";

function App() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        await initLiff();
        const profile = await getProfile();
        setName(profile.displayName);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <h1>糖智雲 – 病患端</h1>
        <p>載入中…</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>糖智雲 – 病患端</h1>
      <p>嗨，{name || "使用者"}！</p>
      <p>之後這裡會放：血糖填寫、上傳餐點照片、運動紀錄等功能。</p>
    </div>
  );
}

export default App;
