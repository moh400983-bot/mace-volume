export default function Home() {
  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Mace Volume Checker</h1>
      <p>
        Built by{" "}
        <a
          href="https://x.com/BigAbdulWeb3"
          target="_blank"
          rel="noreferrer"
        >
          BigAbdulWeb3
        </a>
      </p>

      <input placeholder="Wallet address" />
      <br /><br />

      <select>
        <option>All-time</option>
        <option>Last 7 days</option>
        <option>Last 30 days</option>
      </select>

      <br /><br />
      <button>Check Volume</button>
    </div>
  );
}
