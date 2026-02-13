import { useEffect, useState } from 'react';
import { api } from './services/api';

const tabs = ['Guides', 'Scanner', 'Weather', 'Market', 'Community', 'Planner', 'Alerts'];

export default function App() {
  const [tab, setTab] = useState('Guides');
  const [auth, setAuth] = useState({ email: '', password: '', region: 'Nairobi', name: '' });
  const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem('token')));

  const [guides, setGuides] = useState([]);
  const [q, setQ] = useState('');
  const [weather, setWeather] = useState(null);
  const [market, setMarket] = useState([]);
  const [scanHistory, setScanHistory] = useState([]);
  const [posts, setPosts] = useState([]);
  const [planner, setPlanner] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const cache = (key, data) => localStorage.setItem(key, JSON.stringify({ data, at: Date.now() }));
  const fromCache = (key) => {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val).data : null;
  };

  const load = async () => {
    try {
      const [guideData, weatherData, marketData, postData] = await Promise.all([
        api.guides(q),
        api.weather(-1.286389, 36.817223),
        api.market(auth.region),
        loggedIn ? api.posts() : Promise.resolve([])
      ]);
      setGuides(guideData);
      setWeather(weatherData);
      setMarket(marketData.data || []);
      setPosts(postData);
      cache('guides', guideData);
      cache('weather', weatherData);
      cache('market', marketData.data || []);
      cache('posts', postData);
    } catch {
      setGuides(fromCache('guides') || []);
      setWeather(fromCache('weather'));
      setMarket(fromCache('market') || []);
      setPosts(fromCache('posts') || []);
    }

    if (loggedIn) {
      try {
        const [scans, alerts] = await Promise.all([api.scans(), api.notifications()]);
        setScanHistory(scans);
        setNotifications(alerts);
      } catch {
        setScanHistory(fromCache('scanHistory') || []);
      }
    }
  };

  useEffect(() => {
    load();
    const timer = setInterval(load, 1000 * 60 * 20);
    return () => clearInterval(timer);
  }, [loggedIn]);

  const login = async (register = false) => {
    const endpoint = register ? api.register : api.login;
    const payload = register ? { ...auth, farmSize: 2, crops: ['Maize'] } : auth;
    await endpoint(payload);
    if (!register) {
      const data = await api.login(auth);
      localStorage.setItem('token', data.token);
      setLoggedIn(true);
      load();
    }
  };

  const runScan = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const result = await api.scan(file.name);
    const all = [result, ...scanHistory];
    setScanHistory(all);
    cache('scanHistory', all);
  };

  const createPost = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    await api.createPost(Object.fromEntries(form));
    e.target.reset();
    setPosts(await api.posts());
  };

  return (
    <div className="mx-auto min-h-screen max-w-md bg-white pb-20">
      <header className="sticky top-0 bg-green-700 p-4 text-white">
        <h1 className="text-lg font-bold">Shamba Smart</h1>
        <p className="text-xs">Mobile-first farming assistant & marketplace</p>
      </header>

      {!loggedIn && (
        <section className="space-y-2 p-4">
          <input className="w-full rounded border p-2" placeholder="Name" onChange={(e) => setAuth({ ...auth, name: e.target.value })} />
          <input className="w-full rounded border p-2" placeholder="Email" onChange={(e) => setAuth({ ...auth, email: e.target.value })} />
          <input className="w-full rounded border p-2" type="password" placeholder="Password" onChange={(e) => setAuth({ ...auth, password: e.target.value })} />
          <button className="w-full rounded bg-green-700 p-2 text-white" onClick={() => login(false)}>Login</button>
          <button className="w-full rounded bg-slate-800 p-2 text-white" onClick={() => login(true)}>Register</button>
        </section>
      )}

      <main className="space-y-3 p-4 text-sm">
        {tab === 'Guides' && <section>
          <input className="mb-2 w-full rounded border p-2" placeholder="Search crops/livestock" value={q} onChange={(e) => setQ(e.target.value)} />
          {guides.map((g) => <div key={g.name} className="mb-2 rounded border p-3"><h3 className="font-semibold">{g.name}</h3><p>{g.stages.join(' → ')}</p><p>{g.schedule}</p><p>{g.care}</p></div>)}
        </section>}

        {tab === 'Scanner' && <section>
          <input type="file" accept="image/*" onChange={runScan} className="mb-3 block w-full" />
          {scanHistory.map((s) => <div key={s._id} className="mb-2 rounded border p-2"><b>{s.disease}</b> ({Math.round(s.confidence * 100)}%)<p>{s.treatment}</p></div>)}
        </section>}

        {tab === 'Weather' && weather && <section className="rounded border p-3">
          <p>Now: {weather.current.temperature_2m}°C</p>
          <p>{weather.advisory}</p>
          {weather.severeAlert && <p className="font-semibold text-red-600">{weather.severeAlert}</p>}
        </section>}

        {tab === 'Market' && <section>
          {market.map((m) => <div key={`${m.commodity}-${m.region}`} className="mb-2 rounded border p-2">
            <p className="font-semibold">{m.commodity} - {m.region}</p>
            <p>{m.price} {m.currency}</p>
            <div className="mt-1 flex items-end gap-1">{m.trend?.map((v, i) => <div key={i} className="w-3 bg-green-600" style={{ height: `${Math.max(6, Math.round(v / 20))}px` }} />)}</div>
          </div>)}
        </section>}

        {tab === 'Community' && loggedIn && <section>
          <form onSubmit={createPost} className="mb-3 space-y-2 rounded border p-2">
            <input name="title" placeholder="Post title" className="w-full rounded border p-2" required />
            <input name="produce" placeholder="Produce" className="w-full rounded border p-2" required />
            <input name="quantity" placeholder="Quantity" className="w-full rounded border p-2" required />
            <input name="price" placeholder="Price" type="number" className="w-full rounded border p-2" required />
            <button className="w-full rounded bg-green-700 p-2 text-white">Post for Sale</button>
          </form>
          {posts.map((p) => <div key={p._id} className="mb-2 rounded border p-2">
            <p className="font-semibold">{p.title}</p><p>{p.produce} • {p.quantity} • KES {p.price}</p>
            <button className="mt-1 rounded bg-slate-100 px-2 py-1" onClick={async () => { await api.likePost(p._id); setPosts(await api.posts()); }}>👍 {p.likes?.length || 0}</button>
          </div>)}
        </section>}

        {tab === 'Planner' && <section className="space-y-2">
          <button className="w-full rounded bg-emerald-700 p-2 text-white" onClick={async () => setPlanner(await api.planner({ farmSize: 2, region: auth.region, season: 'Long rains' }))}>Generate Plan</button>
          {planner && <div className="rounded border p-2"><p>Crops: {planner.recommendedCrops.join(', ')}</p><p>Yield: {planner.estimatedYieldTons} tons</p><p>Profit: KES {planner.projectedProfitKes}</p></div>}
        </section>}

        {tab === 'Alerts' && <section>{notifications.map((n, i) => <p key={i} className="mb-2 rounded border p-2">{n.text}</p>)}</section>}
      </main>

      <nav className="fixed bottom-0 mx-auto flex w-full max-w-md overflow-auto border-t bg-white">
        {tabs.map((t) => (
          <button key={t} className={`flex-1 p-2 text-xs ${tab === t ? 'bg-green-100 font-semibold' : ''}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </nav>
    </div>
  );
}
