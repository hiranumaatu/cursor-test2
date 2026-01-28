document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("hero-button");
  if (!button) return;

  button.addEventListener("click", () => {
    const now = new Date();
    const message = [
      "Test2 サンプルサイトへようこそ！",
      "",
      `現在時刻: ${now.toLocaleString("ja-JP")}`,
    ].join("\n");

    alert(message);
  });
});

