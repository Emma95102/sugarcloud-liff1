import liff from "@line/liff";

export async function initLiff() {
  const liffId = import.meta.env.VITE_LIFF_ID;
  if (!liffId) {
    console.error("LIFF ID not found");
    return;
  }

  try {
    await liff.init({ liffId });
    if (!liff.isLoggedIn()) {
      liff.login();
    }
  } catch (err) {
    console.error("LIFF init error:", err);
  }
}

export async function getProfile() {
  return await liff.getProfile();
}
