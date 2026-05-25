export default function IsogrammBeta() {
  const desktopTabs = ["Чаты", "Контакты", "Звонки", "Relay", "Настройки"];
  const authMode = "register";

  const chats = [
    {
      name: "Алексей",
      message: "Отправил презентацию",
      time: "18:42",
      unread: 2,
    },
    {
      name: "Мария",
      message: "Когда созвон?",
      time: "17:30",
      unread: 0,
    },
    {
      name: "Dev Team",
      message: "Новый билд готов",
      time: "16:15",
      unread: 5,
    },
  ];

  const messages = [
    {
      from: "them",
      text: "Привет. Как идет разработка ISOGRAMM?",
      time: "18:41",
    },
    {
      from: "me",
      text: "Делаю beta интерфейс и realtime систему.",
      time: "18:42",
    },
    {
      from: "them",
      text: "Выглядит очень футуристично 🔥",
      time: "18:43",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,#06b6d4,transparent_25%),radial-gradient(circle_at_bottom_right,#7c3aed,transparent_25%)]" />

      {authMode && (
        <div className="absolute inset-0 z-50 backdrop-blur-2xl bg-black/40 flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-[#0B1020]/95 shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-white/10 text-center">
              <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-r from-cyan-400 to-violet-500 flex items-center justify-center text-4xl shadow-2xl shadow-cyan-500/30">
                ∿
              </div>

              <h1 className="mt-6 text-3xl font-bold tracking-wide">
                ISOGRAMM
              </h1>

              <p className="mt-2 text-cyan-300 text-sm">
                Secure Pulse Registration
              </p>
            </div>

            <div className="p-8 space-y-5">
              <div>
                <label className="text-sm text-gray-400 block mb-2">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl bg-white/5 border border-white/10 px-5 py-4 outline-none focus:border-cyan-400"
                />
              </div>

              <button className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 py-4 font-semibold shadow-lg shadow-cyan-500/20 hover:scale-[1.01] transition">
                Получить код
              </button>

              <div>
                <label className="text-sm text-gray-400 block mb-2">
                  Код подтверждения
                </label>

                <input
                  type="text"
                  placeholder="6-digit code"
                  className="w-full rounded-2xl bg-white/5 border border-white/10 px-5 py-4 outline-none focus:border-violet-400 tracking-[0.3em] text-center text-xl"
                />
              </div>

              <button className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 font-semibold hover:bg-white/10 transition">
                Создать аккаунт
              </button>

              <div className="rounded-2xl bg-cyan-500/10 border border-cyan-400/10 p-4 text-sm text-cyan-200">
                Verification codes are sent through encrypted relay mail service.
              </div>
            </div>
          </div>
        </div>
      )}

    <div className="min-h-screen bg-[#060816] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-7xl h-[90vh] rounded-3xl overflow-hidden border border-white/10 bg-[#0A0F1F] shadow-2xl flex">
        {/* Sidebar */}
        <div className="w-[320px] border-r border-white/10 bg-gradient-to-b from-[#0C1228] to-[#090D1B] flex flex-col">
          <div className="p-5 border-b border-white/10 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <div className="w-8 h-8 flex items-center justify-center text-xl font-bold">
                ∿
              </div>
            </div>

            <div>
              <div className="font-semibold text-lg tracking-wide">
                ISOGRAMM
              </div>
              <div className="text-xs text-cyan-300">
                Pulse Secure Messenger
              </div>
            </div>
          </div>

          <div className="p-4">
            <input
              placeholder="Поиск"
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex-1 overflow-auto px-3 pb-3 space-y-2">
            {chats.map((chat, i) => (
              <div
                key={i}
                className="rounded-2xl p-4 bg-white/[0.03] hover:bg-white/[0.07] transition cursor-pointer border border-white/5"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium">{chat.name}</div>
                    <div className="text-sm text-gray-400 mt-1">
                      {chat.message}
                    </div>
                  </div>

                  <div className="text-xs text-gray-500">{chat.time}</div>
                </div>

                {chat.unread > 0 && (
                  <div className="mt-3 inline-flex items-center justify-center w-6 h-6 rounded-full bg-violet-500 text-xs font-bold shadow-lg shadow-violet-500/40">
                    {chat.unread}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-5 border-t border-white/10 flex justify-between items-center">
            <div className="text-sm text-gray-400">Encrypted Relay Online</div>
            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col bg-[#070B16] relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#7c3aed,transparent_30%)]" />

          <div className="relative z-10 border-b border-white/10 p-5 flex justify-between items-center">
            <div>
              <div className="font-semibold text-lg">Алексей</div>
              <div className="text-sm text-cyan-300">online via relay</div>
            </div>

            <div className="flex gap-3">
              <button className="w-11 h-11 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10">
                📞
              </button>
              <button className="w-11 h-11 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10">
                🎥
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-6 space-y-4 relative z-10">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] rounded-3xl px-5 py-4 border backdrop-blur-xl ${
                    msg.from === "me"
                      ? "bg-gradient-to-r from-violet-600 to-cyan-500 border-cyan-400/20"
                      : "bg-white/[0.04] border-white/10"
                  }`}
                >
                  <div>{msg.text}</div>
                  <div className="text-xs text-white/60 mt-2 text-right">
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 border-t border-white/10 p-5 flex items-center gap-4">
            <button className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-xl">
              +
            </button>

            <input
              placeholder="Написать сообщение..."
              className="flex-1 rounded-2xl bg-white/5 border border-white/10 px-5 py-4 outline-none focus:border-cyan-400"
            />

            <button className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 shadow-lg shadow-cyan-500/30 text-xl font-bold">
              ↑
            </button>
          </div>
        </div>

        {/* Profile */}
        <div className="w-[340px] border-l border-white/10 bg-gradient-to-b from-[#0A1022] to-[#090D1A] p-6 hidden lg:block">
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="w-40 h-40 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 p-[2px] shadow-2xl shadow-violet-500/30">
                <div className="w-full h-full rounded-full bg-[#0B1020] flex items-center justify-center text-6xl">
                  ∿
                </div>
              </div>

              <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-cyan-400 border-4 border-[#0B1020]" />
            </div>

            <h2 className="mt-6 text-2xl font-semibold">ISOGRAMM USER</h2>
            <p className="text-cyan-300 mt-1">@pulse_secure</p>

            <div className="mt-8 w-full space-y-3">
              {[
                "Конфиденциальность",
                "Устройства",
                "Шифрование",
                "Relay Nodes",
                "Темы",
                "Безопасность",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 hover:bg-white/[0.06] cursor-pointer transition"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-3xl bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/10 p-5 w-full">
              <div className="text-sm text-cyan-300">Relay Status</div>
              <div className="mt-2 text-xl font-semibold">Protected</div>
              <div className="mt-1 text-sm text-gray-400">
                Active encrypted route through distributed nodes.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
