import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, Zap, Radio, Globe, Shield, Clock, 
  Cpu, Server, RefreshCw, BarChart3, HelpCircle, 
  Download, ArrowRight, Layers 
} from 'lucide-react';

// Geographic coordinates to compute dynamic propagation delay
interface CloudRegion {
  name: string;
  code: string;
  distanceKm: number; // Distance from Addis Ababa
  baseMs: number; // Base speed of light in fiber propagation delay
}

const REGIONS: CloudRegion[] = [
  { name: "Europe (Frankfurt)", code: "eu-central-1", distanceKm: 5350, baseMs: 36 },
  { name: "US East (N. Virginia)", code: "us-east-1", distanceKm: 11500, baseMs: 78 },
  { name: "Asia Pacific (Singapore)", code: "ap-southeast-1", distanceKm: 7300, baseMs: 50 },
  { name: "Local Edge (Addis Ababa Gateway)", code: "local-aa-1", distanceKm: 15, baseMs: 1.5 },
];

export const ComputedPortfolio: React.FC = () => {
  // Input parameters
  const [nodes, setNodes] = useState<number>(350);
  const [frequencySec, setFrequencySec] = useState<number>(2); // seconds
  const [payloadSize, setPayloadSize] = useState<number>(128); // bytes
  const [selectedRegion, setSelectedRegion] = useState<CloudRegion>(REGIONS[0]);
  const [batteryCapacity, setBatteryCapacity] = useState<number>(2500); // mAh
  const [voltage, setVoltage] = useState<number>(3.3); // V
  const [sleepEnabled, setSleepEnabled] = useState<boolean>(true);
  
  // Dynamic computed outputs
  const [throughputBytesSec, setThroughputBytesSec] = useState<number>(0);
  const [latencyMs, setLatencyMs] = useState<number>(0);
  const [powerConsumptionMa, setPowerConsumptionMa] = useState<number>(0);
  const [batteryLifeDays, setBatteryLifeDays] = useState<number>(0);
  const [monthlyDataGb, setMonthlyDataGb] = useState<number>(0);
  
  // Interactive network visualizer states
  const [packetsSent, setPacketsSent] = useState<number>(1280);
  const [telemetryLog, setTelemetryLog] = useState<string[]>([
    "SYS_INIT: Telemetry gateway calibration complete.",
    "NET_READY: Handshake established with Addis Ababa edge node.",
    "COMPUTE_INIT: Real-time mathematical simulation loaded successfully."
  ]);

  // Recalculate metrics whenever inputs change
  useEffect(() => {
    // 1. Ingestion Throughput Calculation
    const packetsPerSecondPerNode = 1 / frequencySec;
    const totalPacketsPerSecond = packetsPerSecondPerNode * nodes;
    const totalBytesPerSecond = totalPacketsPerSecond * payloadSize;
    setThroughputBytesSec(totalBytesPerSecond);

    // Calculate monthly data volume in GB
    // (Bytes/sec) * 60 * 60 * 24 * 30 / (1024^3)
    const gbMonth = (totalBytesPerSecond * 60 * 60 * 24 * 30) / (1024 * 1024 * 1024);
    setMonthlyDataGb(parseFloat(gbMonth.toFixed(2)));

    // 2. Physical Latency Propagation Calculation from Addis Ababa
    // Distance propagation based on speed of light in fiber (approx 200,000 km/s) + typical hardware routing jitter + queue delays
    const fiberSpeedKmMs = 200; // km per ms
    const fiberPropagation = selectedRegion.distanceKm / fiberSpeedKmMs;
    // Add realistic packet overhead & networking hops
    const calculatedLatency = fiberPropagation + 15 + (Math.random() * 4); 
    setLatencyMs(parseFloat(calculatedLatency.toFixed(1)));

    // 3. Electrical Power Optimization Calculation (for ESP32 hardware)
    // Active transmit currents on ESP32 is ~120mA. Deep sleep current is ~0.015mA.
    // If sleep is enabled, we assume active transmit is 120mA for 150ms per signal, and sleep current for outer frequency window.
    const activeCurrent = 120; // mA
    const sleepCurrent = 0.015; // mA
    const activeDurationMs = 150; // ms to transmit payload over wifi/cellular
    const intervalMs = frequencySec * 1000;

    let averageCurrentMa = activeCurrent;
    if (sleepEnabled) {
      const activeDutyRatio = activeDurationMs / intervalMs;
      const sleepDutyRatio = (intervalMs - activeDurationMs) / intervalMs;
      // Average current consumption in mA
      averageCurrentMa = (activeCurrent * activeDutyRatio) + (sleepCurrent * sleepDutyRatio);
    }
    setPowerConsumptionMa(parseFloat(averageCurrentMa.toFixed(3)));

    // Lifespan = Capacity (mAh) / Average Current (mA) / 24 hours
    const days = batteryCapacity / averageCurrentMa / 24;
    setBatteryLifeDays(parseFloat(days.toFixed(1)));

  }, [nodes, frequencySec, payloadSize, selectedRegion, batteryCapacity, voltage, sleepEnabled]);

  // Increment live simulated packet telemetry logs
  useEffect(() => {
    const interval = setInterval(() => {
      setPacketsSent(prev => prev + nodes);
      
      const randomIp = `197.156.${Math.floor(Math.random() * 254)}.${Math.floor(Math.random() * 254)}`;
      const randomValue = (15 + Math.random() * 45).toFixed(2);
      const newLog = `INGESTION [${selectedRegion.code.toUpperCase()}] | Received packet payload from Edge ID:${Math.floor(Math.random() * nodes)} | Src IP: ${randomIp} | Size: ${payloadSize}B | Status: 200 OK | Data: ${randomValue} L/sec`;
      
      setTelemetryLog(prev => [newLog, prev[0], prev[1]].slice(0, 5));
    }, 3000);
    return () => clearInterval(interval);
  }, [nodes, payloadSize, selectedRegion]);

  return (
    <section id="computed-dashboard" className="py-24 bg-slate-950 text-white relative border-t border-slate-900 overflow-hidden">
      {/* Background visual components */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#f97316]/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#f97316]/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      {/* Visual background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 text-[#f97316] text-xs font-bold uppercase tracking-[0.12em] mb-4">
            <Calculator size={13} className="animate-spin-slow" />
            Live Mathematical Engine
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
            International <span className="text-white">Computed</span> Engineering Dashboard
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl font-light">
            An interactive multi-parameter computation system demonstrating interdisciplinary precision. Modify the live hardware parameters below to compute network telemetry throughput, global signal propagation, and cell batteries lifespans in real-time.
          </p>
        </div>

        {/* Global layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: Live Interactive Parameters Slider & Input Panel */}
          <div className="lg:col-span-5 bg-black/60 border border-slate-900 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between backdrop-blur-md">
            <div>
              <div className="flex items-center gap-2 border-b border-slate-900 pb-4 mb-8">
                <div className="w-8 h-8 rounded-lg bg-[#f97316]/10 border border-[#f97316]/20 flex items-center justify-center text-[#f97316]">
                  <Cpu size={16} />
                </div>
                <h3 className="font-extrabold text-[#f97316] uppercase tracking-wider text-xs">IoT Controller Config</h3>
              </div>

              <div className="space-y-6">
                {/* Meter Nodes */}
                <div className="text-left">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Deployment Nodes</label>
                    <span className="text-sm font-black font-mono text-[#f97316]">{nodes.toLocaleString()} active</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="5000" 
                    step="10"
                    value={nodes} 
                    onChange={(e) => setNodes(Number(e.target.value))}
                    className="w-full accent-[#f97316] bg-slate-900 rounded-lg appearance-none h-1.5 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-600 font-bold mt-1">
                    <span>1 Node</span>
                    <span>5,000 Nodes (Enterprise Multi-Branch)</span>
                  </div>
                </div>

                {/* Sampling Rate */}
                <div className="text-left">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Telemetry Sampling Interval</label>
                    <span className="text-sm font-black font-mono text-[#f97316]">{frequencySec} seconds</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.5" 
                    max="15" 
                    step="0.5"
                    value={frequencySec} 
                    onChange={(e) => setFrequencySec(Number(e.target.value))}
                    className="w-full accent-[#f97316] bg-slate-900 rounded-lg appearance-none h-1.5 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-600 font-bold mt-1">
                    <span>0.5s (High Jitter Monitor)</span>
                    <span>15s (Power Saving Spec)</span>
                  </div>
                </div>

                {/* Packet Byte Size */}
                <div className="text-left">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Payload Message Size</label>
                    <span className="text-sm font-black font-mono text-[#f97316]">{payloadSize} Bytes</span>
                  </div>
                  <input 
                    type="range" 
                    min="16" 
                    max="1024" 
                    step="16"
                    value={payloadSize} 
                    onChange={(e) => setPayloadSize(Number(e.target.value))}
                    className="w-full accent-[#f97316] bg-slate-900 rounded-lg appearance-none h-1.5 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-600 font-bold mt-1">
                    <span>16B (Compact Telemetry ID)</span>
                    <span>1024B (Rich System Array)</span>
                  </div>
                </div>

                {/* Region Selection */}
                <div className="text-left">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Cloud Target Ingestion Hub</label>
                  <div className="grid grid-cols-2 gap-2">
                    {REGIONS.map((region, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedRegion(region)}
                        className={`p-3 text-left border rounded-xl transition-all flex flex-col justify-between ${
                          selectedRegion.code === region.code
                            ? 'border-[#f97316] bg-[#f97316]/5 text-white'
                            : 'border-slate-900 bg-slate-950/80 hover:border-slate-800 text-slate-400'
                        }`}
                      >
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#f97316]">{region.code}</span>
                        <span className="text-[11px] font-bold mt-1 leading-tight truncate">{region.name}</span>
                        <span className="text-[9px] font-mono mt-1 text-slate-500">{region.distanceKm.toLocaleString()} km</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sleep optimization configuration */}
                <div className="text-left p-4 bg-slate-950 border border-slate-900 rounded-2xl flex items-center justify-between mt-4">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-350">ESP32 Deep-Sleep State</h4>
                    <p className="text-[10px] text-slate-500 mt-1 leading-tight">Lower current states between sensor polls.</p>
                  </div>
                  <button 
                    onClick={() => setSleepEnabled(!sleepEnabled)}
                    className={`w-12 h-6.5 rounded-full p-0.5 transition-colors focus:outline-none flex items-center ${
                      sleepEnabled ? 'bg-[#f97316]' : 'bg-slate-800'
                    }`}
                  >
                    <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${
                      sleepEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-900 mt-8 pt-6">
              <div className="text-slate-500 text-[10px] leading-relaxed flex items-start gap-2 text-left">
                <Shield size={14} className="text-[#f97316] shrink-0 mt-0.5" />
                <span>
                  The computations are live mathematical models calibrated based on standard fiber indexing and physics limits (CCNA & ECE curriculum).
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: High-Tech Screen Showing Mathematics Outputs, Logs, Gauges */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Top Row: Computation Output Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Card 1: Throughput */}
              <div className="bg-[#121212] border border-slate-900 rounded-3xl p-6 relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#f97316]/5 rounded-full blur-xl pointer-events-none" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Throughput / Month</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black font-mono tracking-tight text-[#f97316]">
                    {monthlyDataGb}
                  </span>
                  <span className="text-xs font-bold text-slate-400">GB</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-2 font-medium">
                  Rate: <span className="font-mono">{(throughputBytesSec / 1024).toFixed(2)} KB/s</span>
                </div>
              </div>

              {/* Card 2: Propagation Latency */}
              <div className="bg-[#121212] border border-slate-900 rounded-3xl p-6 relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Fiber Propagation</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black font-mono tracking-tight text-[#f97316]">
                    ~{latencyMs}
                  </span>
                  <span className="text-xs font-bold text-slate-450 text-slate-405">ms</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-2 font-medium">
                  Addis Ababa to {selectedRegion.code.toUpperCase()}
                </div>
              </div>

              {/* Card 3: ESP32 Continuous Lifespan */}
              <div className="bg-[#121212] border border-slate-900 rounded-3xl p-6 relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/5 rounded-full blur-xl pointer-events-none" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Node Battery Lifespan</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black font-mono tracking-tight text-[#f97316]">
                    {batteryLifeDays.toLocaleString()}
                  </span>
                  <span className="text-xs font-bold text-slate-400">Days</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-2 font-medium">
                  Average draw: <span className="font-mono">{powerConsumptionMa} mA</span>
                </div>
              </div>
            </div>

            {/* Middle Big Box: World Routing Propagation Map Visualization */}
            <div className="bg-[#121212] border border-slate-900 rounded-[2.5rem] p-6.5 p-8 flex flex-col justify-between flex-1 relative overflow-hidden">
              <div className="flex justify-between items-center border-b border-slate-900 pb-4 mb-4">
                <div className="flex items-center gap-2 text-left">
                  <Globe className="text-[#f97316]" size={16} />
                  <div>
                    <h3 className="font-extrabold text-[#f97316] uppercase tracking-wider text-xs">International Computed Routing</h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">Physical geographic signal speed simulation</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg text-[10px] font-mono text-slate-400">
                    PACKETS: {packetsSent.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Graphic Wireframe Fiber Map */}
              <div className="relative h-44 w-full bg-slate-950/60 rounded-2xl border border-slate-900/60 overflow-hidden flex items-center justify-center p-4">
                <svg viewBox="0 0 800 400" className="w-full h-full opacity-70">
                  {/* Subtle Grid Net */}
                  <defs>
                    <pattern id="wiregrid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.05" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#wiregrid)" />

                  {/* World Region Core Node Points */}
                  {/* Addis Ababa (Base Station Hub in Africa) */}
                  <g>
                    <circle cx="430" cy="230" r="10" className="fill-[#f97316]/20 stroke-[#f97316]" strokeWidth="2" />
                    <circle cx="430" cy="230" r="3" className="fill-[#f97316]" />
                    <text x="430" y="255" className="fill-white text-[11px] font-extrabold text-center uppercase tracking-widest font-mono" textAnchor="middle">
                      ADDIS ABABA (HUB)
                    </text>
                  </g>

                  {/* Frankfurt Target Node */}
                  <g className="opacity-90">
                    <circle cx="410" cy="110" r="7" className="fill-slate-950 stroke-slate-800" strokeWidth="1.5" />
                    <circle cx="410" cy="110" r="2.5" className={selectedRegion.code === "eu-central-1" ? "fill-[#f97316] scale-125" : "fill-slate-600"} />
                    <text x="410" y="93" className="fill-slate-450 text-[10px] font-bold font-mono text-slate-400" textAnchor="middle">
                      FRANKFURT
                    </text>
                  </g>

                  {/* N. Virginia Target Node */}
                  <g>
                    <circle cx="210" cy="130" r="7" className="fill-slate-950 stroke-slate-800" strokeWidth="1.5" />
                    <circle cx="210" cy="130" r="2.5" className={selectedRegion.code === "us-east-1" ? "fill-[#f97316] scale-125" : "fill-slate-600"} />
                    <text x="210" y="113" className="fill-slate-400 text-[10px] font-bold font-mono" textAnchor="middle">
                      N. VIRGINIA
                    </text>
                  </g>

                  {/* Singapore Target Node */}
                  <g>
                    <circle cx="610" cy="210" r="7" className="fill-slate-950 stroke-slate-800" strokeWidth="1.5" />
                    <circle cx="610" cy="210" r="2.5" className={selectedRegion.code === "ap-southeast-1" ? "fill-[#f97316] scale-125" : "fill-slate-600"} />
                    <text x="610" y="193" className="fill-slate-400 text-[10px] font-bold font-mono" textAnchor="middle">
                      SINGAPORE
                    </text>
                  </g>

                  {/* High Quality Fiber Routing Arc paths */}
                  <path 
                    d="M 430 230 Q 420 170, 410 110" 
                    fill="none" 
                    stroke={selectedRegion.code === "eu-central-1" ? "#f97316" : "#334155"} 
                    strokeWidth={selectedRegion.code === "eu-central-1" ? "2" : "1"} 
                    strokeDasharray="4 4" 
                    className={selectedRegion.code === "eu-central-1" ? "animate-pulse" : ""}
                  />
                  <path 
                    d="M 430 230 Q 300 200, 210 130" 
                    fill="none" 
                    stroke={selectedRegion.code === "us-east-1" ? "#f97316" : "#334155"} 
                    strokeWidth={selectedRegion.code === "us-east-1" ? "2" : "1"} 
                    strokeDasharray="4 4" 
                  />
                  <path 
                    d="M 430 230 Q 520 220, 610 210" 
                    fill="none" 
                    stroke={selectedRegion.code === "ap-southeast-1" ? "#f97316" : "#334155"} 
                    strokeWidth={selectedRegion.code === "ap-southeast-1" ? "2" : "1"} 
                    strokeDasharray="4 4" 
                  />

                  {/* Pulsing Signal Beacon traveling along fiber */}
                  {selectedRegion.code === "eu-central-1" && (
                    <motion.circle 
                      cx="430" cy="230" r="4.5" 
                      className="fill-[#f97316]"
                      animate={{ cx: [430, 420, 410], cy: [230, 170, 110] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  {selectedRegion.code === "us-east-1" && (
                    <motion.circle 
                      cx="430" cy="230" r="4.5" 
                      className="fill-[#f97316]"
                      animate={{ cx: [430, 300, 210], cy: [230, 200, 130] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  {selectedRegion.code === "ap-southeast-1" && (
                    <motion.circle 
                      cx="430" cy="230" r="4.5" 
                      className="fill-[#f97316]"
                      animate={{ cx: [430, 520, 610], cy: [230, 220, 210] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                </svg>

                {/* Micro Live Signal propagation stats in corners */}
                <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 border border-slate-900 px-2 py-1 rounded text-[9px] font-mono font-bold">
                  <span className="w-1.5 h-1.5 bg-[#f97316] rounded-full animate-ping" />
                  <span>UTC+3 TELEMETRY ADDIS</span>
                </div>

                <div className="absolute bottom-2 right-2 flex items-center gap-2 bg-black/60 border border-slate-900 px-2.5 py-1 rounded text-[9px] font-mono leading-none">
                  <span className="text-slate-500">SPEED IN FIBER:</span>
                  <span className="font-extrabold text-[#f97316]">200 KM/MS</span>
                </div>
              </div>

              {/* Live console logging representing data streams */}
              <div className="bg-[#050505] p-4.5 rounded-2xl border border-slate-900 text-left font-mono text-[9.5px] text-slate-450 leading-relaxed text-slate-400 mt-4 max-h-[110px] overflow-hidden">
                <p className="text-[#f97316] font-bold uppercase tracking-wide text-[8.5px] mb-1.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  Live System Log Data Streams:
                </p>
                <div className="space-y-1">
                  {telemetryLog.map((log, lidx) => (
                    <div key={lidx} className={lidx === 0 ? "text-[#f97316] font-bold font-mono" : "opacity-60 font-mono"}>
                      &gt; {log}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom Row: Blueprint Specs Export / High-end pitch */}
            <div className="bg-[#121212] border border-slate-900/80 rounded-[2rem] p-6 text-left flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-[#f97316]/10 border border-[#f97316]/20 rounded-2xl text-[#f97316]">
                  <Layers size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">Computed Architectural Proposal Blueprint</h4>
                  <p className="text-[10px] text-slate-400 font-medium leading-relaxed mt-1 max-w-lg">
                    Generating customized computation spreadsheets allows Legese to deliver certified network designs and cost projections for municipal grid installations before laying single physical copper lines.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => {
                  const blobContent = `--- ADDIS METEO IoT PROJECT ARCHITECTURAL BLUEPRINT ---
Nodes: ${nodes} metrics transmitters
Sampling Rate: ${frequencySec} seconds
Expected Payload Output: ${payloadSize} Bytes
Monthly Telemetry Data Volume: ${monthlyDataGb} GB
Target Cloud Hosting Provider: Region ${selectedRegion.name} (${selectedRegion.code})
Computed Signal Network Queue Latency: ${latencyMs} ms
Average System Hardware Drain: ${powerConsumptionMa} mA
Projected Continuous Battery Output: ${batteryLifeDays} Days on a ${batteryCapacity}mAh cell.
Prepared by Legese Tsegaye | ECE Specialist & IT Consultant`;
                  
                  const blob = new Blob([blobContent], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `legese_computed_blueprint_${selectedRegion.code}.txt`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="px-5 py-3 bg-white text-slate-950 font-black tracking-wider text-[10px] uppercase rounded-xl hover:bg-[#f97316] hover:text-white transition-all flex items-center gap-1.5 shrink-0 self-stretch sm:self-center justify-center cursor-pointer"
              >
                <Download size={13} />
                Export Specification
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
