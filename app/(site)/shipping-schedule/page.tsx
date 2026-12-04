import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/db";
import { parseFreight, flag } from "@/lib/catalog";
import { parseSchedule, shortDate } from "@/lib/schedule";
import Icon from "@/components/Icons";

export const metadata: Metadata = { title: "Shipping schedule & freight", description: "Upcoming sailings and estimated freight to ports in Africa, the Middle East, Asia and the Americas." };

export default async function Schedule() {
  const s = await getSettings();
  const sailings = parseSchedule(s.shipping_schedule);
  const ports = parseFreight(s.freight_table);
  const usd = (n: number) => (n ? `$${n.toLocaleString("en-US")}` : "Quote");
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <span className="eyebrow dark"><span className="dot" />Logistics</span>
          <h1>Shipping schedule &amp; freight</h1>
          <p>Indicative upcoming sailings and estimated freight. Your exact vessel, dates and price are confirmed on the proforma invoice.</p>
        </div>
      </div>
      <section className="block tight">
        <div className="wrap">
          <div className="sec-head"><h2 style={{ margin: 0 }}>Upcoming sailings</h2><span className="muted small">Dates can change with port congestion and weather.</span></div>
          {sailings.length ? (
            <div className="sched-grid">
              {sailings.map((v) => (
                <div key={v.vessel + v.etd} className="sail">
                  <small className="muted">{v.vessel}</small>
                  <div className="route"><b>{v.from}</b><span className="line"><Icon n="ship" size={16} /></span><b>{v.to}</b></div>
                  <div className="dates"><div><small>Departs</small><b>{shortDate(v.etd)}</b></div><div><small>Arrives</small><b>{shortDate(v.eta)}</b></div><div><small>Transit</small><b>{v.days != null ? `${v.days} days` : "—"}</b></div></div>
                </div>
              ))}
            </div>
          ) : <div className="empty"><h3>New sailings are being scheduled</h3><p className="muted">Ask us for the next departure to your port.</p></div>}
        </div>
      </section>
      <section className="block tight white">
        <div className="wrap">
          <div className="sec-head"><h2 style={{ margin: 0 }}>Estimated freight by destination</h2><span className="muted small">US$, from main origin ports · parts per kg by courier / consolidation</span></div>
          <div className="panel tbl-wrap" style={{ padding: 0 }}>
            <table className="tbl">
              <thead><tr><th>Destination</th><th>Port</th><th>Car</th><th>SUV / van</th><th>Small machine</th><th>Large machine</th><th>Parts / kg</th><th>Inspection</th></tr></thead>
              <tbody>{ports.map((d) => <tr key={d.country + d.port}><td><b>{flag(d.country)} {d.country}</b></td><td>{d.port}</td><td>{usd(d.car)}</td><td>{usd(d.suv)}</td><td>{usd(d.mach_s)}</td><td>{usd(d.mach_m)}</td><td>{d.partKg ? `$${d.partKg}` : "—"}</td><td>{d.inspection ? <span className="pill awaiting_deposit">Required</span> : <span className="muted small">Optional</span>}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: 14 }}>Cranes and oversized cargo are quoted individually. Marine insurance is {s.insurance_percent}% of C&amp;F value; pre-shipment inspection is US${s.inspection_fee}. Your port isn&apos;t listed? <Link href="/contact" style={{ textDecoration: "underline" }}>Ask for a quote</Link>.</p>
        </div>
      </section>
    </>
  );
}
