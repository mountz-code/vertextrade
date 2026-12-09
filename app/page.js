
"use client";

import { useState } from "react";

export default function VertexTrade() {
  const [tab, setTab] = useState("Overview");
  const [balance, setBalance] = useState(10000);
  const [symbol, setSymbol] = useState("AAPL");
  const [amount, setAmount] = useState(1);
  const [message, setMessage] = useState("");

  const stocks = [
    { symbol: "AAPL", name: "Apple Inc.", price: 278.42, change: "+1.84%" },
    { symbol: "NVDA", name: "NVIDIA Corp.", price: 186.75, change: "+2.61%" },
    { symbol: "MSFT", name: "Microsoft", price: 521.30, change: "+0.92%" },
    { symbol: "TSLA", name: "Tesla Inc.", price: 425.18, change: "-1.24%" },
    { symbol: "AMZN", name: "Amazon", price: 228.65, change: "+1.12%" },
  ];

  const selected = stocks.find(s => s.symbol === symbol);

  function trade(type) {
    const cost = selected.price * Number(amount);
    if (!amount || amount < 1) {
      setMessage("Enter a valid quantity.");
      return;
    }
    if (type === "Buy" && cost > balance) {
      setMessage("Insufficient demo balance.");
      return;
    }
    setBalance(type === "Buy" ? balance - cost : balance + cost);
    setMessage(`${type} order simulated for ${amount} ${symbol}. No real trade was placed.`);
  }

  const styles = `
    * { box-sizing:border-box; }
    body { margin:0; background:#080e19; color:#edf3ff; font-family:Arial,sans-serif; }
    button,input,select { font:inherit; }
    .shell { min-height:100vh; background:#080e19; }
    .top { height:68px; border-bottom:1px solid #1c293c; display:flex; align-items:center; justify-content:space-between; padding:0 5%; }
    .brand { font-size:23px; font-weight:800; letter-spacing:-1px; }
    .brand span { color:#36a6ff; }
    .demo { color:#f5bd58; font-size:11px; border:1px solid #725326; border-radius:20px; padding:7px 11px; }
    .layout { display:flex; max-width:1400px; margin:auto; }
    .side { width:205px; padding:30px 16px; border-right:1px solid #1c293c; min-height:calc(100vh - 68px); }
    .nav { width:100%; text-align:left; padding:14px; border:0; border-radius:9px; background:transparent; color:#8999b1; margin-bottom:7px; cursor:pointer; }
    .nav.active,.nav:hover { background:#142b45; color:#53b5ff; }
    .main { flex:1; padding:32px; min-width:0; }
    .muted { color:#8999b1; font-size:13px; }
    h1 { font-size:27px; margin:0 0 8px; }
    .cards { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:15px; margin:25px 0; }
    .card,.panel { background:#101a2a; border:1px solid #203047; border-radius:13px; padding:20px; }
    .value { font-size:27px; font-weight:750; margin-top:13px; }
    .green { color:#35d69a; } .red { color:#ff727e; }
    .content { display:grid; grid-template-columns:1.5fr 1fr; gap:16px; }
    .panel h3 { margin:0 0 18px; font-size:16px; }
    .stock { display:flex; align-items:center; justify-content:space-between; padding:14px 0; border-bottom:1px solid #203047; gap:10px; }
    .stock:last-child { border:0; }
    .ticker { font-weight:bold; }
    .price { text-align:right; font-weight:bold; }
    .tradebox { display:grid; gap:12px; }
    input,select { width:100%; background:#091321; border:1px solid #30435c; border-radius:8px; padding:13px; color:white; }
    .buy,.sell { border:0; border-radius:8px; padding:13px; color:white; font-weight:bold; cursor:pointer; }
    .buy { background:#087fbd; } .sell { background:#b94759; }
    .message { font-size:12px; color:#f5bd58; line-height:1.5; }
    .footer { color:#72839a; font-size:11px; margin-top:25px; line-height:1.6; }
    @media(max-width:750px) {
      .side { width:65px; padding:20px 7px; }
      .nav { text-align:center; padding:12px 3px; font-size:0; }
      .nav:first-letter { font-size:18px; }
      .main { padding:20px 13px; }
      .cards { grid-template-columns:1fr; gap:10px; }
      .content { grid-template-columns:1fr; }
      .value { font-size:23px; }
      .top { padding:0 15px; }
    }
  `;

  return (
    <div className="shell">
      <style>{styles}</style>
      <header className="top">
        <div className="brand">VERTEX<span>TRADE</span></div>
        <div className="demo">● DEMO ENVIRONMENT</div>
      </header>

      <div className="layout">
        <aside className="side">
          {["Overview", "Markets", "Portfolio", "Trade", "History"].map((item, i) => (
            <button key={item} className={`nav ${tab === item ? "active" : ""}`} onClick={() => setTab(item)}>
              {["▦","▤","◫","⇄","◷"][i]}　{item}
            </button>
          ))}
        </aside>

        <main className="main">
          <div className="muted">GLOBAL INVESTMENT PLATFORM / DEMO</div>
          <h1>{tab === "Overview" ? "Welcome to VertexTrade" : tab}</h1>
          <div className="muted">Your trading dashboard at a glance.</div>

          <section className="cards">
            <div className="card">
              <div className="muted">Available demo balance</div>
              <div className="value">${balance.toLocaleString("en-US",{maximumFractionDigits:2})}</div>
              <div className="muted">Virtual funds only</div>
            </div>
            <div className="card">
              <div className="muted">Market status</div>
              <div className="value green">● Demo</div>
              <div className="muted">Illustrative market data</div>
            </div>
            <div className="card">
              <div className="muted">Trading account</div>
              <div className="value">VT-00001</div>
              <div className="muted">Practice account</div>
            </div>
          </section>

          <section className="content">
            <div className="panel">
              <h3>Popular US stocks</h3>
              {stocks.map(s => (
                <div className="stock" key={s.symbol}>
                  <div>
                    <div className="ticker">{s.symbol}</div>
                    <div className="muted">{s.name}</div>
                  </div>
                  <div className="price">
                    ${s.price.toFixed(2)}
                    <div className={s.change.startsWith("+") ? "green" : "red"} style={{fontSize:12,marginTop:5}}>{s.change}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="panel">
              <h3>Practice trading</h3>
              <div className="tradebox">
                <label className="muted">Select stock</label>
                <select value={symbol} onChange={e => {setSymbol(e.target.value);setMessage("");}}>
                  {stocks.map(s => <option key={s.symbol} value={s.symbol}>{s.symbol} — {s.name}</option>)}
                </select>
                <div className="muted">Illustrative price: ${selected.price.toFixed(2)}</div>
                <label className="muted">Quantity (shares)</label>
                <input type="number" min="1" value={amount} onChange={e => setAmount(e.target.value)} />
                <div className="muted">Estimated order: ${(selected.price * Number(amount || 0)).toFixed(2)}</div>
                <button className="buy" onClick={() => trade("Buy")}>Buy (Demo)</button>
                <button className="sell" onClick={() => trade("Sell")}>Sell (Demo)</button>
                {message && <div className="message">{message}</div>}
              </div>
            </div>
          </section>

          <div className="footer">
            VERTEXTRADE © 2026. This is a demonstration interface.
            Prices are fictional examples and are not live market data.
            Orders are simulations only. No real securities are bought or sold.
          </div>
        </main>
      </div>
    </div>
  );
    }
    
