const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = id => document.getElementById(id);

// الدخول، ومن بعد قناة المزامنة الخاصة بالحانوت
async function start(onReady) {
  const run = async user => {
    $("login").hidden = true;
    $("app").hidden = false;
    const channel = db.channel("shop-" + user.id);
    await onReady(channel);
  };
  const { data } = await db.auth.getSession();
  if (data.session) return run(data.session.user);
  $("login").hidden = false;
  $("login").onsubmit = async e => {
    e.preventDefault();
    const { data, error } = await db.auth.signInWithPassword({
      email: $("email").value.trim(), password: $("password").value
    });
    if (error) $("loginError").textContent = "الدخول ما دازش: " + error.message;
    else run(data.user);
  };
}
