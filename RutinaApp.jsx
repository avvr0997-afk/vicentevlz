import { useState } from "react";

const calDays = [
    { id: 1, label: "DÍA 1" },
    { id: 2, label: "DÍA 2" },
    { id: 3, label: "DÍA 3" },
    { id: 4, label: "DÍA 4" },
    { id: 5, label: "DÍA 5" },
];

const extras = [
    { id: "ab1", label: "ABDOMEN 1", type: "abdomen", accentColor: "#FF6B35", tagClass: "tag-ab", dotClass: "dot-ab" },
    { id: "ab2", label: "ABDOMEN 2", type: "abdomen", accentColor: "#FF6B35", tagClass: "tag-ab", dotClass: "dot-ab" },
    { id: "ab3", label: "ABDOMEN 3", type: "abdomen", accentColor: "#FF6B35", tagClass: "tag-ab", dotClass: "dot-ab" },
    { id: "flex", label: "FLEXIBILIDAD", type: "flexibilidad", accentColor: "#00CFFF", tagClass: "tag-flex", dotClass: "dot-flex" },
];

const mkCalDay = () => ({ muscle: "", duration: "", notes: "", exercises: [{ name: "", sets: "", reps: "", rest: "" }] });
const mkExtra = () => ({ duration: "", notes: "", exercises: [{ name: "", sets: "", reps: "" }] });

const styleSheet = `* { box-sizing: border-box; margin: 0; padding: 0; } ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #111; } ::-webkit-scrollbar-thumb { background: #2a2a2a; } input, textarea { background: #111 !important; border: 1px solid #222 !important; color: #e8e8e8 !important; font-family: 'Courier New', monospace !important; font-size: 13px !important; padding: 8px 10px !important; border-radius: 3px !important; outline: none !important; width: 100% !important; transition: border-color 0.2s !important; } input:focus, textarea:focus { border-color: #C8FF00 !important; } input::placeholder, textarea::placeholder { color: #333 !important; } button { cursor: pointer; font-family: 'Courier New', monospace; } .tab-btn { background: transparent; border: none; border-bottom: 2px solid transparent; color: #3a3a3a; padding: 12px 22px; font-size: 10px; letter-spacing: 3px; font-weight: bold; transition: all 0.2s; } .tab-btn.active { color: #C8FF00; border-bottom-color: #C8FF00; } .tab-btn:hover:not(.active) { color: #666; } .day-btn { background: #111; border: 1px solid #1e1e1e; color: #555; padding: 9px 15px; border-radius: 3px; font-size: 10px; font-weight: bold; letter-spacing: 2px; transition: all 0.2s; } .day-btn:hover:not(.active-cal) { border-color: #333; color: #999; } .day-btn.active-cal { background: #C8FF00; color: #0a0a0a; border-color: #C8FF00; } .extra-btn { background: #111; border: 1px solid #1e1e1e; color: #555; padding: 9px 15px; border-radius: 3px; font-size: 10px; font-weight: bold; letter-spacing: 2px; transition: all 0.2s; } .extra-btn:hover { border-color: #333; color: #999; } .extra-btn.active-ab { background: #FF6B35; color: #0a0a0a; border-color: #FF6B35; } .extra-btn.active-flex { background: #00CFFF; color: #0a0a0a; border-color: #00CFFF; } .add-btn { background: transparent; border: 1px dashed #252525; color: #444; padding: 8px 16px; border-radius: 3px; font-size: 10px; letter-spacing: 2px; width: 100%; transition: all 0.2s; } .add-btn:hover { border-color: #C8FF00; color: #C8FF00; } .add-btn.ab:hover { border-color: #FF6B35; color: #FF6B35; } .add-btn.flex-add:hover { border-color: #00CFFF; color: #00CFFF; } .remove-btn { background: transparent; border: 1px solid #1e1e1e; color: #333; width: 28px; height: 28px; border-radius: 3px; font-size: 15px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.2s; } .remove-btn:hover { border-color: #ff4444; color: #ff4444; } .lbl { font-size: 9px; letter-spacing: 3px; color: #444; margin-bottom: 6px; } .sec { font-size: 9px; letter-spacing: 4px; color: #333; margin-bottom: 16px; } .tag { display: inline-block; padding: 2px 8px; border-radius: 2px; font-size: 9px; letter-spacing: 2px; font-weight: bold; } .tag-cal { background: #C8FF0015; color: #C8FF00; border: 1px solid #C8FF0030; } .tag-ab { background: #FF6B3515; color: #FF6B35; border: 1px solid #FF6B3530; } .tag-flex { background: #00CFFF15; color: #00CFFF; border: 1px solid #00CFFF30; } .badge { display: flex; align-items: center; gap: 6px; font-size: 10px; color: #444; letter-spacing: 2px; } .dot { width: 5px; height: 5px; border-radius: 50%; background: #C8FF00; flex-shrink: 0; } .dot-ab { background: #FF6B35; } .dot-flex { background: #00CFFF; } .ex-row { display: grid; grid-template-columns: 1fr 65px 70px 65px 28px; gap: 8px; align-items: center; margin-bottom: 7px; } .ex-row-s { display: grid; grid-template-columns: 1fr 65px 80px 28px; gap: 8px; align-items: center; margin-bottom: 7px; } .col-hdr { font-size: 8px; letter-spacing: 2px; color: #2a2a2a; text-align: center; } .col-hdr:first-child { text-align: left; } .divider { height: 1px; background: #161616; margin: 22px 0; }`;

export default function RutinaApp() {
    const [activeTab, setActiveTab] = useState("plan");
    const [activeDay, setActiveDay] = useState(1);
    const [activeExtra, setActiveExtra] = useState("ab1");
    const [calData, setCalData] = useState(
        Object.fromEntries(calDays.map((d) => [d.id, mkCalDay()]))
    );
    const [extraData, setExtraData] = useState(
        Object.fromEntries(extras.map((e) => [e.id, mkExtra()]))
    );

    const updateCal = (field, value) =>
        setCalData((p) => ({ ...p, [activeDay]: { ...p[activeDay], [field]: value } }));
    const updateCalEx = (idx, field, value) => {
        const exs = [...calData[activeDay].exercises];
        exs[idx] = { ...exs[idx], [field]: value };
        updateCal("exercises", exs);
    };
    const addCalEx = () =>
        updateCal("exercises", [...calData[activeDay].exercises, { name: "", sets: "", reps: "", rest: "" }]);
    const removeCalEx = (idx) => {
        const exs = calData[activeDay].exercises.filter((_, i) => i !== idx);
        updateCal("exercises", exs.length ? exs : [{ name: "", sets: "", reps: "", rest: "" }]);
    };
    const updateExtra = (field, value) =>
        setExtraData((p) => ({ ...p, [activeExtra]: { ...p[activeExtra], [field]: value } }));
    const updateExtraEx = (idx, field, value) => {
        const exs = [...extraData[activeExtra].exercises];
        exs[idx] = { ...exs[idx], [field]: value };
        updateExtra("exercises", exs);
    };
    const addExtraEx = () =>
        updateExtra("exercises", [...extraData[activeExtra].exercises, { name: "", sets: "", reps: "" }]);
    const removeExtraEx = (idx) => {
        const exs = extraData[activeExtra].exercises.filter((_, i) => i !== idx);
        updateExtra("exercises", exs.length ? exs : [{ name: "", sets: "", reps: "" }]);
    };

    const day = calData[activeDay];
    const extra = extraData[activeExtra];
    const curExtra = extras.find((e) => e.id === activeExtra);

    return (
        <div style={{ minHeight: "100vh", background: "#0a0a0a", fontFamily: "'Courier New', monospace", color: "#e8e8e8" }}>
            <style>{styleSheet}</style>
            {/* rest of JSX unchanged */}
        </div>
    );
}
